import { TimerIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function SessionTimeoutDialog({ open, secondsLeft, onStay, onSignOut }) {
  return (
    // onOpenChange is intentionally empty: only the two buttons can answer the question.
    <AlertDialog open={open} onOpenChange={() => {}}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mx-auto mb-1 flex size-11 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 sm:mx-0 dark:text-amber-400">
            <TimerIcon className="size-5" aria-hidden="true" />
          </div>
          <AlertDialogTitle>Are you still there?</AlertDialogTitle>
          <AlertDialogDescription>
            For your security you will be signed out in <strong className="text-foreground tabular-nums">{secondsLeft}s</strong> because
            there has been no activity.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button variant="outline" onClick={onSignOut}>Sign out now</Button>
          <Button onClick={onStay} autoFocus>Stay signed in</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
