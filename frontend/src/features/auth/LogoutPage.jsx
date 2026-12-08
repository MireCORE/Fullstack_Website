import { useEffect } from "react";
import { Navigate } from "react-router";
import { FullPageLoader } from "@/components/common/loading";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/auth/useAuth";

// /logout: clears the HttpOnly server session, wipes the query cache, then navigates to /sign-in.
export default function LogoutPage() {
  const { status, signOut } = useAuth();

  useEffect(() => {
    signOut("signed-out");
  }, [signOut]);

  if (status === "unauthenticated") return <Navigate to={PATHS.signIn} replace />;
  return <FullPageLoader label="Signing you out…" />;
}
