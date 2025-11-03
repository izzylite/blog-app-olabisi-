/**
 * Convert a string to a URL-friendly slug
 * @param {string} text - Text to convert
 * @returns {string} URL-friendly slug
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
}

/**
 * Generate a unique slug from a title (can add timestamp if needed)
 * @param {string} title - Title to convert
 * @param {boolean} includeTimestamp - Whether to include timestamp for uniqueness
 * @returns {string} Unique slug
 */
export function generateUniqueSlug(title, includeTimestamp = false) {
  const baseSlug = slugify(title);

  if (includeTimestamp) {
    const timestamp = Date.now().toString(36);
    return `${baseSlug}-${timestamp}`;
  }

  return baseSlug;
}
