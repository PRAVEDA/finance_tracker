import { FiFilter } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES, TRANSACTION_TYPES, SORT_OPTIONS } from '../utils/constants';
import './Filters.css';

export default function Filters({ onSortChange }) {
  const { filters, setFilter, sortBy, sortOrder, setSort, resetFilters } = useFinance();

  const handleCategoryChange = (e) => {
    setFilter('category', e.target.value);
  };

  const handleTypeChange = (e) => {
    setFilter('type', e.target.value);
  };

  const handleSortChange = (e) => {
    const newSortBy = e.target.value;
    const newSortOrder = sortBy === newSortBy && sortOrder === 'desc' ? 'asc' : 'desc';
    setSort(newSortBy, newSortOrder);
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.type !== 'all' ||
    filters.startDate ||
    filters.endDate ||
    filters.searchQuery;

  return (
    <div className="filters">
      <div className="filters-header">
        <FiFilter />
        <span>Filters</span>
        {hasActiveFilters && (
          <button className="reset-filters-btn" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label>Category</label>
          <select value={filters.category} onChange={handleCategoryChange}>
            <option value="all">All Categories</option>
            {Object.values(CATEGORIES).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Type</label>
          <select value={filters.type} onChange={handleTypeChange}>
            <option value="all">All Types</option>
            <option value={TRANSACTION_TYPES.INCOME}>Income</option>
            <option value={TRANSACTION_TYPES.EXPENSE}>Expense</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select value={sortBy} onChange={handleSortChange}>
            <option value={SORT_OPTIONS.DATE}>Date</option>
            <option value={SORT_OPTIONS.AMOUNT}>Amount</option>
            <option value={SORT_OPTIONS.CATEGORY}>Category</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Order</label>
          <button
            className="sort-order-btn"
            onClick={() => setSort(sortBy, sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
        </div>

        <div className="filter-group">
          <label>From Date</label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => setFilter('startDate', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>To Date</label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => setFilter('endDate', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
