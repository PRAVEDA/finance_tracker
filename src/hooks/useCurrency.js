import { useMemo } from 'react';

const CURRENCY_SYMBOL = '₹';
const CURRENCY_CODE = 'INR';

export function useCurrency() {
  const formatCurrency = (amount, currency = CURRENCY_CODE) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatCompact = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      notation: 'compact',
      compactDisplay: 'short',
      style: 'currency',
      currency: CURRENCY_CODE,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getSymbol = () => CURRENCY_SYMBOL;

  const getCode = () => CURRENCY_CODE;

  return useMemo(
    () => ({
      format: formatCurrency,
      formatCompact,
      symbol: getSymbol(),
      code: getCode(),
    }),
    []
  );
}
