import { useCallback, useState } from "react";
import { DEFAULT_CURRENCY, isSupportedCurrency } from "@/config/currencies";
import { PreferencesContext } from "./preferences-context";

const CURRENCY_KEY = "pft_currency";

const readCurrency = () => {
  try {
    const stored = window.localStorage.getItem(CURRENCY_KEY);
    return isSupportedCurrency(stored) ? stored : DEFAULT_CURRENCY;
  } catch {
    return DEFAULT_CURRENCY;
  }
};

// Display currency only: it changes how amounts are formatted, never the stored numbers.
export default function PreferencesProvider({ children }) {
  const [currency, setCurrencyState] = useState(readCurrency);

  const setCurrency = useCallback((next) => {
    if (!isSupportedCurrency(next)) return;
    setCurrencyState(next);
    try { window.localStorage.setItem(CURRENCY_KEY, next); } catch { /* storage unavailable */ }
  }, []);

  return <PreferencesContext value={{ currency, setCurrency }}>{children}</PreferencesContext>;
}
