import { useState, useMemo, useEffect } from 'react';
import Container from '../../components/layout/Container';
import { PostCard, CategoryFilter, TagCloud, SearchBar } from '../../components/blog';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import SEO from '../../components/common/SEO';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { POSTS_PER_PAGE } from '../../lib/constants';
import { getPublishedPosts } from '../../services/firebaseBlog';

/**
 * Blog Page Component
 *
 * Main blog listing page with filtering, search, and pagination.
 * Features:
 * - Grid layout of blog post cards
 * - Category filtering
 * - Search functionality
 * - Sidebar with categories and tag cloud
 * - Pagination
 *
 * @example
 * <Route path="/blog" element={<Blog />} />
 */

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch posts from Firebase on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPublishedPosts();
        setPosts(data);
        setError(null);
      } catch (err) {
        console.error('Error loading posts:', err);
        setError('Failed to load posts. Please try again later.');
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Filter and search posts
  const filteredPosts = useMemo(() => {
    let filtered = [...posts];

    // Filter by category (Firebase stores categories as array)
    if (selectedCategory) {
      filtered = filtered.filter(
        (post) => post.categories && post.categories.includes(selectedCategory)
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery, posts]);

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  // Reset to first page when filters change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background-secondary py-12">
      {/* SEO Meta Tags */}
      <SEO
        title="Blog"
        description="Insights on personal growth, leadership, faith, and living a purpose-driven life. Read articles on habits, productivity, self-improvement, and more."
        keywords="blog, personal growth, leadership, faith, purpose, self-improvement, productivity"
        url="/blog"
        type="website"
      />

      <Container size="xl">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Blog
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            Insights on personal growth, leadership, faith, and living a
            purpose-driven life.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader size="lg" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Content */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              {/* Search Bar */}
              <div className="mb-8">
                <SearchBar
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search blog posts..."
                />
              </div>

              {/* Results Count */}
              <div className="mb-6 text-text-secondary">
                {searchQuery && (
                  <p>
                    Found {filteredPosts.length} post
                    {filteredPosts.length !== 1 ? 's' : ''} for "{searchQuery}"
                  </p>
                )}
                {!searchQuery && !selectedCategory && (
                  <p>
                    Showing {filteredPosts.length} post
                    {filteredPosts.length !== 1 ? 's' : ''}
                  </p>
                )}
              </div>

              {/* Posts Grid */}
              {currentPosts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  {currentPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2">
                    {/* Previous Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      leftIcon={<ChevronLeft className="w-4 h-4" />}
                    >
                      Previous
                    </Button>

                    {/* Page Numbers */}
                    <div className="flex gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`w-10 h-10 rounded-lg font-medium transition-all ${
                              currentPage === page
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-white text-text-primary hover:bg-gray-100'
                            }`}
                            aria-current={currentPage === page ? 'page' : undefined}
                          >
                            {page}
                          </button>
                        )
                      )}
                    </div>

                    {/* Next Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      rightIcon={<ChevronRight className="w-4 h-4" />}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-text-secondary mb-4">
                  No posts found
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Blog;
