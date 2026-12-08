import { ListOrderedIcon } from "lucide-react";
import { EmptyState } from "@/components/common/empty-state";
import { formatCurrency } from "@/lib/format";
import { colorAt } from "./palette";

export default function CategoryBars({ items = [], currency }) {
  if (!items.length) return <EmptyState icon={ListOrderedIcon} title="Nothing to rank yet" description="Categories will be ranked here once you record expenses." />;
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <ul className="space-y-4 px-6">
      {items.map((item, index) => (
        <li key={item.category} className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate font-medium">{item.category}</span>
            <span className="tabular-nums text-muted-foreground">{formatCurrency(item.value, currency)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted" role="presentation">
            <div className="h-full rounded-full" style={{ width: `${(item.value / max) * 100}%`, background: colorAt(index) }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
