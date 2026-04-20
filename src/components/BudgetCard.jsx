import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import './BudgetCard.css';

export default function BudgetCard() {
  const { totalIncome, totalExpenses, remaining, percentageUsed } = useBudget();
  const { format, formatCompact } = useCurrency();

  const getStatusClass = () => {
    if (percentageUsed >= 100) return 'danger';
    if (percentageUsed >= 80) return 'warning';
    return 'safe';
  };

  const getStatusText = () => {
    if (percentageUsed >= 100) return 'Over Budget';
    if (percentageUsed >= 80) return 'Almost there';
    return 'On Track';
  };

  const progressWidth = Math.min(percentageUsed, 100);

  return (
    <div className="budget-card">
      <div className="budget-header">
        <h3>Monthly Budget</h3>
        <span className={`budget-status ${getStatusClass()}`}>{getStatusText()}</span>
      </div>

      <div className="budget-stats">
        <div className="stat-item">
          <span className="stat-label">Income</span>
          <span className="stat-value income">{format(totalIncome)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Expenses</span>
          <span className="stat-value expense">{format(totalExpenses)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Remaining</span>
          <span className={`stat-value ${remaining >= 0 ? 'positive' : 'negative'}`}>
            {format(remaining)}
          </span>
        </div>
      </div>

      <div className="budget-progress">
        <div className="progress-bar">
          <div
            className={`progress-fill ${getStatusClass()}`}
            style={{ width: `${progressWidth}%` }}
          />
        </div>
        <div className="progress-label">
          <span>{Math.round(percentageUsed)}% used</span>
          <span>{formatCompact(remaining)} left</span>
        </div>
      </div>
    </div>
  );
}
