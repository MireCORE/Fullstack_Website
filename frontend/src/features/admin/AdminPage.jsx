import { ArrowDownLeftIcon, ArrowUpRightIcon, ReceiptTextIcon, UsersIcon, WalletIcon } from "lucide-react";
import CategoryBars from "@/components/charts/CategoryBars";
import { PageSkeleton } from "@/components/common/loading";
import { PageHeader } from "@/components/common/page-header";
import { QueryError } from "@/components/common/query-error";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminOverview } from "@/hooks/useFinanceQueries";
import { usePreferences } from "@/providers/usePreferences";
import { formatCurrency } from "@/lib/format";

export default function AdminPage() {
  const { currency } = usePreferences();
  const query = useAdminOverview();
  const data = query.data?.data;

  if (query.isPending) return <PageSkeleton />;

  const top = (data?.topSpendingCategories ?? []).map((item) => ({ category: item.category, value: Number(item.totalSpent) }));

  return (
    <div className="space-y-6">
      <PageHeader title="Admin overview" description="Exercise overview combining demo records from all accounts. Visible to administrators only." />
      <QueryError error={query.error} onRetry={() => query.refetch()} title="Unable to load the admin overview" />
      {data && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Platform totals">
            <StatCard label="Users" icon={UsersIcon} value={Number(data.totalUsers).toLocaleString()} />
            <StatCard label="Transactions" icon={ReceiptTextIcon} value={Number(data.totalTransactions).toLocaleString()} />
            <StatCard label="Total income" icon={ArrowDownLeftIcon} tone="income" value={formatCurrency(data.totalIncome, currency, true)} />
            <StatCard label="Total expenses" icon={ArrowUpRightIcon} tone="expense" value={formatCurrency(data.totalExpenses, currency, true)} />
            <StatCard label="Net balance" icon={WalletIcon} tone="primary" value={formatCurrency(data.netBalance, currency, true)} />
          </section>
          <Card className="gap-4">
            <CardHeader><CardTitle>Top spending categories</CardTitle><CardDescription>Across all demo accounts</CardDescription></CardHeader>
            <CategoryBars items={top} currency={currency} />
          </Card>
        </>
      )}
    </div>
  );
}
