import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Pagination Component
 *
 * A flexible pagination component for navigating through lists of content.
 * Supports various display styles and responsive behavior.
 *
 * @param {Object} props - Component props
 * @param {number} props.currentPage - Current active page (1-indexed)
 * @param {number} props.totalPages - Total number of pages
 * @param {function} props.onPageChange - Callback when page changes (receives page number)
 * @param {number} props.maxVisible - Maximum number of page buttons to show (default: 7)
 * @param {boolean} props.showPrevNext - Show previous/next buttons
 * @param {boolean} props.showFirstLast - Show first/last buttons
 * @param {string} props.size - Pagination size: 'sm' | 'md' | 'lg'
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <Pagination
 *   currentPage={3}
 *   totalPages={10}
 *   onPageChange={handlePageChange}
 *   showPrevNext
 *   showFirstLast
 * />
 *
 * @example
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={totalPages}
 *   onPageChange={setCurrentPage}
 *   maxVisible={5}
 *   size="sm"
 * />
 */
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisible = 7,
  showPrevNext = true,
  showFirstLast = true,
  size = 'md',
  className = '',
  ...rest
}) => {
  // Don't render if only one page
  if (totalPages <= 1) return null;

  // Size classes
  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-2.5 text-lg',
  };

  // Calculate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const halfVisible = Math.floor(maxVisible / 2);

    let startPage = Math.max(1, currentPage - halfVisible);
    let endPage = Math.min(totalPages, currentPage + halfVisible);

    // Adjust if we're near the start or end
    if (currentPage <= halfVisible) {
      endPage = Math.min(totalPages, maxVisible);
    } else if (currentPage + halfVisible >= totalPages) {
      startPage = Math.max(1, totalPages - maxVisible + 1);
    }

    // Add first page and ellipsis
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push('ellipsis-start');
      }
    }

    // Add page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Add ellipsis and last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push('ellipsis-end');
      }
      pages.push(totalPages);
    }

    return pages;
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  // Base button classes
  const baseButtonClasses = cn(
    'inline-flex items-center justify-center min-w-[2.5rem] border border-gray-300 font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1',
    sizeClasses[size]
  );

  // Active page classes
  const activeClasses = 'bg-primary text-white border-primary hover:bg-primary-light';

  // Inactive page classes
  const inactiveClasses = 'bg-white text-gray-700 hover:bg-gray-50';

  // Disabled classes
  const disabledClasses = 'opacity-50 cursor-not-allowed hover:bg-white';

  // Arrow icon
  const ChevronLeft = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  const ChevronsLeft = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
    </svg>
  );

  const ChevronsRight = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
    </svg>
  );

  const pageNumbers = getPageNumbers();

  return (
    <nav
      className={cn('flex items-center justify-center gap-1', className)}
      aria-label="Pagination"
      {...rest}
    >
      {/* First Page Button */}
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
          className={cn(
            baseButtonClasses,
            inactiveClasses,
            currentPage === 1 && disabledClasses
          )}
          aria-label="Go to first page"
        >
          <ChevronsLeft />
        </button>
      )}

      {/* Previous Button */}
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            baseButtonClasses,
            inactiveClasses,
            currentPage === 1 && disabledClasses
          )}
          aria-label="Go to previous page"
        >
          <ChevronLeft />
        </button>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => {
        if (typeof page === 'string') {
          // Ellipsis
          return (
            <span
              key={page}
              className={cn('px-2', sizeClasses[size])}
              aria-hidden="true"
            >
              ...
            </span>
          );
        }

        // Page button
        return (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={cn(
              baseButtonClasses,
              page === currentPage ? activeClasses : inactiveClasses
            )}
            aria-label={`Go to page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button */}
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={cn(
            baseButtonClasses,
            inactiveClasses,
            currentPage === totalPages && disabledClasses
          )}
          aria-label="Go to next page"
        >
          <ChevronRight />
        </button>
      )}

      {/* Last Page Button */}
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
          className={cn(
            baseButtonClasses,
            inactiveClasses,
            currentPage === totalPages && disabledClasses
          )}
          aria-label="Go to last page"
        >
          <ChevronsRight />
        </button>
      )}
    </nav>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  maxVisible: PropTypes.number,
  showPrevNext: PropTypes.bool,
  showFirstLast: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

export default Pagination;
