import { motion } from 'framer-motion';
import { FiTrash2, FiEdit2 } from 'react-icons/fi';
import { useCurrency } from '../hooks/useCurrency';
import { CATEGORY_ICONS } from '../utils/constants';
import './TransactionCard.css';

export default function TransactionCard({ transaction, onEdit, onDelete }) {
  const { format } = useCurrency();
  const isExpense = transaction.type === 'expense';

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className={`transaction-card ${isExpense ? 'expense' : 'income'}`}
    >
      <div className="transaction-icon">
        {CATEGORY_ICONS[transaction.category] || '📦'}
      </div>

      <div className="transaction-details">
        <h3 className="transaction-title">{transaction.title}</h3>
        <div className="transaction-meta">
          <span className="transaction-category">{transaction.category}</span>
          <span className="transaction-date">{formatDate(transaction.date)}</span>
        </div>
        {transaction.notes && (
          <p className="transaction-notes">{transaction.notes}</p>
        )}
        {transaction.recurring && (
          <span className="recurring-badge">🔄 Recurring</span>
        )}
      </div>

      <div className="transaction-amount-section">
        <span className={`transaction-amount ${isExpense ? 'expense' : 'income'}`}>
          {isExpense ? '-' : '+'}{format(transaction.amount)}
        </span>
        <div className="transaction-actions">
          <button
            className="action-btn edit"
            onClick={() => onEdit(transaction)}
            aria-label="Edit transaction"
          >
            <FiEdit2 size={16} />
          </button>
          <button
            className="action-btn delete"
            onClick={() => onDelete(transaction.id)}
            aria-label="Delete transaction"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
