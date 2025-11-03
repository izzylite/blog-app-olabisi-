import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Hash } from 'lucide-react';
import { cn } from '../../services/utils/cn';

/**
 * TagCloud Component
 *
 * Displays a cloud of tags with varying sizes based on post count.
 * Tags are clickable links to filter posts by that tag.
 *
 * @param {Object} props - Component props
 * @param {Array} props.tags - Array of tag objects
 * @param {number} props.maxTags - Maximum number of tags to display
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <TagCloud tags={tagsData} maxTags={20} />
 */
const TagCloud = ({ tags = [], maxTags = 20, className = '' }) => {
  if (tags.length === 0) {
    return (
      <div className={cn('text-center py-8', className)}>
        <Hash className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-text-secondary text-sm">No tags available</p>
      </div>
    );
  }

  // Sort tags by count and limit
  const sortedTags = [...tags]
    .sort((a, b) => (b.count || 0) - (a.count || 0))
    .slice(0, maxTags);

  // Calculate font sizes based on count
  const maxCount = Math.max(...sortedTags.map((tag) => tag.count || 1));
  const minCount = Math.min(...sortedTags.map((tag) => tag.count || 1));

  const getFontSize = (count) => {
    if (maxCount === minCount) return 'text-base';

    const ratio = (count - minCount) / (maxCount - minCount);

    if (ratio > 0.7) return 'text-lg font-semibold';
    if (ratio > 0.4) return 'text-base font-medium';
    return 'text-sm';
  };

  const getOpacity = (count) => {
    if (maxCount === minCount) return 'opacity-100';

    const ratio = (count - minCount) / (maxCount - minCount);

    if (ratio > 0.7) return 'opacity-100';
    if (ratio > 0.4) return 'opacity-80';
    return 'opacity-60';
  };

  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {sortedTags.map((tag) => (
        <Link
          key={tag.slug}
          to={`/tag/${tag.slug}`}
          className={cn(
            'inline-flex items-center gap-1.5 transition-all duration-200',
            'text-text-secondary hover:text-primary',
            getFontSize(tag.count || 1),
            getOpacity(tag.count || 1)
          )}
          title={`${tag.count || 0} post${tag.count !== 1 ? 's' : ''}`}
        >
          <Hash className="w-3 h-3" />
          <span>{tag.name}</span>
          {tag.count !== undefined && (
            <span className="text-xs opacity-60">({tag.count})</span>
          )}
        </Link>
      ))}
    </div>
  );
};

TagCloud.propTypes = {
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      count: PropTypes.number,
    })
  ),
  maxTags: PropTypes.number,
  className: PropTypes.string,
};

export default TagCloud;
