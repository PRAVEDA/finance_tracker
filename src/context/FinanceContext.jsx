import { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext();

const STORAGE_KEY = 'finance_tracker_data';

const initialState = {
  transactions: [],
  budget: {
    monthlyBudget: 50000,
  },
  filters: {
    searchQuery: '',
    category: 'all',
    type: 'all',
    startDate: '',
    endDate: '',
  },
  sortBy: 'date',
  sortOrder: 'desc',
};

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...initialState,
        ...parsed,
        transactions: parsed.transactions?.map(t => ({
          ...t,
          date: new Date(t.date),
        })) || [],
      };
    }
  } catch (error) {
    console.error('Error loading from storage:', error);
  }
  return initialState;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving to storage:', error);
  }
}

function financeReducer(state, action) {
  let newState;

  switch (action.type) {
    case 'ADD_TRANSACTION':
      newState = {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
      break;

    case 'UPDATE_TRANSACTION':
      newState = {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
      break;

    case 'DELETE_TRANSACTION':
      newState = {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
      break;

    case 'SET_BUDGET':
      newState = {
        ...state,
        budget: { ...state.budget, monthlyBudget: action.payload },
      };
      break;

    case 'SET_FILTER':
      newState = {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      };
      break;

    case 'SET_SORT':
      newState = {
        ...state,
        sortBy: action.payload.sortBy,
        sortOrder: action.payload.sortOrder,
      };
      break;

    case 'RESET_FILTERS':
      newState = {
        ...state,
        filters: initialState.filters,
      };
      break;

    case 'LOAD_DATA':
      newState = { ...state, ...action.payload };
      break;

    default:
      return state;
  }

  saveToStorage(newState);
  return newState;
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState, loadFromStorage);

  const addTransaction = (transaction) => {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: { ...transaction, id: uuidv4() },
    });
  };

  const updateTransaction = (transaction) => {
    dispatch({
      type: 'UPDATE_TRANSACTION',
      payload: transaction,
    });
  };

  const deleteTransaction = (id) => {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id,
    });
  };

  const setBudget = (amount) => {
    dispatch({
      type: 'SET_BUDGET',
      payload: amount,
    });
  };

  const setFilter = (key, value) => {
    dispatch({
      type: 'SET_FILTER',
      payload: { key, value },
    });
  };

  const setSort = (sortBy, sortOrder) => {
    dispatch({
      type: 'SET_SORT',
      payload: { sortBy, sortOrder },
    });
  };

  const resetFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  const value = {
    ...state,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setBudget,
    setFilter,
    setSort,
    resetFilters,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
