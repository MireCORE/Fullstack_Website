import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowDownLeftIcon, ArrowUpRightIcon, CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { useCategories } from "@/hooks/useCategories";
import { useSaveTransaction } from "@/hooks/useFinanceMutations";
import { usePreferences } from "@/providers/usePreferences";
import { cn } from "@/lib/utils";
import { todayLocal, toTransactionPayload, transactionFormSchema } from "./schemas";

const TYPES = [
  { value: "expense", label: "Expense", icon: ArrowUpRightIcon },
  { value: "income", label: "Income", icon: ArrowDownLeftIcon },
];

function TransactionForm({ transaction, onDone }) {
  const categories = useCategories();
  const { currency } = usePreferences();
  const saveMutation = useSaveTransaction();
  const isEditing = Boolean(transaction?._id);

  const { register, handleSubmit, control, setValue, setError, formState: { errors } } = useForm({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      type: transaction?.type || "expense",
      title: transaction?.title || "",
      amount: transaction ? String(Math.abs(Number(transaction.amount))) : "",
      category: transaction?.category || categories.expense[0] || "",
      date: transaction?.date ? new Date(transaction.date).toISOString().slice(0, 10) : todayLocal(),
    },
  });

  const type = useWatch({ control, name: "type" });
  const availableCategories = categories[type] || [];

  const selectType = (next) => {
    setValue("type", next, { shouldDirty: true });
    setValue("category", categories[next]?.[0] || "", { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    try {
      await saveMutation.mutateAsync({ id: transaction?._id ?? null, payload: toTransactionPayload(values) });
      toast.success(isEditing ? "Transaction updated." : "Transaction added.");
      onDone();
    } catch (error) {
      setError("root.server", { message: error.message || "We couldn't save this transaction." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-1" role="group" aria-label="Transaction type">
        {TYPES.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={type === value}
            onClick={() => selectType(value)}
            className={cn(
              "flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              type === value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              type === value && (value === "income" ? "text-income" : "text-expense"),
            )}
          >
            <Icon className="size-4" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      <Field>
        <FieldLabel htmlFor="tx-title">Description</FieldLabel>
        <Input id="tx-title" placeholder="e.g. Monthly salary" maxLength={100} aria-invalid={Boolean(errors.title)} {...register("title")} />
        <FieldError>{errors.title?.message}</FieldError>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="tx-amount">Amount ({currency})</FieldLabel>
          <Input id="tx-amount" type="number" inputMode="decimal" min="0.01" step="0.01" placeholder="0.00" aria-invalid={Boolean(errors.amount)} {...register("amount")} />
          <FieldError>{errors.amount?.message}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="tx-date">Date</FieldLabel>
          <Input id="tx-date" type="date" aria-invalid={Boolean(errors.date)} {...register("date")} />
          <FieldError>{errors.date?.message}</FieldError>
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="tx-category">Category</FieldLabel>
        <NativeSelect id="tx-category" aria-invalid={Boolean(errors.category)} {...register("category")}>
          {availableCategories.map((category) => <option key={category} value={category}>{category}</option>)}
        </NativeSelect>
        <FieldError>{errors.category?.message}</FieldError>
      </Field>

      {errors.root?.server && (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertDescription>{errors.root.server.message}</AlertDescription>
        </Alert>
      )}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
        <Button type="submit" loading={saveMutation.isPending}>{isEditing ? "Save changes" : "Add transaction"}</Button>
      </DialogFooter>
    </form>
  );
}

export default function TransactionDialog({ open, transaction, onOpenChange }) {
  const isEditing = Boolean(transaction?._id);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit transaction" : "Add a transaction"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update the details below." : "Record money coming in or going out."}
          </DialogDescription>
        </DialogHeader>
        <TransactionForm key={transaction?._id ?? "new"} transaction={transaction} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
