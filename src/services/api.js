import axios from 'axios';

const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest';

const cache = new Map();

export async function fetchExchangeRates(baseCurrency = 'INR') {
  if (cache.has(baseCurrency)) {
    return cache.get(baseCurrency);
  }

  try {
    const response = await axios.get(`${EXCHANGE_RATE_API}/${baseCurrency}`);
    const rates = response.data.rates;
    cache.set(baseCurrency, rates);
    return rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw error;
  }
}

export function convertCurrency(amount, fromCurrency, toCurrency, rates) {
  if (fromCurrency === toCurrency) return amount;

  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;

  return (amount / fromRate) * toRate;
}

export async function getCurrencySymbol(currencyCode) {
  const symbols = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    AUD: 'A$',
    CAD: 'C$',
    CHF: 'CHF',
    CNY: '¥',
  };
  return symbols[currencyCode] || currencyCode;
}
