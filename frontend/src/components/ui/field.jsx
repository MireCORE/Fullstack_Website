import { cn } from "@/lib/utils";
import { Label } from "./label";

export function Field({ className, ...props }) {
  return <div data-slot="field" className={cn("grid gap-2", className)} {...props} />;
}

export function FieldLabel(props) {
  return <Label data-slot="field-label" {...props} />;
}

export function FieldDescription({ className, ...props }) {
  return <p data-slot="field-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function FieldError({ className, children, ...props }) {
  if (!children) return null;
  return (
    <p data-slot="field-error" role="alert" className={cn("text-sm text-destructive", className)} {...props}>
      {children}
    </p>
  );
}
