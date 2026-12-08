import { cn } from "@/lib/utils";

export function BrandMark({ className }) {
  return (
    <span className={cn("grid size-8 shrink-0 grid-cols-2 gap-0.5 rounded-lg bg-primary p-1.5 text-primary-foreground", className)} aria-hidden="true">
      <span className="rounded-[3px] bg-current" />
      <span className="rounded-[3px] bg-current opacity-70" />
      <span className="rounded-[3px] bg-current opacity-50" />
      <span className="rounded-[3px] bg-current opacity-80" />
    </span>
  );
}

export function Brand({ className }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-heading text-lg font-extrabold tracking-tight", className)}>
      <BrandMark />
      <span>pennywise<span className="text-primary">.</span></span>
    </span>
  );
}
