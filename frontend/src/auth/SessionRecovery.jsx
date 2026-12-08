import { LockIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "./useAuth";

// Shown when the session cookie cannot be verified because the account service is unavailable (not a 401).
export default function SessionRecovery() {
  const { sessionError, retrySession, isRetryingSession, signOut } = useAuth();
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <LockIcon className="size-5" aria-hidden="true" />
          </span>
          <CardTitle className="text-xl">We couldn't verify your session</CardTitle>
          <CardDescription>
            {sessionError?.message || "The account service is temporarily unavailable. Your session could not be verified yet."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={retrySession} loading={isRetryingSession}>Try again</Button>
          <Button variant="outline" onClick={() => signOut("signed-out")}>Sign out</Button>
        </CardContent>
      </Card>
    </main>
  );
}
