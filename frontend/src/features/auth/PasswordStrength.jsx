import { cn } from "@/lib/utils";
import { getPasswordStrength } from "./schemas";

const COLORS = ["bg-destructive", "bg-destructive", "bg-amber-500", "bg-primary/70", "bg-primary"];

export default function PasswordStrength({ password }) {
  const { score, label } = getPasswordStrength(password);
  if (!password) return null;
  return (
    <div className="space-y-1" aria-live="polite">
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span key={step} className={cn("h-1 flex-1 rounded-full bg-muted transition-colors", score >= step && COLORS[score])} />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Password strength: <span className="font-medium text-foreground">{label}</span></p>
    </div>
  );
}
