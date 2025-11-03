import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Mail, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Container from '../../components/layout/Container';
import { getSubscriberByEmail, deleteSubscriber } from '../../services/firebaseNewsletter';

/**
 * Unsubscribe Page
 * 
 * Allows users to unsubscribe from the newsletter
 * Can be accessed via email link with ?email=user@example.com
 */
export default function Unsubscribe() {
  const [searchParams] = useSearchParams();
  const emailFromUrl = searchParams.get('email');

  const [email, setEmail] = useState(emailFromUrl || '');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error' | 'not_found'
  const [message, setMessage] = useState('');

  // Auto-unsubscribe if email is in URL
  useEffect(() => {
    if (emailFromUrl) {
      handleUnsubscribe(emailFromUrl);
    }
  }, [emailFromUrl]);

  const handleUnsubscribe = async (emailToUnsubscribe = email) => {
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailToUnsubscribe)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    try {
      setStatus('loading');
      setMessage('');

      // Check if subscriber exists
      const subscriber = await getSubscriberByEmail(emailToUnsubscribe);

      if (!subscriber) {
        setStatus('not_found');
        setMessage('This email address is not subscribed to our newsletter.');
        return;
      }

      // Delete subscriber
      await deleteSubscriber(subscriber.id);

      setStatus('success');
      setMessage('You have been successfully unsubscribed from our newsletter.');
      setEmail('');
    } catch (error) {
      console.error('Error unsubscribing:', error);
      setStatus('error');
      setMessage(error.message || 'Failed to unsubscribe. Please try again.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleUnsubscribe();
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <Container>
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Unsubscribe from Newsletter
            </h1>
            <p className="text-lg text-gray-600">
              We're sorry to see you go. You can unsubscribe from our newsletter below.
            </p>
          </div>

          {/* Success State */}
          {status === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-900 mb-2">
                Successfully Unsubscribed
              </h2>
              <p className="text-green-700 mb-6">{message}</p>
              <p className="text-gray-600 mb-6">
                You will no longer receive email updates from us.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  to="/"
                  className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Go to Homepage
                </Link>
                <Link
                  to="/blog"
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Browse Blog
                </Link>
              </div>
            </div>
          )}

          {/* Not Found State */}
          {status === 'not_found' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
              <XCircle className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-yellow-900 mb-2">
                Email Not Found
              </h2>
              <p className="text-yellow-700 mb-6">{message}</p>
              <p className="text-gray-600 mb-6">
                If you believe this is an error, please contact us.
              </p>
              <Link
                to="/connect"
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          )}

          {/* Form State */}
          {status !== 'success' && status !== 'not_found' && (
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                    disabled={status === 'loading'}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Enter the email address you used to subscribe
                  </p>
                </div>

                {/* Error Message */}
                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-red-700">{message}</p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Unsubscribing...
                    </>
                  ) : (
                    'Unsubscribe'
                  )}
                </button>
              </form>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Before you go...
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>You can always resubscribe later if you change your mind</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>We only send emails when we publish new content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Your email is never shared with third parties</span>
                  </li>
                </ul>
              </div>

              {/* Feedback */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 text-center">
                  We'd love to hear your feedback.{' '}
                  <Link to="/connect" className="text-primary hover:underline font-medium">
                    Let us know
                  </Link>{' '}
                  why you're unsubscribing.
                </p>
              </div>
            </div>
          )}

          {/* Back to Home */}
          {status !== 'success' && (
            <div className="text-center mt-8">
              <Link
                to="/"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                ← Back to Homepage
              </Link>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

