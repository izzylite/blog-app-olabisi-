import { useState } from 'react';
import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Avatar Component
 *
 * Displays a user avatar with image fallback to initials.
 * Supports multiple sizes, shapes, and status indicators.
 *
 * @param {Object} props - Component props
 * @param {string} props.src - Image source URL
 * @param {string} props.alt - Alt text for image (and used to generate initials)
 * @param {string} props.name - User's name (used to generate initials if src fails)
 * @param {string} props.size - Avatar size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 * @param {string} props.shape - Avatar shape: 'circle' | 'square'
 * @param {string} props.status - Status indicator: 'online' | 'offline' | 'away' | 'busy' | null
 * @param {string} props.className - Additional CSS classes
 * @param {function} props.onClick - Click handler
 *
 * @example
 * <Avatar
 *   src="/avatar.jpg"
 *   alt="John Doe"
 *   size="md"
 *   status="online"
 * />
 *
 * @example
 * <Avatar
 *   name="Jane Smith"
 *   size="lg"
 *   shape="square"
 * />
 */
const Avatar = ({
  src,
  alt = '',
  name = '',
  size = 'md',
  shape = 'circle',
  status = null,
  className = '',
  onClick,
  ...rest
}) => {
  const [imageError, setImageError] = useState(false);

  // Generate initials from name or alt text
  const getInitials = () => {
    const text = name || alt;
    if (!text) return '?';

    const words = text.trim().split(' ');
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return text.substring(0, 2).toUpperCase();
  };

  // Size classes
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-3xl',
  };

  // Shape classes
  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
  };

  // Status indicator size classes
  const statusSizeClasses = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
  };

  // Status color classes
  const statusColorClasses = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  // Base avatar classes
  const baseClasses = cn(
    'relative inline-flex items-center justify-center overflow-hidden bg-gray-200 font-medium text-gray-700',
    sizeClasses[size],
    shapeClasses[shape],
    {
      'cursor-pointer hover:opacity-80 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2':
        onClick,
    },
    className
  );

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="relative inline-flex">
      <div
        className={baseClasses}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        {...rest}
      >
        {/* Avatar Image */}
        {src && !imageError ? (
          <img
            src={src}
            alt={alt || name}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          /* Avatar Initials Fallback */
          <span className="select-none">{getInitials()}</span>
        )}
      </div>

      {/* Status Indicator */}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
            statusSizeClasses[size],
            statusColorClasses[status]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
};

Avatar.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', '2xl']),
  shape: PropTypes.oneOf(['circle', 'square']),
  status: PropTypes.oneOf(['online', 'offline', 'away', 'busy']),
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default Avatar;
