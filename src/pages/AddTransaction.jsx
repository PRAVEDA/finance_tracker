import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useFinance } from '../context/FinanceContext';
import { useCurrency } from '../hooks/useCurrency';
import { CATEGORIES, TRANSACTION_TYPES } from '../utils/constants';
import './AddTransaction.css';

const transactionSchema = yup.object().shape({
  title: yup.string().required('Title is required').min(2, 'Title must be at least 2 characters').max(50, 'Title must be less than 50 characters'),
  amount: yup.number().required('Amount is required').positive('Amount must be positive').typeError('Amount must be a number'),
  category: yup.string().required('Category is required'),
  type: yup.string().required('Type is required').oneOf([TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE]),
  date: yup.date().required('Date is required'),
  notes: yup.string().max(200, 'Notes must be less than 200 characters').optional(),
  recurring: yup.boolean().default(false),
});

export default function AddTransaction() {
  const navigate = useNavigate();
  const { addTransaction } = useFinance();
  const { format } = useCurrency();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(transactionSchema),
    defaultValues: {
      type: TRANSACTION_TYPES.EXPENSE,
      date: new Date().toISOString().split('T')[0],
      recurring: false,
    },
  });

  const transactionType = watch('type');

  const onSubmit = (data) => {
    addTransaction({
      ...data,
      amount: Number(data.amount),
      date: new Date(data.date),
    });

    reset();
    navigate('/transactions');
  };

  const expenseCategories = Object.values(CATEGORIES);

  const incomeCategories = Object.values({
    SALARY: 'Salary',
    FREELANCE: 'Freelance',
    INVESTMENT: 'Investment',
    GIFT: 'Gift',
    OTHER: 'Other',
  });

  const currentCategories = transactionType === TRANSACTION_TYPES.EXPENSE ? expenseCategories : incomeCategories;

  return (
    <div className="add-transaction-page">
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <FiArrowLeft /> Back
        </button>
        <h1>Add Transaction</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="transaction-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              {...register('title')}
              placeholder="What did you spend on?"
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-text">{errors.title.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount (₹) *</label>
            <input
              id="amount"
              type="number"
              step="0.01"
              {...register('amount')}
              placeholder="0.00"
              className={errors.amount ? 'error' : ''}
            />
            {errors.amount && <span className="error-text">{errors.amount.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type">Type *</label>
            <select id="type" {...register('type')}>
              <option value={TRANSACTION_TYPES.EXPENSE}>Expense</option>
              <option value={TRANSACTION_TYPES.INCOME}>Income</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select id="category" {...register('category')}>
              <option value="">Select category</option>
              {currentCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="error-text">{errors.category.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date *</label>
            <input id="date" type="date" {...register('date')} className={errors.date ? 'error' : ''} />
            {errors.date && <span className="error-text">{errors.date.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="recurring">
              <input id="recurring" type="checkbox" {...register('recurring')} />
              Recurring Transaction
            </label>
            <span className="help-text">Check if this is a regular expense</span>
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            {...register('notes')}
            placeholder="Add any additional details..."
            rows={3}
            className={errors.notes ? 'error' : ''}
          />
          {errors.notes && <span className="error-text">{errors.notes.message}</span>}
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate(-1)} className="cancel-btn">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="submit-btn">
            {isSubmitting ? 'Saving...' : 'Save Transaction'}
          </button>
        </div>
      </form>
    </div>
  );
}
