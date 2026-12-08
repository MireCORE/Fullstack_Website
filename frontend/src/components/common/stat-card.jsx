import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TONES = {
  neutral: "bg-muted text-foreground",
  income: "bg-income/10 text-income",
  expense: "bg-expense/10 text-expense",
  primary: "bg-primary/10 text-primary",
};

export function StatCard({ label, value, note, icon: Icon, tone = "neutral", children }) {
  return (
    <Card className="gap-3 py-5">
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          {Icon && (
            <span className={cn("flex size-8 items-center justify-center rounded-md", TONES[tone])}>
              <Icon className="size-4" aria-hidden="true" />
            </span>
          )}
        </div>
        <div className="font-heading text-2xl font-bold tracking-tight tabular-nums">{value}</div>
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
        {children}
      </CardContent>
    </Card>
  );
}
