import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Card Component
 *
 * A versatile card container component with customizable styles.
 * Supports hover effects, custom padding, and shadow variations.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {boolean} props.hover - Enable hover effect (lift and shadow)
 * @param {string} props.padding - Padding size: 'none' | 'sm' | 'md' | 'lg' | 'xl'
 * @param {string} props.shadow - Shadow size: 'none' | 'sm' | 'md' | 'lg' | 'xl'
 * @param {string} props.className - Additional CSS classes
 * @param {function} props.onClick - Click handler (makes card clickable)
 * @param {string} props.as - HTML element to render as
 *
 * @example
 * <Card hover padding="lg" shadow="md">
 *   <h3>Card Title</h3>
 *   <p>Card content goes here</p>
 * </Card>
 *
 * @example
 * <Card padding="md" onClick={handleClick} className="cursor-pointer">
 *   Clickable Card
 * </Card>
 */
const Card = ({
  children,
  hover = false,
  padding = 'md',
  shadow = 'md',
  className = '',
  onClick,
  as: Component = 'div',
  ...rest
}) => {
  // Base card classes
  const baseClasses = 'card';

  // Hover effect classes
  const hoverClasses = hover ? 'card-hover' : '';

  // Padding classes
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  // Shadow classes
  const shadowClasses = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    soft: 'shadow-soft',
  };

  // Interactive classes
  const interactiveClasses = onClick
    ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
    : '';

  // Keyboard accessibility
  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <Component
      className={cn(
        baseClasses,
        hoverClasses,
        paddingClasses[padding],
        shadowClasses[shadow],
        interactiveClasses,
        className
      )}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      {...rest}
    >
      {children}
    </Component>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  hover: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl']),
  shadow: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl', 'soft']),
  className: PropTypes.string,
  onClick: PropTypes.func,
  as: PropTypes.elementType,
};

export default Card;
