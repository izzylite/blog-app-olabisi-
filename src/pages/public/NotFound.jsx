import { Link } from 'react-router-dom';
import Container from '../../components/layout/Container';
import Button from '../../components/common/Button';
import { Home, ArrowLeft, Search } from 'lucide-react';

/**
 * NotFound Page Component (404)
 *
 * Error page displayed when a route doesn't exist.
 *
 * Features:
 * - Large 404 heading
 * - Helpful error message
 * - Navigation buttons (Back, Home)
 * - Suggested links
 * - Clean, centered design
 *
 * @example
 * <Route path="*" element={<NotFound />} />
 */

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center py-12 px-4">
      <Container size="md" padding="none">
        <div className="text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl md:text-[12rem] font-bold text-primary opacity-20 leading-none">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Page Not Found
            </h2>
            <p className="text-lg text-text-secondary max-w-md mx-auto">
              Oops! The page you're looking for doesn't exist. It might have been
              moved or deleted.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<Home className="w-5 h-5" />}
              onClick={() => window.location.href = '/'}
            >
              Go to Homepage
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<ArrowLeft className="w-5 h-5" />}
              onClick={() => window.history.back()}
            >
              Go Back
            </Button>
          </div>

          {/* Helpful Links */}
          <div className="bg-white rounded-2xl shadow-md p-8 max-w-lg mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Search className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-text-primary">
                Looking for something?
              </h3>
            </div>
            <div className="space-y-3">
              <Link
                to="/blog"
                className="block px-4 py-3 bg-gray-50 rounded-lg text-text-primary hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium">Visit the Blog</span>
                <p className="text-sm text-text-secondary">
                  Explore articles on personal growth and leadership
                </p>
              </Link>
              <Link
                to="/podcast"
                className="block px-4 py-3 bg-gray-50 rounded-lg text-text-primary hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium">Listen to the Podcast</span>
                <p className="text-sm text-text-secondary">
                  Weekly episodes on purpose-driven living
                </p>
              </Link>
              <Link
                to="/books"
                className="block px-4 py-3 bg-gray-50 rounded-lg text-text-primary hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium">Check Out My Books</span>
                <p className="text-sm text-text-secondary">
                  Bestselling books on personal development
                </p>
              </Link>
              <Link
                to="/connect"
                className="block px-4 py-3 bg-gray-50 rounded-lg text-text-primary hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium">Get in Touch</span>
                <p className="text-sm text-text-secondary">
                  Let's connect and explore working together
                </p>
              </Link>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="mt-12">
            <p className="text-sm text-text-secondary">
              Need help?{' '}
              <Link to="/connect" className="text-primary hover:underline font-medium">
                Contact me
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NotFound;
