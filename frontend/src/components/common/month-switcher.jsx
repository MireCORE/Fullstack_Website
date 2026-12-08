import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addMonths, currentMonthKey, monthLabel } from "@/lib/format";

// Cross-browser replacement for <input type="month"> (Firefox desktop has no picker).
export function MonthSwitcher({ month, onChange }) {
  const isCurrent = month === currentMonthKey();
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Reporting month">
      <Button variant="outline" size="icon" onClick={() => onChange(addMonths(month, -1))} aria-label="Previous month">
        <ChevronLeftIcon />
      </Button>
      <div className="flex h-9 min-w-40 items-center justify-center gap-2 rounded-md border bg-background px-3 text-sm font-medium dark:bg-input/30" aria-live="polite">
        <CalendarIcon className="size-4 text-muted-foreground" aria-hidden="true" />
        {monthLabel(month)}
      </div>
      <Button variant="outline" size="icon" onClick={() => onChange(addMonths(month, 1))} aria-label="Next month">
        <ChevronRightIcon />
      </Button>
      {!isCurrent && <Button variant="ghost" size="sm" onClick={() => onChange(currentMonthKey())}>This month</Button>}
    </div>
  );
}
