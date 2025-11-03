import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Container from '../../components/layout/Container';
import { SocialShare, RelatedPosts, CommentsSection } from '../../components/blog';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import SEO from '../../components/common/SEO';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
} from 'lucide-react';
import { getPostBySlug, getPublishedPosts } from '../../services/firebaseBlog';

/**
 * BlogPost Page Component
 *
 * Single blog post page with full content, metadata, social sharing,
 * author bio, and related posts.
 *
 * Features:
 * - Full-width featured image
 * - Post metadata (date, reading time, category, tags)
 * - Rich text content with prose styling
 * - Social share buttons
 * - Author bio section
 * - Related posts grid
 * - Comments section
 *
 * @example
 * <Route path="/blog/:slug" element={<BlogPost />} />
 */

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch post and related posts
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);

        // Fetch the current post
        const currentPost = await getPostBySlug(slug);
        if (!currentPost) {
          setError('Post not found');
          setPost(null);
          return;
        }

        setPost(currentPost);

        // Fetch all posts to find related ones
        const allPosts = await getPublishedPosts();
        const related = allPosts
          .filter((p) => p.id !== currentPost.id)
          .slice(0, 3);
        setRelatedPosts(related);
        setError(null);
      } catch (err) {
        console.error('Error loading post:', err);
        setError('Failed to load post. Please try again later.');
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  // Generate post URL for sharing
  const postUrl = post ? `${window.location.origin}/blog/${post.slug}` : '';

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* SEO Meta Tags */}
      {post && (
        <SEO
          title={post.seo_title || post.title}
          description={post.seo_description || post.excerpt}
          keywords={post.seo_keywords}
          image={post.featured_image}
          url={`/blog/${post.slug}`}
          type="article"
          author="Your Name" // TODO: Get from site settings or post author
          publishedTime={post.published_at?.toISOString?.() || new Date(post.published_at).toISOString()}
          modifiedTime={post.updated_at?.toISOString?.() || post.published_at?.toISOString?.() || new Date(post.published_at).toISOString()}
          tags={post.tags || []}
        />
      )}

      {/* Back to Blog */}
      <div className="bg-white border-b border-gray-200">
        <Container size="xl" padding="md">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors py-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Back to Blog</span>
          </Link>
        </Container>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-24">
          <Loader size="lg" />
        </div>
      )}

      {/* Error State */}
      {error && (
        <Container size="md" padding="md" className="py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-800 mb-4">{error}</p>
            <Link to="/blog">
              <Button variant="outline">Back to Blog</Button>
            </Link>
          </div>
        </Container>
      )}

      {/* Post Content */}
      {!loading && !error && post && (
        <>
          {/* Featured Image */}
          <div className="w-full bg-gray-900">
            <div className="max-w-5xl mx-auto">
              <div className="aspect-[21/9] relative">
                {post.featured_image ? (
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-white/30 text-6xl font-bold">
                      {post.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

      {/* Post Content */}
      <Container size="md" padding="md" className="py-12">
        <article>
          {/* Category Badge */}
          {post.categories && post.categories.length > 0 && (
            <div className="mb-6">
              <span className="inline-block px-4 py-1.5 text-sm font-semibold text-white rounded-full bg-primary">
                {post.categories[0]}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-6 text-text-secondary mb-8 pb-8 border-b border-gray-200">
            {post.author && (
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="font-medium">{post.author.name || 'Author'}</span>
              </div>
            )}
            {post.published_at && (
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <time dateTime={post.published_at}>
                  {new Date(post.published_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              </div>
            )}
            {post.reading_time && (
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.reading_time} min read</span>
              </div>
            )}
          </div>

          {/* Post Content with Prose Styling */}
          <div
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8 pb-8 border-b border-gray-200">
              <span className="text-sm font-medium text-text-secondary">Tags:</span>
              {post.tags.map((tag) => (
                <Link
                  key={tag.slug}
                  to={`/tag/${tag.slug}`}
                  className="px-3 py-1 text-sm bg-gray-100 text-text-secondary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          )}

          {/* Social Share */}
          <div className="mb-12 pb-12 border-b border-gray-200">
            <h3 className="text-lg font-bold text-text-primary mb-4">
              Share this post
            </h3>
            <SocialShare
              url={postUrl}
              title={post.title}
              description={post.excerpt}
              layout="horizontal"
            />
          </div>

          {/* Author Bio */}
          {post.author && (
            <div className="bg-white rounded-lg shadow-md p-8 mb-12">
              <div className="flex flex-col sm:flex-row gap-6">
                {post.author.image && (
                  <div className="flex-shrink-0">
                    <img
                      src={post.author.image}
                      alt={post.author.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">
                    About {post.author.name}
                  </h3>
                  {post.author.bio && (
                    <p className="text-text-secondary mb-4">{post.author.bio}</p>
                  )}
                  <Link to="/connect">
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Comments Section */}
          <CommentsSection postId={post.id} />
        </article>
      </Container>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="bg-background py-12">
          <Container size="xl" padding="md">
            <RelatedPosts posts={relatedPosts} title="You May Also Like" />
          </Container>
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default BlogPost;
