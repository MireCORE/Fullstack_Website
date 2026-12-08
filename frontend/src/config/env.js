// Single place for every build-time setting used by the client.
const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = {
  isDev: import.meta.env.DEV,
  // Empty string = same origin (Vite proxy in dev, Express in production).
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
  requestTimeoutMs: toNumber(import.meta.env.VITE_REQUEST_TIMEOUT_MS, 20_000),
  // Automatic sign-out after this many minutes without any activity.
  idleTimeoutMinutes: toNumber(import.meta.env.VITE_IDLE_TIMEOUT_MINUTES, 30),
  // A "stay signed in?" warning appears this many seconds before sign-out.
  idleWarningSeconds: toNumber(import.meta.env.VITE_IDLE_WARNING_SECONDS, 60),
};
