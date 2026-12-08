import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartNoAxesColumnIcon } from "lucide-react";
import { EmptyState } from "@/components/common/empty-state";
import { formatCurrency } from "@/lib/format";
import ChartTooltip from "./ChartTooltip";

export default function CashFlowChart({ data = [], currency, height = 280 }) {
  const id = useId().replace(/:/g, "");
  const hasActivity = data.some((item) => item.income > 0 || item.expenses > 0);

  if (!hasActivity) {
    return <EmptyState icon={ChartNoAxesColumnIcon} title="No cash flow yet" description="Your monthly income and expenses will appear here once you add transactions." />;
  }

  return (
    <figure className="px-2 sm:px-4">
      <figcaption className="sr-only">Income and expenses for the last {data.length} months</figcaption>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`${id}-income`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" style={{ stopColor: "var(--chart-1)", stopOpacity: 0.25 }} />
              <stop offset="95%" style={{ stopColor: "var(--chart-1)", stopOpacity: 0 }} />
            </linearGradient>
            <linearGradient id={`${id}-expenses`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" style={{ stopColor: "var(--chart-5)", stopOpacity: 0.12 }} />
              <stop offset="95%" style={{ stopColor: "var(--chart-5)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={64} tickFormatter={(value) => formatCurrency(value, currency, true)} />
          <Tooltip content={<ChartTooltip currency={currency} />} cursor={{ stroke: "var(--border)" }} />
          <Area type="monotone" dataKey="income" name="Income" stroke="var(--chart-1)" strokeWidth={2} fill={`url(#${id}-income)`} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--chart-5)" strokeWidth={2} fill={`url(#${id}-expenses)`} />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-2 flex justify-center gap-5 text-xs text-muted-foreground" aria-hidden="true">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-1" />Income</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-5" />Expenses</span>
      </div>
      {/* Screen-reader alternative to the hover-only chart. */}
      <table className="sr-only">
        <caption>Monthly income and expenses</caption>
        <thead><tr><th>Month</th><th>Income</th><th>Expenses</th></tr></thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.month}><td>{item.label}</td><td>{formatCurrency(item.income, currency)}</td><td>{formatCurrency(item.expenses, currency)}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
