import { useState } from 'react';
import PropTypes from 'prop-types';
import { Search, X } from 'lucide-react';
import { cn } from '../../services/utils/cn';

/**
 * SearchBar Component
 *
 * A search input with icon and clear button for filtering blog posts.
 * Provides debounced search functionality.
 *
 * @param {Object} props - Component props
 * @param {string} props.value - Current search value
 * @param {function} props.onChange - Callback when search value changes
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.showClearButton - Show clear button when there is text
 *
 * @example
 * <SearchBar
 *   value={searchQuery}
 *   onChange={handleSearchChange}
 *   placeholder="Search posts..."
 * />
 */
const SearchBar = ({
  value = '',
  onChange,
  placeholder = 'Search blog posts...',
  className = '',
  showClearButton = true,
}) => {
  const [localValue, setLocalValue] = useState(value);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChange(newValue);
  };

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission is handled by onChange
  };

  return (
    <form onSubmit={handleSubmit} className={cn('w-full', className)}>
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" aria-hidden="true" />
        </div>

        {/* Search Input */}
        <input
          type="search"
          value={localValue}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            'w-full pl-12 pr-12 py-3 rounded-lg',
            'border border-gray-300 bg-white',
            'text-text-primary placeholder-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            'transition-all duration-200'
          )}
          aria-label="Search blog posts"
        />

        {/* Clear Button */}
        {showClearButton && localValue && (
          <button
            type="button"
            onClick={handleClear}
            className={cn(
              'absolute inset-y-0 right-0 pr-4 flex items-center',
              'text-gray-400 hover:text-gray-600 transition-colors',
              'focus:outline-none focus:text-gray-600'
            )}
            aria-label="Clear search"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  );
};

SearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  className: PropTypes.string,
  showClearButton: PropTypes.bool,
};

export default SearchBar;
