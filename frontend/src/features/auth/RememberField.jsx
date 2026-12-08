import { Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";

export default function RememberField({ control }) {
  return (
    <Controller
      control={control}
      name="remember"
      render={({ field }) => (
        <label className="flex items-start gap-2.5 text-sm">
          <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-0.5" />
          <span>
            <span className="font-medium">Keep me signed in</span>
            <span className="block text-xs text-muted-foreground">
              Only on devices you trust. Otherwise you are signed out when the browser closes.
            </span>
          </span>
        </label>
      )}
    />
  );
}
