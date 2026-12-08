import { useCallback, useState } from "react";
import { TransactionDialogContext } from "./transaction-dialog-context";
import TransactionDialog from "./TransactionDialog";

// One dialog for the whole private area: any page or the top bar can open it
// with openTransactionDialog() (add) or openTransactionDialog(transaction) (edit).
export default function TransactionDialogProvider({ children }) {
  const [state, setState] = useState({ open: false, transaction: null, instance: 0 });

  const openTransactionDialog = useCallback((transaction = null) => {
    setState((current) => ({ open: true, transaction, instance: current.instance + 1 }));
  }, []);

  return (
    <TransactionDialogContext value={{ openTransactionDialog }}>
      {children}
      <TransactionDialog
        key={state.instance}
        open={state.open}
        transaction={state.transaction}
        onOpenChange={(open) => setState((current) => ({ ...current, open }))}
      />
    </TransactionDialogContext>
  );
}
