import PropTypes from 'prop-types';
import PostCard from './PostCard';
import { cn } from '../../services/utils/cn';

/**
 * RelatedPosts Component
 *
 * Displays a grid of related blog posts.
 * Used on single post pages to show similar content.
 *
 * @param {Object} props - Component props
 * @param {Array} props.posts - Array of related post objects
 * @param {string} props.title - Section title
 * @param {number} props.maxPosts - Maximum number of posts to display
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <RelatedPosts
 *   posts={relatedPostsData}
 *   title="You May Also Like"
 *   maxPosts={3}
 * />
 */
const RelatedPosts = ({
  posts = [],
  title = 'Related Posts',
  maxPosts = 3,
  className = '',
}) => {
  // Limit posts to maxPosts
  const displayPosts = posts.slice(0, maxPosts);

  if (displayPosts.length === 0) {
    return null;
  }

  return (
    <section className={cn('', className)}>
      {/* Section Title */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-2">{title}</h2>
        <div className="w-20 h-1 bg-accent rounded-full" />
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayPosts.map((post) => (
          <PostCard key={post.id || post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};

RelatedPosts.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      slug: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      excerpt: PropTypes.string.isRequired,
      featured_image: PropTypes.string,
      published_at: PropTypes.string.isRequired,
      reading_time: PropTypes.number,
      category: PropTypes.shape({
        name: PropTypes.string,
        slug: PropTypes.string,
        color: PropTypes.string,
      }),
    })
  ),
  title: PropTypes.string,
  maxPosts: PropTypes.number,
  className: PropTypes.string,
};

export default RelatedPosts;
