import { Link } from 'react-router-dom';
import { FiPlus, FiList, FiPieChart, FiCreditCard } from 'react-icons/fi';
import TransactionCard from '../components/TransactionCard';
import BudgetCard from '../components/BudgetCard';
import { useFinance } from '../context/FinanceContext';
import { useTransactions } from '../hooks/useTransactions';
import './Dashboard.css';

export default function Dashboard() {
  const { transactions, deleteTransaction, updateTransaction } = useFinance();
  const recentTransactions = useTransactions().slice(0, 5);

  const handleDelete = (id) => {
    deleteTransaction(id);
  };

  const handleEdit = (transaction) => {
    updateTransaction(transaction);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Financial Dashboard</h1>
        <p className="subtitle">Track your spending and manage your budget</p>
      </div>

      <div className="dashboard-grid">
        <div className="main-content">
          <section className="quick-actions">
            <Link to="/transactions/new" className="action-card primary">
              <FiPlus size={24} />
              <div>
                <h3>Add Transaction</h3>
                <p>Record income or expense</p>
              </div>
            </Link>
            <Link to="/transactions" className="action-card">
              <FiList size={24} />
              <div>
                <h3>View All</h3>
                <p>Browse transactions</p>
              </div>
            </Link>
            <Link to="/analytics" className="action-card">
              <FiPieChart size={24} />
              <div>
                <h3>Analytics</h3>
                <p>View insights</p>
              </div>
            </Link>
            <Link to="/budget" className="action-card">
              <FiCreditCard size={24} />
              <div>
                <h3>Budget</h3>
                <p>Set monthly limit</p>
              </div>
            </Link>
          </section>

          <section className="recent-transactions">
            <div className="section-header">
              <h2>Recent Transactions</h2>
              <Link to="/transactions" className="view-all-link">
                View All
              </Link>
            </div>

            {recentTransactions.length === 0 ? (
              <div className="empty-state">
                <p>No transactions yet. Add your first transaction!</p>
                <Link to="/transactions/new" className="add-first-btn">
                  Add Transaction
                </Link>
              </div>
            ) : (
              <div className="transactions-list">
                {recentTransactions.map((transaction) => (
                  <TransactionCard
                    key={transaction.id}
                    transaction={transaction}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="sidebar">
          <BudgetCard />
        </aside>
      </div>
    </div>
  );
}
