import { useContext } from "react";
import { TransactionDialogContext } from "./transaction-dialog-context";

export function useTransactionDialog() {
  const context = useContext(TransactionDialogContext);
  if (!context) throw new Error("useTransactionDialog must be used inside <TransactionDialogProvider>.");
  return context;
}
