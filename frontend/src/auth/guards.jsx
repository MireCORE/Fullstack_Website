import { Navigate, Outlet, useLocation } from "react-router";
import { PATHS } from "@/config/paths";
import { FullPageLoader } from "@/components/common/loading";
import ForbiddenPage from "@/features/errors/ForbiddenPage";
import SessionRecovery from "./SessionRecovery";
import { getSafeRedirect } from "./safe-redirect";
import { useAuth } from "./useAuth";

/** Everything nested inside requires a signed-in user. */
export function ProtectedRoute() {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") return <FullPageLoader />;
  if (status === "error") return <SessionRecovery />;
  if (status === "unauthenticated") {
    // Remember where the user was heading so sign-in can send them back.
    return <Navigate to={PATHS.signIn} replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return <Outlet />;
}

/** Sign-in / sign-up: signed-in users are sent to the app instead. */
export function PublicOnlyRoute() {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") return <FullPageLoader />;
  if (status === "authenticated") return <Navigate to={getSafeRedirect(location.state?.from)} replace />;
  return <Outlet />;
}

/** Authorization: only the listed roles may see the nested routes (the API enforces it too). */
export function RequireRole({ roles }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) return <ForbiddenPage />;
  return <Outlet />;
}
