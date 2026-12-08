import { Link } from "react-router";
import { ArrowDownLeftIcon, ArrowUpRightIcon, PiggyBankIcon, PlusIcon, ReceiptTextIcon, WalletIcon } from "lucide-react";
import CashFlowChart from "@/components/charts/CashFlowChart";
import SpendingDonut from "@/components/charts/SpendingDonut";
import { EmptyState } from "@/components/common/empty-state";
import { PageSkeleton, SectionSkeleton } from "@/components/common/loading";
import { MonthSwitcher } from "@/components/common/month-switcher";
import { PageHeader } from "@/components/common/page-header";
import { QueryError } from "@/components/common/query-error";
import { StatCard } from "@/components/common/stat-card";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMonthlyHistory, useMonthlySummary, useTransactions } from "@/hooks/useFinanceQueries";
import { useMonthParam } from "@/hooks/useMonthParam";
import { useAuth } from "@/auth/useAuth";
import { PATHS } from "@/config/paths";
import { usePreferences } from "@/providers/usePreferences";
import { formatCurrency, formatPercent, monthLabel } from "@/lib/format";
import TransactionsTable from "@/features/transactions/TransactionsTable";
import { useTransactionDialog } from "@/features/transactions/useTransactionDialog";

// Real month-over-month change (null when last month had no data to compare with).
const changeVersus = (current, previous) => (previous ? ((current - previous) / Math.abs(previous)) * 100 : null);
const changeNote = (change) => (change === null ? "No data for the previous month" : `${formatPercent(change)} vs last month`);

export default function DashboardPage() {
  const { user } = useAuth();
  const { currency } = usePreferences();
  const { month, setMonth } = useMonthParam();
  const { openTransactionDialog } = useTransactionDialog();

  const summaryQuery = useMonthlySummary(month);
  const historyQuery = useMonthlyHistory(month);
  const recentQuery = useTransactions({ page: 1, limit: 6 });

  const summary = summaryQuery.data?.data;
  if (summaryQuery.isPending && !summary) return <PageSkeleton />;

  const income = Number(summary?.totalIncome || 0);
  const expenses = Number(summary?.totalExpenses || 0);
  const net = Number(summary?.netBalance ?? income - expenses);
  const savingsRate = income > 0 ? Math.max(0, Math.min(100, (net / income) * 100)) : 0;

  const history = historyQuery.data ?? [];
  const previous = history.length > 1 ? history[history.length - 2] : null;
  const breakdown = (summary?.categoryBreakdown ?? [])
    .filter((item) => Number(item.expenses) > 0)
    .map((item) => ({ category: item.category, value: Number(item.expenses) }))
    .sort((a, b) => b.value - a.value);
  const recent = recentQuery.data?.data?.transactions ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description="Here's how your money moved this month."
        actions={<MonthSwitcher month={month} onChange={setMonth} />}
      />

      <QueryError error={summaryQuery.error} onRetry={() => summaryQuery.refetch()} title="Unable to refresh this month" />

      <section aria-label={`Summary for ${monthLabel(month)}`} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Net cash flow" icon={WalletIcon} tone="primary" value={formatCurrency(net, currency)} note={net >= 0 ? "You kept more than you spent" : "Spending exceeded income"} />
        <StatCard label="Total income" icon={ArrowDownLeftIcon} tone="income" value={formatCurrency(income, currency)} note={previous ? changeNote(changeVersus(income, previous.income)) : undefined} />
        <StatCard label="Total expenses" icon={ArrowUpRightIcon} tone="expense" value={formatCurrency(expenses, currency)} note={previous ? changeNote(changeVersus(expenses, previous.expenses)) : undefined} />
        <StatCard label="Savings rate" icon={PiggyBankIcon} value={`${savingsRate.toFixed(0)}%`} note="Share of income you kept">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={Math.round(savingsRate)} aria-valuemin={0} aria-valuemax={100} aria-label="Savings rate">
            <div className="h-full rounded-full bg-primary" style={{ width: `${savingsRate}%` }} />
          </div>
        </StatCard>
      </section>

      <div className="grid gap-6 xl:grid-cols-5">
        <Card className="gap-4 xl:col-span-3">
          <CardHeader>
            <CardTitle>Cash flow</CardTitle>
            <CardDescription>Income and expenses over the last six months</CardDescription>
          </CardHeader>
          {historyQuery.isPending ? <SectionSkeleton rows={3} /> : <CashFlowChart data={history} currency={currency} />}
          {historyQuery.isError && <div className="px-6"><QueryError error={historyQuery.error} onRetry={() => historyQuery.refetch()} /></div>}
        </Card>

        <Card className="gap-4 xl:col-span-2">
          <CardHeader>
            <CardTitle>Spending by category</CardTitle>
            <CardDescription>{monthLabel(month)}</CardDescription>
          </CardHeader>
          <SpendingDonut items={breakdown} total={expenses} currency={currency} />
        </Card>
      </div>

      <Card className="gap-4 overflow-hidden">
        <CardHeader>
          <CardTitle>Recent transactions</CardTitle>
          <CardDescription>Your latest activity</CardDescription>
          <CardAction><Link to={PATHS.transactions} className={buttonVariants({ variant: "ghost", size: "sm" })}>View all</Link></CardAction>
        </CardHeader>
        {recentQuery.isError && <div className="px-6"><QueryError error={recentQuery.error} onRetry={() => recentQuery.refetch()} /></div>}
        {recentQuery.isPending ? <SectionSkeleton /> : recent.length ? (
          <TransactionsTable transactions={recent} currency={currency} />
        ) : !recentQuery.isError && (
          <EmptyState icon={ReceiptTextIcon} title="No transactions yet" description="Add your first income or expense to bring this overview to life."
            action={<Button size="sm" onClick={() => openTransactionDialog()}><PlusIcon /> Add transaction</Button>} />
        )}
      </Card>
    </div>
  );
}
