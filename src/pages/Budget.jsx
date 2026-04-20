import { useState } from 'react';
import { FiArrowLeft, FiEdit2 } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import './Budget.css';

export default function Budget() {
  const { budget, setBudget } = useFinance();
  const monthlyStats = useBudget();
  const { format } = useCurrency();
  const [isEditing, setIsEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(budget.monthlyBudget);

  const handleSave = () => {
    if (newBudget > 0) {
      setBudget(newBudget);
      setIsEditing(false);
    }
  };

  const getProgressColor = () => {
    if (monthlyStats.percentageUsed >= 100) return '#ef4444';
    if (monthlyStats.percentageUsed >= 80) return '#fbbf24';
    return '#22c55e';
  };

  return (
    <div className="budget-page">
      <div className="page-header">
        <button onClick={() => window.history.back()} className="back-btn">
          <FiArrowLeft /> Back
        </button>
        <h1>Budget Tracker</h1>
        <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
          <FiEdit2 /> {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      <div className="budget-overview">
        <div className="budget-total">
          <h2>Monthly Budget</h2>
          {isEditing ? (
            <div className="edit-form">
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(Number(e.target.value))}
                className="budget-input"
              />
              <button onClick={handleSave} className="save-btn">
                Save
              </button>
            </div>
          ) : (
            <div className="budget-amount" onClick={() => setIsEditing(true)}>
              {format(budget.monthlyBudget)}
            </div>
          )}
        </div>

        <div className="budget-progress-large">
          <div className="progress-circle" style={{ '--progress-color': getProgressColor() }}>
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path
                className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle"
                strokeDasharray={`${Math.min(monthlyStats.percentageUsed, 100)}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="progress-text">
              <span className="percentage">{Math.round(monthlyStats.percentageUsed)}%</span>
              <span className="label">Used</span>
            </div>
          </div>
        </div>
      </div>

      <div className="budget-details">
        <div className="detail-card income">
          <span className="detail-label">Total Income</span>
          <span className="detail-value">{format(monthlyStats.totalIncome)}</span>
        </div>
        <div className="detail-card expenses">
          <span className="detail-label">Total Expenses</span>
          <span className="detail-value">{format(monthlyStats.totalExpenses)}</span>
        </div>
        <div className="detail-card remaining">
          <span className="detail-label">Remaining</span>
          <span className={`detail-value ${monthlyStats.remaining >= 0 ? 'positive' : 'negative'}`}>
            {format(monthlyStats.remaining)}
          </span>
        </div>
      </div>

      <div className="budget-insights">
        <h3>Budget Insights</h3>
        {monthlyStats.percentageUsed >= 100 ? (
          <div className="insight-card warning">
            <p>You've exceeded your monthly budget. Consider reducing expenses in upcoming categories.</p>
          </div>
        ) : monthlyStats.percentageUsed >= 80 ? (
          <div className="insight-card caution">
            <p>You're close to your budget limit. Keep an eye on your spending.</p>
          </div>
        ) : (
          <div className="insight-card safe">
            <p>You're well within your budget. Great job!</p>
          </div>
        )}
      </div>
    </div>
  );
}
