import { createBrowserRouter, Navigate } from "react-router";
import { PATHS } from "@/config/paths";
import { ProtectedRoute, PublicOnlyRoute, RequireRole } from "@/auth/guards";
import AuthLayout from "@/layouts/AuthLayout";
import AppLayout from "@/layouts/AppLayout";
import LogoutPage from "@/features/auth/LogoutPage";
import NotFoundPage from "@/features/errors/NotFoundPage";
import ForbiddenPage from "@/features/errors/ForbiddenPage";
import RouteErrorPage from "@/features/errors/RouteErrorPage";
import { FullPageLoader } from "@/components/common/loading";

// Every page is its own chunk: it is downloaded the first time the user opens it.
const page = (load) => ({ lazy: async () => ({ Component: (await load()).default }) });

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <RouteErrorPage />,
    HydrateFallback: FullPageLoader,
    children: [
      { index: true, element: <Navigate to={PATHS.dashboard} replace /> },

      // Old URLs keep working.
      { path: "login", element: <Navigate to={PATHS.signIn} replace /> },
      { path: "register", element: <Navigate to={PATHS.signUp} replace /> },

      // ── Public: two separate pages (routes) for sign in and sign up ──
      {
        element: <PublicOnlyRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { path: PATHS.signIn.slice(1), ...page(() => import("@/features/auth/SignInPage")) },
              { path: PATHS.signUp.slice(1), ...page(() => import("@/features/auth/SignUpPage")) },
            ],
          },
        ],
      },

      // Dedicated sign-out route: asks the server to clear the session cookie, clears the cache, then redirects.
      { path: PATHS.logout.slice(1), element: <LogoutPage /> },

      // ── Private: requires authentication ──
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { path: PATHS.dashboard.slice(1), handle: { title: "Overview" }, ...page(() => import("@/features/dashboard/DashboardPage")) },
              { path: PATHS.transactions.slice(1), handle: { title: "Transactions" }, ...page(() => import("@/features/transactions/TransactionsPage")) },
              { path: PATHS.reports.slice(1), handle: { title: "Reports" }, ...page(() => import("@/features/reports/ReportsPage")) },
              { path: PATHS.profile.slice(1), handle: { title: "Profile & security" }, ...page(() => import("@/features/profile/ProfilePage")) },
              { path: PATHS.forbidden.slice(1), handle: { title: "Access denied" }, element: <ForbiddenPage /> },

              // ── Private + authorization: administrators only ──
              {
                element: <RequireRole roles={["admin"]} />,
                children: [
                  { path: PATHS.admin.slice(1), handle: { title: "Admin overview" }, ...page(() => import("@/features/admin/AdminPage")) },
                ],
              },
            ],
          },
        ],
      },

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
