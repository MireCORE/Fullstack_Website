import { useCallback } from "react";
import { useSearchParams } from "react-router";
import { currentMonthKey, isMonthKey } from "@/lib/format";

// The selected month lives in the URL (?month=2026-03): refresh-safe and shareable.
export function useMonthParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("month");
  const month = isMonthKey(requested) ? requested : currentMonthKey();

  const setMonth = useCallback((next) => {
    setSearchParams((current) => {
      const params = new URLSearchParams(current);
      if (!isMonthKey(next) || next === currentMonthKey()) params.delete("month");
      else params.set("month", next);
      return params;
    }, { replace: true });
  }, [setSearchParams]);

  return { month, setMonth };
}
