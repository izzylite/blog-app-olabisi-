import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Container from '../layout/Container';
import Loader from '../common/Loader';
import { DATE_FORMATS } from '../../lib/constants';
import { getFeaturedPosts } from '../../services/firebaseBlog';

/**
 * FeaturedPosts Component
 *
 * Displays the latest featured blog posts in a grid layout.
 * Each post card shows an image, category, title, excerpt, date, and read more link.
 *
 * @component
 * @example
 * <FeaturedPosts />
 */

const FeaturedPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch featured posts on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getFeaturedPosts(3);
        setPosts(data);
        setError(null);
      } catch (err) {
        console.error('Error loading featured posts:', err);
        setError('Failed to load posts');
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);
  return (
    <section className="section-padding bg-white">
      <Container size="xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Latest from the Blog
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Insights, stories, and reflections on living a purpose-driven life
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <Loader size="lg" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center mb-10">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Posts Grid */}
        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {posts.map((post) => (
            <Card
              key={post.id}
              hover
              padding="none"
              shadow="md"
              className="overflow-hidden flex flex-col h-full"
            >
              {/* Featured Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                {post.featured_image ? (
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-primary/30 text-6xl font-bold">
                    {post.title.charAt(0)}
                  </div>
                )}

                {/* Category Badge */}
                {post.categories && post.categories.length > 0 && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="primary" className="shadow-md">
                      {post.categories[0]}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Post Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Date */}
                <div className="flex items-center text-sm text-text-secondary mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {format(
                    post.published_at?.toDate?.() || new Date(post.published_at),
                    DATE_FORMATS.SHORT
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text-primary mb-3 hover:text-primary transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                {/* Excerpt */}
                <p className="text-text-secondary leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors group"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Card>
          ))}
          </div>
        )}

        {/* View All Posts Button */}
        {!loading && (
          <div className="text-center">
            <Link to="/blog">
              <Button
                variant="outline"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                View All Posts
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
};

export default FeaturedPosts;
