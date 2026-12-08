import { Loader2Icon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Brand } from "./brand";

export function FullPageLoader({ label = "Opening your secure workspace…" }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background" role="status" aria-live="polite">
      <Brand />
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
        {label}
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading content">
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Card key={index}><CardHeader><Skeleton className="h-4 w-24" /><Skeleton className="mt-2 h-8 w-32" /></CardHeader></Card>
        ))}
      </div>
      <Card><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
    </div>
  );
}

export function SectionSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3 px-6" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, index) => <Skeleton key={index} className="h-10 w-full" />)}
    </div>
  );
}
