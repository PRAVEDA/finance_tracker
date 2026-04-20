import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiPlus } from 'react-icons/fi';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { useFinance } from '../context/FinanceContext';
import { useTransactions } from '../hooks/useTransactions';
import './Transactions.css';

export default function Transactions() {
  const { deleteTransaction, updateTransaction, transactions } = useFinance();
  const filteredTransactions = useTransactions();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  const handleEdit = (transaction) => {
    const updated = window.prompt('Edit title:', transaction.title);
    if (updated) {
      updateTransaction({ ...transaction, title: updated });
    }
  };

  return (
    <div className="transactions-page">
      <div className="page-header">
        <Link to="/" className="back-link">
          <FiArrowLeft /> Back
        </Link>
        <h1>All Transactions</h1>
        <Link to="/transactions/new" className="add-btn">
          <FiPlus /> Add New
        </Link>
      </div>

      <SearchBar />
      <Filters />

      <div className="transactions-container">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <p>No transactions found</p>
            <Link to="/transactions/new" className="add-first-btn">
              Add Your First Transaction
            </Link>
          </div>
        ) : (
          <div className="transactions-list">
            {filteredTransactions.map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

       <div className="transactions-summary">
        <span>
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </span>
      </div>
    </div>
  );
}
