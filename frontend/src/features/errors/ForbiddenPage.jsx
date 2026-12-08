import { Link } from "react-router";
import { ShieldAlertIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { PATHS } from "@/config/paths";

export default function ForbiddenPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <ShieldAlertIcon className="size-6" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold text-destructive">403</p>
      <h1 className="font-heading text-3xl font-bold tracking-tight">Access denied</h1>
      <p className="max-w-md text-muted-foreground">Your account doesn't have permission to view this page.</p>
      <Link to={PATHS.dashboard} className={buttonVariants({ className: "mt-2" })}>Back to your overview</Link>
    </div>
  );
}
