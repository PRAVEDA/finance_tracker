import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useBudget() {
  const { transactions, budget } = useFinance();

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyStats = useMemo(() => {
    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const totalIncome = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const remaining = budget.monthlyBudget - totalExpenses;
    const percentageUsed = (totalExpenses / budget.monthlyBudget) * 100;

    return {
      totalIncome,
      totalExpenses,
      remaining,
      percentageUsed,
      transactionCount: monthTransactions.length,
    };
  }, [transactions, budget.monthlyBudget, currentMonth, currentYear]);

  return monthlyStats;
}
