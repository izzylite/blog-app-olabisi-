import { useState } from 'react';
import { AlertCircle, Trash2, X } from 'lucide-react';

/**
 * ConfirmDialog Component
 * A custom confirmation dialog that replaces native browser confirm()
 * 
 * @param {boolean} isOpen - Whether the dialog is open
 * @param {function} onConfirm - Callback when user confirms
 * @param {function} onCancel - Callback when user cancels
 * @param {string} title - Dialog title
 * @param {string} message - Dialog message
 * @param {string} confirmText - Confirm button text (default: "Delete")
 * @param {string} cancelText - Cancel button text (default: "Cancel")
 * @param {string} variant - Dialog variant: 'danger' | 'warning' | 'info' (default: 'danger')
 * @param {boolean} isLoading - Show loading state on confirm button
 * @param {string} icon - Icon type: 'trash' | 'alert' | 'question' (default: 'alert')
 * 
 * @example
 * const [isOpen, setIsOpen] = useState(false);
 * 
 * <ConfirmDialog
 *   isOpen={isOpen}
 *   title="Delete Post"
 *   message="Are you sure you want to delete this post? This action cannot be undone."
 *   confirmText="Delete"
 *   variant="danger"
 *   onConfirm={() => {
 *     handleDelete();
 *     setIsOpen(false);
 *   }}
 *   onCancel={() => setIsOpen(false)}
 * />
 */
export default function ConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Delete',
  cancelText = 'Cancel',
  variant = 'danger',
  isLoading = false,
  icon = 'alert',
}) {
  if (!isOpen) return null;

  // Determine colors based on variant
  const variantStyles = {
    danger: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: 'text-red-600',
      button: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: 'text-yellow-600',
      button: 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: 'text-blue-600',
      button: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
    },
  };

  const styles = variantStyles[variant] || variantStyles.danger;

  // Determine icon
  const getIcon = () => {
    switch (icon) {
      case 'trash':
        return <Trash2 size={24} className={styles.icon} />;
      case 'alert':
        return <AlertCircle size={24} className={styles.icon} />;
      default:
        return <AlertCircle size={24} className={styles.icon} />;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-40 transition-opacity"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="fixed top-0 left-0 right-0 bottom-0 z-50 flex items-center justify-center p-4">
        <div
          className={`bg-white rounded-lg shadow-xl max-w-md w-full border ${styles.border} ${styles.bg} transform transition-all`}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
          aria-describedby="dialog-description"
        >
          {/* Close Button */}
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>

          {/* Content */}
          <div className="p-6">
            {/* Icon */}
            <div className="flex justify-center mb-4">
              {getIcon()}
            </div>

            {/* Title */}
            <h2
              id="dialog-title"
              className="text-lg font-semibold text-gray-900 text-center mb-2"
            >
              {title}
            </h2>

            {/* Message */}
            <p
              id="dialog-description"
              className="text-gray-600 text-center text-sm mb-6"
            >
              {message}
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                disabled={isLoading}
                className={`flex-1 px-4 py-2.5 ${styles.button} text-white rounded-lg transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
              >
                {isLoading && (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                {confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

