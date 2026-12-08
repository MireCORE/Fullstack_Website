// Every URL in the app lives here, so routes are never typed by hand twice.
export const PATHS = {
  root: "/",
  signIn: "/sign-in",
  signUp: "/sign-up",
  logout: "/logout",
  dashboard: "/dashboard",
  transactions: "/transactions",
  reports: "/reports",
  profile: "/profile",
  admin: "/admin",
  forbidden: "/403",
};

export const DEFAULT_AUTHENTICATED_PATH = PATHS.dashboard;
