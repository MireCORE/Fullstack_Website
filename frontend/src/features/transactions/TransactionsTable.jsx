import { ArrowDownLeftIcon, ArrowUpRightIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { Amount } from "@/components/common/amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

// Used by the dashboard (read-only) and the transactions page (with actions).
export default function TransactionsTable({ transactions, currency, onEdit, onDelete }) {
  const hasActions = Boolean(onEdit || onDelete);
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-6">Transaction</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Type</TableHead>
          <TableHead className={cn("text-right", !hasActions && "pr-6")}>Amount</TableHead>
          {hasActions && <TableHead className="pr-6 text-right"><span className="sr-only">Actions</span></TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((item) => {
          const Icon = item.type === "income" ? ArrowDownLeftIcon : ArrowUpRightIcon;
          return (
            <TableRow key={item._id}>
              <TableCell className="pl-6">
                <div className="flex items-center gap-3">
                  <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", item.type === "income" ? "bg-income/10 text-income" : "bg-expense/10 text-expense")}>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="max-w-56 truncate font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">{formatDate(item.date)}</TableCell>
              <TableCell><Badge variant={item.type}>{item.type}</Badge></TableCell>
              <TableCell className={cn("text-right", !hasActions && "pr-6")}>
                <Amount value={item.amount} type={item.type} currency={currency} />
              </TableCell>
              {hasActions && (
                <TableCell className="pr-6">
                  <div className="flex justify-end gap-1">
                    {onEdit && <Button variant="ghost" size="icon-sm" onClick={() => onEdit(item)} aria-label={`Edit ${item.title}`}><PencilIcon /></Button>}
                    {onDelete && <Button variant="ghost" size="icon-sm" className="hover:text-destructive" onClick={() => onDelete(item)} aria-label={`Delete ${item.title}`}><Trash2Icon /></Button>}
                  </div>
                </TableCell>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
