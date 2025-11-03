import { READING_SPEED_WPM } from '@lib/constants';

/**
 * Calculate reading time for text content
 * @param {string|object} content - Text content or TipTap JSON
 * @returns {number} Reading time in minutes
 */
export function calculateReadingTime(content) {
  let text = '';

  if (typeof content === 'string') {
    text = content;
  } else if (typeof content === 'object' && content !== null) {
    // If it's TipTap JSON format
    text = extractTextFromTipTapJSON(content);
  }

  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / READING_SPEED_WPM);

  return readingTime || 1; // Minimum 1 minute
}

/**
 * Extract plain text from TipTap JSON format
 * @param {object} json - TipTap JSON object
 * @returns {string} Plain text
 */
function extractTextFromTipTapJSON(json) {
  if (!json || !json.content) return '';

  let text = '';

  function traverse(node) {
    if (node.type === 'text') {
      text += node.text + ' ';
    }

    if (node.content && Array.isArray(node.content)) {
      node.content.forEach(traverse);
    }
  }

  if (Array.isArray(json.content)) {
    json.content.forEach(traverse);
  }

  return text;
}

/**
 * Format reading time for display
 * @param {number} minutes - Reading time in minutes
 * @returns {string} Formatted reading time (e.g., "5 min read")
 */
export function formatReadingTime(minutes) {
  if (minutes < 1) return '1 min read';
  return `${minutes} min read`;
}
