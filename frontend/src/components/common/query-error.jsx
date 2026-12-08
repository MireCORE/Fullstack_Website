import { CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function QueryError({ error, onRetry, title = "We couldn't load this information" }) {
  if (!error) return null;
  return (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        <p>{error.message || "Something went wrong. Please try again."}</p>
        {onRetry && <Button size="sm" variant="outline" className="mt-1 text-foreground" onClick={onRetry}>Try again</Button>}
      </AlertDescription>
    </Alert>
  );
}
