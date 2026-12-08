import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { TriangleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { PATHS } from "@/config/paths";
import { env } from "@/config/env";

// Router-level error boundary: a crash in one page never blanks the whole app.
export default function RouteErrorPage() {
  const error = useRouteError();
  const title = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : "Something went wrong";

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 px-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlertIcon className="size-6" aria-hidden="true" />
      </span>
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      <p className="max-w-md text-muted-foreground">An unexpected error occurred. Your data is safe — try reloading the page.</p>
      {env.isDev && error instanceof Error && (
        <pre className="max-w-2xl overflow-auto rounded-md bg-muted p-3 text-left text-xs">{error.message}</pre>
      )}
      <div className="mt-2 flex gap-2">
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        <Link to={PATHS.dashboard} className={buttonVariants({ variant: "outline" })}>Go to overview</Link>
      </div>
    </main>
  );
}
