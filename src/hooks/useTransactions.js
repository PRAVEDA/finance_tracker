import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useTransactions() {
  const { transactions, filters, sortBy, sortOrder } = useFinance();

  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.notes?.toLowerCase().includes(query)
      );
    }

    if (filters.category && filters.category !== 'all') {
      result = result.filter((t) => t.category === filters.category);
    }

    if (filters.type && filters.type !== 'all') {
      result = result.filter((t) => t.type === filters.type);
    }

    if (filters.startDate) {
      const start = new Date(filters.startDate);
      start.setHours(0, 0, 0, 0);
      result = result.filter((t) => new Date(t.date) >= start);
    }

    if (filters.endDate) {
      const end = new Date(filters.endDate);
      end.setHours(23, 59, 59, 999);
      result = result.filter((t) => new Date(t.date) <= end);
    }

    result.sort((a, b) => {
      let compareA = a[sortBy];
      let compareB = b[sortBy];

      if (sortBy === 'date') {
        compareA = new Date(compareA);
        compareB = new Date(compareB);
      }

      if (sortOrder === 'asc') {
        return compareA > compareB ? 1 : -1;
      } else {
        return compareA < compareB ? 1 : -1;
      }
    });

    return result;
  }, [transactions, filters, sortBy, sortOrder]);

  return processedTransactions;
}
