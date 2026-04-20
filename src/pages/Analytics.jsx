import { SpendingByCategoryChart, MonthlyTrendChart, IncomeVsExpenseChart } from '../components/Charts';
import { useFinance } from '../context/FinanceContext';
import { useCurrency } from '../hooks/useCurrency';
import './Analytics.css';

export default function Analytics() {
  const { transactions } = useFinance();
  const { format } = useCurrency();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  const topSpendingCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const topCategory = Object.entries(topSpendingCategory).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h1>Financial Analytics</h1>
        <p className="subtitle">Visualize your spending patterns</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card income">
          <span className="metric-label">Total Income</span>
          <span className="metric-value">{format(totalIncome)}</span>
        </div>
        <div className="metric-card expense">
          <span className="metric-label">Total Expenses</span>
          <span className="metric-value">{format(totalExpenses)}</span>
        </div>
        <div className="metric-card net">
          <span className="metric-label">Net Balance</span>
          <span className={`metric-value ${netBalance >= 0 ? 'positive' : 'negative'}`}>
            {format(netBalance)}
          </span>
        </div>
        {topCategory && (
          <div className="metric-card top-category">
            <span className="metric-label">Top Spending</span>
            <span className="metric-value">
              {topCategory[0]} ({format(topCategory[1])})
            </span>
          </div>
        )}
      </div>

      <div className="charts-section">
        <SpendingByCategoryChart />
        <MonthlyTrendChart />
        <IncomeVsExpenseChart />
      </div>
    </div>
  );
}
