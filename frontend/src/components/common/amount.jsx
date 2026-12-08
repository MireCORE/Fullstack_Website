import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Amount({ value, currency, type, className }) {
  const isExpense = type ? type === "expense" : Number(value) < 0;
  return (
    <span className={cn("font-medium tabular-nums", isExpense ? "text-expense" : "text-income", className)}>
      {isExpense ? "−" : "+"}{formatCurrency(Math.abs(Number(value || 0)), currency)}
    </span>
  );
}
