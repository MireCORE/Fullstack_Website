import { buttonVariants } from "./button-variants";
import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";


export function Button({ className, variant, size, type = "button", loading = false, disabled, children, ...props }) {
  return (
    <button
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader2Icon className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
