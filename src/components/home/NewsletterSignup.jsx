import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import Container from '../layout/Container';
import { subscribeToNewsletter } from '../../services/firebaseNewsletter';

/**
 * NewsletterSignup Component
 *
 * Newsletter subscription form with email validation and Firebase integration.
 * Features a prominent design with centered layout and visual feedback.
 *
 * @component
 * @example
 * <NewsletterSignup />
 */
const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');

    try {
      // Subscribe to newsletter via Firebase
      await subscribeToNewsletter({
        email,
        source: 'homepage',
      });

      setStatus('success');
      setMessage('Thank you for subscribing! Welcome to our newsletter.');
      setEmail('');

      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Failed to subscribe. Please try again.');

      // Reset error message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
  };

  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
      <Container size="md">
        <div className="text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-primary/10 text-primary">
            <Mail className="w-8 h-8" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Stay Connected
          </h2>

          {/* Subheading */}
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Join my newsletter to receive weekly insights, exclusive content,
            and updates on upcoming events and book releases.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-grow">
                <Input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'loading' || status === 'success'}
                  leftIcon={<Mail className="w-5 h-5" />}
                  required
                  className="w-full"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={status === 'loading'}
                disabled={status === 'loading' || status === 'success'}
                className="whitespace-nowrap"
              >
                Subscribe
              </Button>
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start text-left">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-800">{message}</p>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start text-left">
                <AlertCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{message}</p>
              </div>
            )}
          </form>

          {/* Privacy Notice */}
          <p className="mt-6 text-sm text-text-secondary">
            By subscribing, you agree to receive email updates. You can
            unsubscribe at any time. We respect your privacy and will never
            share your information.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default NewsletterSignup;
