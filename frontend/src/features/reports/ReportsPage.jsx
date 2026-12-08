import CashFlowChart from "@/components/charts/CashFlowChart";
import CategoryBars from "@/components/charts/CategoryBars";
import SpendingDonut from "@/components/charts/SpendingDonut";
import { EmptyState } from "@/components/common/empty-state";
import { PageSkeleton, SectionSkeleton } from "@/components/common/loading";
import { MonthSwitcher } from "@/components/common/month-switcher";
import { PageHeader } from "@/components/common/page-header";
import { QueryError } from "@/components/common/query-error";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowDownLeftIcon, ArrowUpRightIcon, TableIcon, WalletIcon } from "lucide-react";
import { useMonthlyHistory, useMonthlySummary } from "@/hooks/useFinanceQueries";
import { useMonthParam } from "@/hooks/useMonthParam";
import { usePreferences } from "@/providers/usePreferences";
import { formatCurrency, monthLabel } from "@/lib/format";

export default function ReportsPage() {
  const { currency } = usePreferences();
  const { month, setMonth } = useMonthParam();
  const summaryQuery = useMonthlySummary(month);
  const historyQuery = useMonthlyHistory(month);

  const summary = summaryQuery.data?.data;
  if (summaryQuery.isPending && !summary) return <PageSkeleton />;

  const income = Number(summary?.totalIncome || 0);
  const expenses = Number(summary?.totalExpenses || 0);
  const net = Number(summary?.netBalance ?? income - expenses);
  const rows = summary?.categoryBreakdown ?? [];
  const breakdown = rows
    .filter((item) => Number(item.expenses) > 0)
    .map((item) => ({ category: item.category, value: Number(item.expenses) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-6">
      <PageHeader title="Reports & insights" description="Understand your habits, see your patterns and plan your next move." actions={<MonthSwitcher month={month} onChange={setMonth} />} />
      <QueryError error={summaryQuery.error} onRetry={() => summaryQuery.refetch()} title="Unable to refresh this report" />

      <section aria-label={`Totals for ${monthLabel(month)}`} className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total income" icon={ArrowDownLeftIcon} tone="income" value={formatCurrency(income, currency)} note="Money received in this period" />
        <StatCard label="Total expenses" icon={ArrowUpRightIcon} tone="expense" value={formatCurrency(expenses, currency)} note="Money spent in this period" />
        <StatCard label="Net cash flow" icon={WalletIcon} tone="primary" value={formatCurrency(net, currency)} note={net >= 0 ? "You kept more than you spent" : "Spending exceeded income"} />
      </section>

      <Card className="gap-4">
        <CardHeader><CardTitle>Six-month cash flow</CardTitle><CardDescription>How much came in and went out over time</CardDescription></CardHeader>
        {historyQuery.isPending ? <SectionSkeleton rows={3} /> : <CashFlowChart data={historyQuery.data ?? []} currency={currency} height={300} />}
        {historyQuery.isError && <div className="px-6"><QueryError error={historyQuery.error} onRetry={() => historyQuery.refetch()} /></div>}
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="gap-4"><CardHeader><CardTitle>Expense distribution</CardTitle><CardDescription>Share of spending by category</CardDescription></CardHeader><SpendingDonut items={breakdown} total={expenses} currency={currency} /></Card>
        <Card className="gap-4"><CardHeader><CardTitle>Top spending categories</CardTitle><CardDescription>Ranked by total expenses</CardDescription></CardHeader><CategoryBars items={breakdown.slice(0, 6)} currency={currency} /></Card>
      </div>

      <Card className="gap-4 overflow-hidden">
        <CardHeader><CardTitle>Category detail</CardTitle><CardDescription>Income and expenses for {monthLabel(month)}</CardDescription></CardHeader>
        {rows.length ? (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Category</TableHead>
                <TableHead className="text-right">Income</TableHead>
                <TableHead className="text-right">Expenses</TableHead>
                <TableHead className="pr-6 text-right">Entries</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((item) => (
                <TableRow key={item.category}>
                  <TableCell className="pl-6 font-medium">{item.category}</TableCell>
                  <TableCell className="text-right text-income tabular-nums">{formatCurrency(item.income, currency)}</TableCell>
                  <TableCell className="text-right text-expense tabular-nums">{formatCurrency(item.expenses, currency)}</TableCell>
                  <TableCell className="pr-6 text-right tabular-nums">{item.transactionCount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : <EmptyState icon={TableIcon} title="No activity this month" description="Choose another month or add transactions." />}
      </Card>
    </div>
  );
}
