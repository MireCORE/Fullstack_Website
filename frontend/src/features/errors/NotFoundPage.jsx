import { Link } from "react-router";
import { CompassIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { PATHS } from "@/config/paths";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 px-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <CompassIcon className="size-6" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="font-heading text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="max-w-md text-muted-foreground">The page you are looking for doesn't exist or was moved.</p>
      <Link to={PATHS.dashboard} className={buttonVariants({ className: "mt-2" })}>Back to your overview</Link>
    </main>
  );
}
