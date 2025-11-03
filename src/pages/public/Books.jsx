import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../../components/layout/Container';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import SEO from '../../components/common/SEO';
import { ExternalLink } from 'lucide-react';
import { getPublishedBooks, getFeaturedBooks } from '../../services/firebaseBooks';
import { toast } from 'react-toastify';

/**
 * Books Page Component
 *
 * Books showcase page displaying published works with purchase links.
 *
 * Features:
 * - Introduction section
 * - Featured book highlight
 * - Grid of book cards
 * - Book covers, descriptions, and purchase buttons
 * - Responsive layout
 * - Firebase integration
 *
 * @example
 * <Route path="/books" element={<Books />} />
 */

/**
 * BookCard Component
 */
const BookCard = ({ book, featured = false }) => {
  return (
    <Card
      hover
      padding="none"
      shadow={featured ? 'lg' : 'md'}
      className={featured ? 'border-2 border-accent' : ''}
    >
      <div className="flex flex-col h-full">
        {/* Book Cover */}
        <div className={`relative ${featured ? 'p-8 pb-0' : 'p-6 pb-0'}`}>
          {featured && (
            <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </div>
          )}
          {book.cover_image ? (
            <img
              src={book.cover_image}
              alt={book.title}
              className={`${
                featured ? 'w-full max-w-xs' : 'w-full'
              } mx-auto rounded-lg shadow-lg object-cover`}
              style={{ aspectRatio: '2/3' }}
            />
          ) : (
            <div
              className={`${
                featured ? 'w-full max-w-xs' : 'w-full'
              } mx-auto rounded-lg shadow-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-6xl font-bold`}
              style={{ aspectRatio: '2/3' }}
            >
              {book.title.charAt(0)}
            </div>
          )}
        </div>

        {/* Book Details */}
        <div className={`flex flex-col flex-grow ${featured ? 'p-8' : 'p-6'}`}>
          {/* Title */}
          <h3
            className={`${
              featured ? 'text-2xl' : 'text-xl'
            } font-bold text-text-primary mb-3`}
          >
            {book.title}
          </h3>

          {/* Description */}
          <p
            className={`text-text-secondary mb-6 flex-grow ${
              featured ? 'line-clamp-6' : 'line-clamp-4'
            }`}
          >
            {book.description}
          </p>

          {/* Purchase Link */}
          {book.purchase_link && (
            <a
              href={book.purchase_link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                variant={featured ? 'primary' : 'outline'}
                size="sm"
                fullWidth
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                Get This Book
              </Button>
            </a>
          )}
        </div>
      </div>
    </Card>
  );
};

const Books = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch books from Firebase
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const [allBooks, featured] = await Promise.all([
          getPublishedBooks(),
          getFeaturedBooks()
        ]);
        setBooks(allBooks);
        setFeaturedBooks(featured);
        setError(null);
      } catch (err) {
        console.error('Error loading books:', err);
        setError('Failed to load books');
        toast.error('Failed to load books');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background-secondary py-12">
        <Container size="xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-text-primary mb-4">Books</h1>
            <p className="text-xl text-red-600 mb-6">{error}</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  // Empty state
  if (books.length === 0) {
    return (
      <div className="min-h-screen bg-background-secondary py-12">
        <Container size="xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-text-primary mb-4">Books</h1>
            <p className="text-xl text-text-secondary">
              No books available at the moment. Check back soon!
            </p>
          </div>
        </Container>
      </div>
    );
  }

  const featuredBook = featuredBooks[0]; // Get first featured book

  return (
    <div className="min-h-screen bg-background-secondary py-12">
      {/* SEO Meta Tags */}
      <SEO
        title="Books"
        description="Practical wisdom and inspiration for living a purpose-driven life. Bestselling books on personal development, leadership, and faith."
        keywords="books, personal development, leadership, faith, bestseller, self-help, inspiration"
        url="/books"
        type="website"
      />

      <Container size="xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Books
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Practical wisdom and inspiration for living a purpose-driven life.
            Each book is designed to help you grow, lead better, and make a
            lasting impact.
          </p>
        </div>

        {/* Featured Book */}
        {featuredBook && (
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-text-primary mb-2">
                Featured Book
              </h2>
              <div className="w-20 h-1 bg-accent rounded-full mx-auto" />
            </div>
            <div className="max-w-2xl mx-auto">
              <BookCard book={featuredBook} featured />
            </div>
          </div>
        )}

        {/* All Books */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-text-primary mb-2">
              All Books
            </h2>
            <div className="w-20 h-1 bg-accent rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Get Notified About New Releases
          </h2>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Join my newsletter to be the first to know about new books,
            exclusive content, and special offers.
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              // Scroll to footer newsletter section
              window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
              });
            }}
          >
            Subscribe Now
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Books;
