export const CURRENCIES = [
  { code: "USD", label: "US Dollar (USD)" },
  { code: "SOS", label: "Somali Shilling (SOS)" },
  { code: "EUR", label: "Euro (EUR)" },
  { code: "GBP", label: "British Pound (GBP)" },
  { code: "KES", label: "Kenyan Shilling (KES)" },
];

export const DEFAULT_CURRENCY = "USD";
export const isSupportedCurrency = (code) => CURRENCIES.some((item) => item.code === code);
