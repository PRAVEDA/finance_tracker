import { FiSearch } from 'react-icons/fi';
import { useDebounce } from '../hooks/useDebounce';
import { useFinance } from '../context/FinanceContext';
import './SearchBar.css';

export default function SearchBar() {
  const { filters, setFilter } = useFinance();
  const debouncedSearch = useDebounce(filters.searchQuery, 300);

  const handleSearchChange = (e) => {
    setFilter('searchQuery', e.target.value);
  };

  const clearSearch = () => {
    setFilter('searchQuery', '');
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
        {filters.searchQuery && (
          <button className="clear-btn" onClick={clearSearch}>
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
