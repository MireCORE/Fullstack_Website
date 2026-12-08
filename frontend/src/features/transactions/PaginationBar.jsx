import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaginationBar({ page, total, limit, totalPages, onChange }) {
  const first = Math.min((page - 1) * limit + 1, total);
  const last = Math.min(page * limit, total);
  return (
    <nav className="flex items-center justify-between gap-3 border-t px-6 pt-4" aria-label="Pagination">
      <p className="text-sm text-muted-foreground">Showing {first}–{last} of {total}</p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon-sm" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeftIcon /></Button>
        <span className="min-w-16 text-center text-sm tabular-nums" aria-current="page">{page} / {Math.max(1, totalPages || 1)}</span>
        <Button variant="outline" size="icon-sm" disabled={page >= (totalPages || 1)} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRightIcon /></Button>
      </div>
    </nav>
  );
}
