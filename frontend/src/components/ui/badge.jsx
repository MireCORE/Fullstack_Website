import { badgeVariants } from "./badge-variants";
import { cn } from "@/lib/utils";


export function Badge({ className, variant, ...props }) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
