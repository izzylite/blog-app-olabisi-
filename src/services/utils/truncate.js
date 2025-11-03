/**
 * Truncate text to a specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add when truncated (default: '...')
 * @returns {string} Truncated text
 */
export function truncate(text, maxLength = 100, suffix = '...') {
  if (!text || text.length <= maxLength) return text;

  return text.substring(0, maxLength).trim() + suffix;
}

/**
 * Truncate text to complete words only
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add when truncated (default: '...')
 * @returns {string} Truncated text
 */
export function truncateWords(text, maxLength = 100, suffix = '...') {
  if (!text || text.length <= maxLength) return text;

  const truncated = text.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');

  if (lastSpace > 0) {
    return truncated.substring(0, lastSpace).trim() + suffix;
  }

  return truncated.trim() + suffix;
}

/**
 * Truncate to a specific number of words
 * @param {string} text - Text to truncate
 * @param {number} wordCount - Number of words to keep
 * @param {string} suffix - Suffix to add when truncated (default: '...')
 * @returns {string} Truncated text
 */
export function truncateByWords(text, wordCount = 20, suffix = '...') {
  if (!text) return '';

  const words = text.split(/\s+/);

  if (words.length <= wordCount) return text;

  return words.slice(0, wordCount).join(' ') + suffix;
}
