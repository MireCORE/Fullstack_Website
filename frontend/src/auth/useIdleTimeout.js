import { useCallback, useEffect, useRef, useState } from "react";

// Shared between tabs: activity in ANY open tab keeps every tab signed in.
const ACTIVITY_KEY = "pft_last_activity";
const ACTIVITY_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart", "wheel"];
const WRITE_THROTTLE_MS = 5_000;

const readLastActivity = () => {
  try { return Number(window.localStorage.getItem(ACTIVITY_KEY)) || 0; } catch { return 0; }
};
const writeLastActivity = (timestamp) => {
  try { window.localStorage.setItem(ACTIVITY_KEY, String(timestamp)); } catch { /* storage unavailable */ }
};

/**
 * Signs the user out after `timeoutMs` of inactivity. During the final `warningMs`
 * it exposes `secondsLeft` so the UI can ask "Stay signed in?".
 */
export function useIdleTimeout({ enabled, timeoutMs, warningMs, onTimeout }) {
  const [secondsLeft, setSecondsLeft] = useState(null);
  const lastWriteRef = useRef(0);
  const warningRef = useRef(false);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  });

  const stayActive = useCallback(() => {
    const now = Date.now();
    lastWriteRef.current = now;
    warningRef.current = false;
    writeLastActivity(now);
    setSecondsLeft(null);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const start = Date.now();
    lastWriteRef.current = start;
    writeLastActivity(start);

    const onActivity = () => {
      // Once the warning is visible only an explicit click on "Stay signed in" counts.
      if (warningRef.current) return;
      const now = Date.now();
      if (now - lastWriteRef.current < WRITE_THROTTLE_MS) return;
      lastWriteRef.current = now;
      writeLastActivity(now);
    };

    const tick = () => {
      const idleFor = Date.now() - (readLastActivity() || lastWriteRef.current);
      if (idleFor >= timeoutMs) {
        warningRef.current = false;
        onTimeoutRef.current?.();
        return;
      }
      if (idleFor >= timeoutMs - warningMs) {
        warningRef.current = true;
        setSecondsLeft(Math.max(1, Math.ceil((timeoutMs - idleFor) / 1000)));
      } else {
        warningRef.current = false;
        setSecondsLeft(null);
      }
    };

    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));
    document.addEventListener("visibilitychange", tick);
    const interval = window.setInterval(tick, 1_000);

    return () => {
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, onActivity));
      document.removeEventListener("visibilitychange", tick);
      window.clearInterval(interval);
      warningRef.current = false;
    };
  }, [enabled, timeoutMs, warningMs]);

  return { secondsLeft: enabled ? secondsLeft : null, stayActive };
}
