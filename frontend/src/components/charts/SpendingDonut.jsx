import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartPieIcon } from "lucide-react";
import { EmptyState } from "@/components/common/empty-state";
import { formatCurrency } from "@/lib/format";
import ChartTooltip from "./ChartTooltip";
import { colorAt } from "./palette";

export default function SpendingDonut({ items = [], currency, total }) {
  if (!items.length || !total) {
    return <EmptyState icon={ChartPieIcon} title="No spending this month" description="Expenses you record will be broken down by category here." />;
  }

  return (
    <div className="flex flex-col items-center gap-6 px-6">
      <div className="relative size-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={items} dataKey="value" nameKey="category" innerRadius="64%" outerRadius="100%" paddingAngle={2} stroke="var(--card)" strokeWidth={2}>
              {items.map((item, index) => <Cell key={item.category} fill={colorAt(index)} />)}
            </Pie>
            <Tooltip content={<ChartTooltip currency={currency} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs text-muted-foreground">Total spent</span>
          <span className="font-heading text-base font-bold tabular-nums">{formatCurrency(total, currency, true)}</span>
        </div>
      </div>
      <ul className="w-full space-y-2.5 text-sm">
        {items.slice(0, 7).map((item, index) => (
          <li key={item.category} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: colorAt(index) }} aria-hidden="true" />
            <span className="truncate">{item.category}</span>
            <span className="ml-auto text-xs text-muted-foreground tabular-nums">{((item.value / total) * 100).toFixed(0)}%</span>
            <span className="w-24 text-right font-medium tabular-nums">{formatCurrency(item.value, currency)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
