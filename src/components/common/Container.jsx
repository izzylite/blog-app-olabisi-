import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Container Component
 *
 * A responsive container component for managing page width and consistent spacing.
 * Provides various max-width options and padding configurations.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Container content
 * @param {string} props.size - Max width size: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
 * @param {string} props.padding - Horizontal padding: 'none' | 'sm' | 'md' | 'lg'
 * @param {boolean} props.center - Center content horizontally
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.as - HTML element to render as
 *
 * @example
 * <Container size="lg" padding="md">
 *   <h1>Page Content</h1>
 * </Container>
 *
 * @example
 * <Container size="full" padding="none" className="bg-gray-100">
 *   <div>Full width content</div>
 * </Container>
 *
 * @example
 * <Container size="xl" as="section">
 *   <article>Blog post content</article>
 * </Container>
 */
const Container = ({
  children,
  size = 'xl',
  padding = 'md',
  center = true,
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  // Max width classes based on Tailwind breakpoints
  const sizeClasses = {
    sm: 'max-w-2xl',    // 640px - Good for single column content
    md: 'max-w-3xl',    // 768px - Good for blog posts
    lg: 'max-w-5xl',    // 1024px - Good for most layouts
    xl: 'max-w-7xl',    // 1280px - Default container (design system)
    '2xl': 'max-w-[1536px]', // 1536px - Extra wide
    full: 'max-w-full', // No max width
  };

  // Horizontal padding classes (responsive)
  const paddingClasses = {
    none: 'px-0',
    sm: 'px-4',
    md: 'px-4 sm:px-6 lg:px-8',
    lg: 'px-6 sm:px-8 lg:px-12',
  };

  // Center classes
  const centerClasses = center ? 'mx-auto' : '';

  return (
    <Component
      className={cn(
        'w-full',
        sizeClasses[size],
        paddingClasses[padding],
        centerClasses,
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
};

Container.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', '2xl', 'full']),
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  center: PropTypes.bool,
  className: PropTypes.string,
  as: PropTypes.elementType,
};

export default Container;
