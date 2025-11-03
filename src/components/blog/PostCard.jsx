import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { cn } from '../../services/utils/cn';

/**
 * PostCard Component
 *
 * Displays a blog post preview card with image, category, title, excerpt, and metadata.
 * Used in blog listing pages and related posts sections.
 *
 * @param {Object} props - Component props
 * @param {Object} props.post - Post data object
 * @param {string} props.post.id - Post ID
 * @param {string} props.post.slug - Post URL slug
 * @param {string} props.post.title - Post title
 * @param {string} props.post.excerpt - Post excerpt/description
 * @param {string} props.post.featured_image - Featured image URL
 * @param {string} props.post.published_at - Published date
 * @param {number} props.post.reading_time - Reading time in minutes
 * @param {Object} props.post.category - Category object {name, slug, color}
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <PostCard post={postData} />
 */
const PostCard = ({ post, className = '' }) => {
  const {
    slug,
    title,
    excerpt,
    featured_image,
    published_at,
    reading_time,
    category,
    categories,
  } = post;

  // Handle Firebase Timestamp
  const getDate = () => {
    if (!published_at) return new Date();
    if (published_at.toDate) return published_at.toDate();
    return new Date(published_at);
  };

  // Get category name (handle both object and array formats)
  const getCategoryName = () => {
    if (category?.name) return category.name;
    if (categories && categories.length > 0) return categories[0];
    return null;
  };

  return (
    <Card
      hover
      padding="none"
      shadow="md"
      className={cn('flex flex-col h-full overflow-hidden', className)}
    >
      {/* Featured Image */}
      <Link to={`/blog/${slug}`} className="block relative overflow-hidden group">
        <div className="aspect-[16/9] bg-gray-200">
          {featured_image ? (
            <img
              src={featured_image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary to-accent">
              <span className="text-white text-2xl font-bold opacity-50">
                {title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Category Badge */}
        {getCategoryName() && (
          <div className="absolute top-4 left-4">
            <span
              className="inline-block px-3 py-1 text-xs font-semibold text-white rounded-full"
              style={{ backgroundColor: category?.color || '#570021' }}
            >
              {getCategoryName()}
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        {/* Title */}
        <Link
          to={`/blog/${slug}`}
          className="block group"
        >
          <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-text-secondary mb-4 line-clamp-3 flex-grow">
          {excerpt}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between text-sm text-text-secondary mb-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-4">
            {/* Date */}
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <time dateTime={published_at?.toString?.() || published_at}>
                {getDate().toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
            </div>

            {/* Reading Time */}
            {reading_time && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{reading_time} min read</span>
              </div>
            )}
          </div>
        </div>

        {/* Read More Button */}
        <Link to={`/blog/${slug}`} className="mt-auto">
          <Button variant="outline" size="sm" fullWidth>
            Read More
          </Button>
        </Link>
      </div>
    </Card>
  );
};

PostCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string,
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    excerpt: PropTypes.string.isRequired,
    featured_image: PropTypes.string,
    published_at: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date), PropTypes.object]),
    reading_time: PropTypes.number,
    category: PropTypes.shape({
      name: PropTypes.string,
      slug: PropTypes.string,
      color: PropTypes.string,
    }),
  }).isRequired,
  className: PropTypes.string,
};

export default PostCard;
