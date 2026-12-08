import { DEFAULT_AUTHENTICATED_PATH, PATHS } from "@/config/paths";

const AUTH_PATHS = new Set([PATHS.signIn, PATHS.signUp, PATHS.logout]);

// Only same-app relative paths are allowed, which blocks open redirects such as
// "//evil.com" or "https://evil.com" smuggled in through location state.
export function getSafeRedirect(candidate, fallback = DEFAULT_AUTHENTICATED_PATH) {
  if (typeof candidate !== "string") return fallback;
  if (!candidate.startsWith("/") || candidate.startsWith("//") || candidate.includes("\\")) return fallback;
  const pathname = candidate.split(/[?#]/)[0];
  if (AUTH_PATHS.has(pathname)) return fallback;
  return candidate;
}
