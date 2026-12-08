import { formatCurrency } from "@/lib/format";

export default function ChartTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-40 rounded-lg border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md">
      {label && <p className="mb-1 font-medium">{label}</p>}
      {payload.map((item) => (
        <div key={item.dataKey ?? item.name} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: item.color || item.payload?.fill }} aria-hidden="true" />
          <span className="text-muted-foreground">{item.name}</span>
          <span className="ml-auto font-medium tabular-nums">{formatCurrency(item.value, currency)}</span>
        </div>
      ))}
    </div>
  );
}
