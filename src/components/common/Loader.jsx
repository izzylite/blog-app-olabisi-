import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Loader Component
 *
 * A versatile loading spinner component with multiple variants and sizes.
 * Supports different loading styles and optional loading text.
 *
 * @param {Object} props - Component props
 * @param {string} props.variant - Loader style: 'spinner' | 'dots' | 'pulse' | 'bars'
 * @param {string} props.size - Loader size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 * @param {string} props.color - Loader color: 'primary' | 'accent' | 'white' | 'gray'
 * @param {string} props.text - Optional loading text to display
 * @param {boolean} props.fullScreen - Center loader in full screen overlay
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <Loader variant="spinner" size="md" color="primary" />
 *
 * @example
 * <Loader variant="dots" size="lg" text="Loading..." />
 *
 * @example
 * <Loader variant="spinner" fullScreen text="Please wait..." />
 */
const Loader = ({
  variant = 'spinner',
  size = 'md',
  color = 'primary',
  text = '',
  fullScreen = false,
  className = '',
  ...rest
}) => {
  // Size classes
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  // Color classes
  const colorClasses = {
    primary: 'text-primary',
    accent: 'text-accent',
    white: 'text-white',
    gray: 'text-gray-500',
  };

  // Spinner variant
  const SpinnerLoader = () => (
    <svg
      className={cn('animate-spin', sizeClasses[size], colorClasses[color])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  // Dots variant
  const DotsLoader = () => {
    const dotSizeClasses = {
      xs: 'w-1.5 h-1.5',
      sm: 'w-2 h-2',
      md: 'w-3 h-3',
      lg: 'w-4 h-4',
      xl: 'w-5 h-5',
    };

    return (
      <div className="flex space-x-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'rounded-full animate-pulse',
              dotSizeClasses[size],
              colorClasses[color].replace('text-', 'bg-')
            )}
            style={{
              animationDelay: `${i * 0.15}s`,
              animationDuration: '0.6s',
            }}
          />
        ))}
      </div>
    );
  };

  // Pulse variant
  const PulseLoader = () => (
    <div
      className={cn(
        'rounded-full animate-pulse',
        sizeClasses[size],
        colorClasses[color].replace('text-', 'bg-')
      )}
      aria-hidden="true"
    />
  );

  // Bars variant
  const BarsLoader = () => {
    const barSizeClasses = {
      xs: 'w-1 h-6',
      sm: 'w-1.5 h-8',
      md: 'w-2 h-10',
      lg: 'w-2.5 h-12',
      xl: 'w-3 h-16',
    };

    return (
      <div className="flex items-end space-x-1" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              'rounded-sm animate-pulse',
              barSizeClasses[size],
              colorClasses[color].replace('text-', 'bg-')
            )}
            style={{
              animationDelay: `${i * 0.1}s`,
              animationDuration: '0.8s',
            }}
          />
        ))}
      </div>
    );
  };

  // Loader variants map
  const loaderVariants = {
    spinner: <SpinnerLoader />,
    dots: <DotsLoader />,
    pulse: <PulseLoader />,
    bars: <BarsLoader />,
  };

  // Loader content
  const loaderContent = (
    <div
      className={cn('flex flex-col items-center justify-center gap-3', className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
      {...rest}
    >
      {loaderVariants[variant]}
      {text && (
        <p className={cn('text-sm font-medium', colorClasses[color])}>
          {text}
        </p>
      )}
      <span className="sr-only">{text || 'Loading...'}</span>
    </div>
  );

  // Full screen overlay
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

Loader.propTypes = {
  variant: PropTypes.oneOf(['spinner', 'dots', 'pulse', 'bars']),
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  color: PropTypes.oneOf(['primary', 'accent', 'white', 'gray']),
  text: PropTypes.string,
  fullScreen: PropTypes.bool,
  className: PropTypes.string,
};

export default Loader;
