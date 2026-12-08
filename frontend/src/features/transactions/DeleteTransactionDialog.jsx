import { toast } from "sonner";
import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteTransaction } from "@/hooks/useFinanceMutations";

export default function DeleteTransactionDialog({ transaction, onClose, onDeleted }) {
  const deleteMutation = useDeleteTransaction();

  const confirm = async () => {
    try {
      await deleteMutation.mutateAsync(transaction._id);
      toast.success("Transaction deleted.");
      onDeleted?.();
      onClose();
    } catch (error) {
      toast.error(error.message || "Unable to delete this transaction.");
    }
  };

  return (
    <AlertDialog open={Boolean(transaction)} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mx-auto mb-1 flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive sm:mx-0">
            <Trash2Icon className="size-5" aria-hidden="true" />
          </div>
          <AlertDialogTitle>Delete this transaction?</AlertDialogTitle>
          <AlertDialogDescription>
            <strong className="text-foreground">{transaction?.title}</strong> will be permanently removed from your records. This can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <Button variant="destructive" onClick={confirm} loading={deleteMutation.isPending}>Delete</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
