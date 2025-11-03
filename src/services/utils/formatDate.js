import { format, formatDistanceToNow } from 'date-fns';

/**
 * Format a date to a readable string
 * @param {Date|string} date - The date to format
 * @param {string} formatStr - The format string (default: 'MMMM dd, yyyy')
 * @returns {string} Formatted date string
 */
export function formatDate(date, formatStr = 'MMMM dd, yyyy') {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, formatStr);
}

/**
 * Format a date to relative time (e.g., "2 days ago")
 * @param {Date|string} date - The date to format
 * @returns {string} Relative time string
 */
export function formatRelativeTime(date) {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
}

/**
 * Format date for blog posts (shows relative for recent, full date for older)
 * @param {Date|string} date - The date to format
 * @param {number} daysThreshold - Days before switching to full date (default: 7)
 * @returns {string} Formatted date string
 */
export function formatBlogDate(date, daysThreshold = 7) {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const daysDiff = Math.floor((Date.now() - dateObj.getTime()) / (1000 * 60 * 60 * 24));

  if (daysDiff < daysThreshold) {
    return formatRelativeTime(dateObj);
  }

  return formatDate(dateObj, 'MMM dd, yyyy');
}
