import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Badge Component
 *
 * A small badge component for displaying categories, tags, status indicators,
 * and other compact labels. Supports multiple color variants and sizes.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Badge content (usually text)
 * @param {string} props.variant - Color variant: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'gray' | 'outline'
 * @param {string} props.size - Badge size: 'sm' | 'md' | 'lg'
 * @param {boolean} props.rounded - Use fully rounded corners (pill shape)
 * @param {React.ReactNode} props.icon - Optional icon to display
 * @param {boolean} props.removable - Show remove/close button
 * @param {function} props.onRemove - Callback when remove button is clicked
 * @param {string} props.className - Additional CSS classes
 * @param {function} props.onClick - Click handler (makes badge clickable)
 *
 * @example
 * <Badge variant="primary">Category</Badge>
 *
 * @example
 * <Badge variant="accent" size="sm" icon={<Icon />}>
 *   Featured
 * </Badge>
 *
 * @example
 * <Badge variant="gray" removable onRemove={handleRemove}>
 *   Tag Name
 * </Badge>
 */
const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = true,
  icon,
  removable = false,
  onRemove,
  className = '',
  onClick,
  ...rest
}) => {
  // Base badge classes
  const baseClasses = 'badge inline-flex items-center font-medium transition-colors duration-200';

  // Variant classes
  const variantClasses = {
    primary: 'badge-primary',
    accent: 'badge-accent',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
    outline: 'bg-transparent border border-gray-300 text-gray-700',
  };

  // Size classes
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  // Icon size classes
  const iconSizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  // Rounded classes
  const roundedClasses = rounded ? 'rounded-full' : 'rounded';

  // Interactive classes
  const interactiveClasses = onClick
    ? 'cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1'
    : '';

  // Remove button handler
  const handleRemoveClick = (e) => {
    e.stopPropagation();
    if (onRemove) {
      onRemove(e);
    }
  };

  // Keyboard accessibility for remove button
  const handleRemoveKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      handleRemoveClick(e);
    }
  };

  return (
    <span
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        roundedClasses,
        interactiveClasses,
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...rest}
    >
      {/* Icon */}
      {icon && (
        <span className={cn('mr-1', iconSizeClasses[size])} aria-hidden="true">
          {icon}
        </span>
      )}

      {/* Content */}
      <span>{children}</span>

      {/* Remove Button */}
      {removable && (
        <button
          type="button"
          onClick={handleRemoveClick}
          onKeyDown={handleRemoveKeyDown}
          className={cn(
            'ml-1 inline-flex items-center focus:outline-none hover:opacity-70',
            iconSizeClasses[size]
          )}
          aria-label="Remove"
        >
          <svg
            className="w-full h-full"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    'primary',
    'accent',
    'success',
    'warning',
    'error',
    'gray',
    'outline',
  ]),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  rounded: PropTypes.bool,
  icon: PropTypes.node,
  removable: PropTypes.bool,
  onRemove: PropTypes.func,
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default Badge;
