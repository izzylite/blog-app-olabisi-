import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * CategoryFilter Component
 *
 * Displays filter buttons for blog categories.
 * Allows users to filter posts by category with visual active state.
 *
 * @param {Object} props - Component props
 * @param {Array} props.categories - Array of category objects
 * @param {string} props.activeCategory - Currently active category slug (null for 'all')
 * @param {function} props.onCategoryChange - Callback when category is selected
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <CategoryFilter
 *   categories={categoriesData}
 *   activeCategory={selectedCategory}
 *   onCategoryChange={handleCategoryChange}
 * />
 */
const CategoryFilter = ({
  categories = [],
  activeCategory = null,
  onCategoryChange,
  className = '',
}) => {
  const handleCategoryClick = (categorySlug) => {
    onCategoryChange(categorySlug);
  };

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {/* All Categories Button */}
      <button
        onClick={() => handleCategoryClick(null)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          activeCategory === null
            ? 'bg-primary text-white shadow-md'
            : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
        )}
        aria-pressed={activeCategory === null}
      >
        All Posts
      </button>

      {/* Category Buttons */}
      {categories.map((category) => (
        <button
          key={category.slug}
          onClick={() => handleCategoryClick(category.slug)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
            activeCategory === category.slug
              ? 'text-white shadow-md'
              : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
          )}
          style={
            activeCategory === category.slug
              ? { backgroundColor: category.color || '#570021' }
              : {}
          }
          aria-pressed={activeCategory === category.slug}
        >
          {category.name}
          {category.count !== undefined && (
            <span className="ml-1.5 opacity-75">({category.count})</span>
          )}
        </button>
      ))}
    </div>
  );
};

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
      count: PropTypes.number,
    })
  ),
  activeCategory: PropTypes.string,
  onCategoryChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CategoryFilter;
