import { useState } from "react";
import { useSearchParams } from "react-router";
import { DownloadIcon, FilterIcon, PlusIcon, ReceiptTextIcon, SearchIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/common/empty-state";
import { SectionSkeleton } from "@/components/common/loading";
import { PageHeader } from "@/components/common/page-header";
import { QueryError } from "@/components/common/query-error";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useFinanceQueries";
import { usePreferences } from "@/providers/usePreferences";
import DeleteTransactionDialog from "./DeleteTransactionDialog";
import TransactionsTable from "./TransactionsTable";
import { downloadTransactionsCsv } from "./export-csv";
import { useTransactionDialog } from "./useTransactionDialog";
import PaginationBar from "./PaginationBar";

const PAGE_SIZE = 10;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Filters live in the URL (?q=food&type=expense&page=2): refresh-safe, shareable, back-button friendly.
function readFilters(searchParams) {
  const type = searchParams.get("type");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  return {
    search: (searchParams.get("q") ?? "").slice(0, 100),
    type: type === "income" || type === "expense" ? type : "",
    category: (searchParams.get("category") ?? "").slice(0, 40),
    startDate: DATE_PATTERN.test(from ?? "") ? from : "",
    endDate: DATE_PATTERN.test(to ?? "") ? to : "",
  };
}

function FilterBar({ filters, categories, onApply, onClear, hasFilters }) {
  const allCategories = [...new Set([...categories.income, ...categories.expense])];
  return (
    <form
      // Re-created whenever the URL filters change (e.g. back button) so inputs never go stale.
      key={JSON.stringify(filters)}
      onSubmit={(event) => {
        event.preventDefault();
        onApply(Object.fromEntries(new FormData(event.currentTarget)));
      }}
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_9rem_11rem_auto]"
      role="search"
      aria-label="Filter transactions"
    >
      <div className="relative sm:col-span-2 lg:col-span-1">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input name="q" defaultValue={filters.search} placeholder="Search descriptions or categories…" aria-label="Search transactions" maxLength={100} className="pl-9" />
      </div>
      <NativeSelect name="type" defaultValue={filters.type} aria-label="Filter by type">
        <option value="">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </NativeSelect>
      <NativeSelect name="category" defaultValue={filters.category} aria-label="Filter by category">
        <option value="">All categories</option>
        {allCategories.map((category) => <option key={category} value={category}>{category}</option>)}
      </NativeSelect>
      <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
        <Button type="submit"><FilterIcon /> Apply</Button>
        {hasFilters && <Button type="button" variant="ghost" onClick={onClear}><XIcon /> Clear</Button>}
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground sm:col-span-2 lg:col-span-4">
        <label htmlFor="from-date">From</label>
        <Input id="from-date" type="date" name="from" defaultValue={filters.startDate} className="w-auto" />
        <label htmlFor="to-date">to</label>
        <Input id="to-date" type="date" name="to" defaultValue={filters.endDate} className="w-auto" />
      </div>
    </form>
  );
}

export default function TransactionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { currency } = usePreferences();
  const categories = useCategories();
  const { openTransactionDialog } = useTransactionDialog();
  const [deleting, setDeleting] = useState(null);

  const filters = readFilters(searchParams);
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const hasFilters = Object.values(filters).some(Boolean);

  const query = useTransactions({ page, limit: PAGE_SIZE, ...filters }, { keepPrevious: true });
  const transactions = query.data?.data?.transactions ?? [];
  const pagination = query.data?.pagination ?? { page, limit: PAGE_SIZE, total: 0, totalPages: 1 };

  const goToPage = (nextPage) => {
    setSearchParams((current) => {
      const params = new URLSearchParams(current);
      if (nextPage <= 1) params.delete("page");
      else params.set("page", String(nextPage));
      return params;
    });
  };

  const applyFilters = (values) => {
    const params = new URLSearchParams();
    const map = { q: values.q, type: values.type, category: values.category, from: values.from, to: values.to };
    Object.entries(map).forEach(([key, value]) => {
      const text = String(value ?? "").trim();
      if (text) params.set(key, text);
    });
    setSearchParams(params);
  };

  const exportPage = () => {
    downloadTransactionsCsv(transactions, `transactions-page-${page}.csv`);
    toast.success(`Exported ${transactions.length} transactions from this page.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Every inflow and outflow, clear and accounted for."
        actions={(
          <>
            <Button variant="outline" onClick={exportPage} disabled={!transactions.length}><DownloadIcon /> Export page</Button>
            <Button onClick={() => openTransactionDialog()}><PlusIcon /> Add transaction</Button>
          </>
        )}
      />

      <Card>
        <CardContent>
          <FilterBar filters={filters} categories={categories} hasFilters={hasFilters} onApply={applyFilters} onClear={() => setSearchParams({})} />
        </CardContent>
      </Card>

      <Card className="gap-4 overflow-hidden">
        <CardHeader>
          <CardTitle>All transactions</CardTitle>
          <CardDescription>{pagination.total} {pagination.total === 1 ? "record" : "records"}{hasFilters ? " match your filters" : " in your account"}</CardDescription>
        </CardHeader>

        {query.isError && <div className="px-6"><QueryError error={query.error} onRetry={() => query.refetch()} title="Unable to load transactions" /></div>}

        {query.isPending ? <SectionSkeleton rows={6} /> : transactions.length ? (
          <>
            <TransactionsTable transactions={transactions} currency={currency} onEdit={openTransactionDialog} onDelete={setDeleting} />
            <PaginationBar page={pagination.page} total={pagination.total} limit={pagination.limit} totalPages={pagination.totalPages} onChange={goToPage} />
          </>
        ) : !query.isError && (
          <EmptyState
            icon={ReceiptTextIcon}
            title="No transactions found"
            description={hasFilters ? "Try adjusting your search or filters." : "Your transaction history will show up here after your first entry."}
            action={<Button size="sm" onClick={() => openTransactionDialog()}><PlusIcon /> Add transaction</Button>}
          />
        )}
      </Card>

      <DeleteTransactionDialog
        transaction={deleting}
        onClose={() => setDeleting(null)}
        onDeleted={() => { if (transactions.length === 1 && page > 1) goToPage(page - 1); }}
      />
    </div>
  );
}
