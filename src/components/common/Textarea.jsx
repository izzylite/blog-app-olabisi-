import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { cn } from '../../services/utils/cn';

/**
 * Textarea Component
 *
 * A flexible textarea component with label, error state, helper text,
 * character count, and validation support. Forwards ref for form libraries.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Textarea label text
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.error - Error message to display
 * @param {string} props.helperText - Helper text below textarea
 * @param {boolean} props.required - Whether textarea is required
 * @param {boolean} props.disabled - Whether textarea is disabled
 * @param {number} props.rows - Number of visible text rows
 * @param {number} props.maxLength - Maximum character count
 * @param {boolean} props.showCount - Show character count
 * @param {boolean} props.resize - Allow manual resizing: true | false | 'vertical' | 'horizontal'
 * @param {string} props.className - Additional CSS classes for textarea
 * @param {string} props.containerClassName - Additional CSS classes for container
 * @param {string} props.id - Textarea ID (auto-generated if not provided)
 * @param {string} props.name - Textarea name attribute
 * @param {string} props.value - Textarea value (controlled)
 * @param {function} props.onChange - Change handler
 *
 * @example
 * <Textarea
 *   label="Description"
 *   placeholder="Enter description"
 *   required
 *   maxLength={500}
 *   showCount
 *   error={errors.description}
 * />
 *
 * @example
 * <Textarea
 *   label="Comments"
 *   rows={5}
 *   helperText="Share your thoughts"
 *   resize="vertical"
 * />
 */
const Textarea = forwardRef(
  (
    {
      label,
      placeholder,
      error,
      helperText,
      required = false,
      disabled = false,
      rows = 4,
      maxLength,
      showCount = false,
      resize = true,
      className = '',
      containerClassName = '',
      id,
      name,
      value,
      onChange,
      ...rest
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const textareaId = id || `textarea-${name || Math.random().toString(36).substr(2, 9)}`;

    // Resize classes
    const resizeClasses = {
      true: 'resize',
      false: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
    };

    // Textarea classes
    const textareaClasses = cn(
      'input',
      resizeClasses[resize],
      {
        'input-error': error,
        'bg-gray-100 cursor-not-allowed': disabled,
      },
      className
    );

    // Character count
    const currentLength = value?.length || 0;
    const showCharacterCount = showCount && maxLength;

    return (
      <div className={cn('w-full', containerClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-text-primary mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}

        {/* Textarea Field */}
        <textarea
          ref={ref}
          id={textareaId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          rows={rows}
          maxLength={maxLength}
          className={textareaClasses}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error
              ? `${textareaId}-error`
              : helperText || showCharacterCount
              ? `${textareaId}-helper`
              : undefined
          }
          {...rest}
        />

        {/* Character Count and Helper Text Row */}
        <div className="flex justify-between items-start mt-2">
          {/* Error Message or Helper Text */}
          <div className="flex-1">
            {error && (
              <p
                id={`${textareaId}-error`}
                className="text-sm text-red-600 flex items-center"
                role="alert"
              >
                <svg
                  className="w-4 h-4 mr-1 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                {error}
              </p>
            )}

            {!error && helperText && (
              <p id={`${textareaId}-helper`} className="text-sm text-text-secondary">
                {helperText}
              </p>
            )}
          </div>

          {/* Character Count */}
          {showCharacterCount && (
            <p
              className={cn('text-sm ml-4 flex-shrink-0', {
                'text-text-secondary': currentLength <= maxLength * 0.9,
                'text-orange-600': currentLength > maxLength * 0.9 && currentLength < maxLength,
                'text-red-600': currentLength >= maxLength,
              })}
              aria-live="polite"
            >
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

Textarea.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  rows: PropTypes.number,
  maxLength: PropTypes.number,
  showCount: PropTypes.bool,
  resize: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['vertical', 'horizontal']),
  ]),
  className: PropTypes.string,
  containerClassName: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
};

export default Textarea;
