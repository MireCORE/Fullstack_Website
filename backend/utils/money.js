export const MAX_TRANSACTION_AMOUNT = 1_000_000_000;
export const MONEY_DECIMAL_PLACES = 2;

export const hasAtMostTwoDecimalPlaces = (value) => {
  if (!Number.isFinite(value)) return false;
  const scaled = Math.abs(value) * 100;
  return Math.abs(scaled - Math.round(scaled)) < 1e-7;
};

export const roundMoney = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return 0;
  const sign = Math.sign(amount) || 1;
  return sign * Math.round((Math.abs(amount) + Number.EPSILON) * 100) / 100;
};
