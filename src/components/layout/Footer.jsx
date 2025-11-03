import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Youtube, Twitter } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';
import Container from './Container';
import Button from '../common/Button';
import Input from '../common/Input';
import { getSettings } from '../../services/firebaseSettings';

/**
 * Footer Component
 *
 * Site footer with social media links, quick navigation links,
 * newsletter signup, and copyright notice.
 * Multi-column layout on desktop, stacked on mobile.
 * Content is dynamically loaded from Firebase settings.
 *
 * @example
 * <Footer />
 */
const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [siteName, setSiteName] = useState('');
  const [socialMedia, setSocialMedia] = useState({});

  // Fetch site settings
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settings = await getSettings();
        setSiteName(settings.site_title || 'My Blog');
        setSocialMedia(settings.social_media || {});
      } catch (error) {
        console.error('Error fetching settings:', error);
        setSiteName('My Blog');
      }
    };

    fetchSettings();
  }, []);

  const currentYear = new Date().getFullYear();

  // Handle newsletter subscription
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      // Import the newsletter service
      const { subscribeToNewsletter } = await import('../../services/firebaseNewsletter');

      // Subscribe to newsletter
      await subscribeToNewsletter({
        email,
        source: 'footer',
      });

      setMessage({
        type: 'success',
        text: 'Thank you for subscribing!',
      });
      setEmail('');
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Social media configuration from Firebase settings
  const socialMediaLinks = [
    socialMedia.linkedin && {
      name: 'LinkedIn',
      icon: Linkedin,
      url: socialMedia.linkedin,
      ariaLabel: 'Visit our LinkedIn profile',
    },
    socialMedia.instagram && {
      name: 'Instagram',
      icon: Instagram,
      url: socialMedia.instagram,
      ariaLabel: 'Visit our Instagram profile',
    },
    socialMedia.youtube && {
      name: 'YouTube',
      icon: Youtube,
      url: socialMedia.youtube,
      ariaLabel: 'Visit our YouTube channel',
    },
    socialMedia.twitter && {
      name: 'Twitter',
      icon: Twitter,
      url: socialMedia.twitter,
      ariaLabel: 'Visit our Twitter profile',
    },
  ].filter(Boolean);

  return (
    <footer className="bg-primary text-white mt-auto" role="contentinfo">
      <Container size="xl" padding="md" className="py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold">{siteName || 'My Blog'}</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Author, Speaker, Coach, Podcaster, and Entrepreneur. Living a life
              of purpose and inspiring others to do the same.
            </p>
            {/* Social Media Links */}
            {socialMediaLinks.length > 0 && (
              <div className="flex items-center space-x-4 pt-2">
                {socialMediaLinks.map((social) => {
                  const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary rounded"
                    aria-label={social.ariaLabel}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                );
              })}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/80 hover:text-white transition-colors duration-200 inline-block focus:outline-none focus:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-white/80 hover:text-white transition-colors duration-200 inline-block focus:outline-none focus:underline"
                >
                  Blog Posts
                </Link>
              </li>
              <li>
                <Link
                  to="/podcast"
                  className="text-sm text-white/80 hover:text-white transition-colors duration-200 inline-block focus:outline-none focus:underline"
                >
                  Podcast Episodes
                </Link>
              </li>
              <li>
                <Link
                  to="/books"
                  className="text-sm text-white/80 hover:text-white transition-colors duration-200 inline-block focus:outline-none focus:underline"
                >
                  Published Books
                </Link>
              </li>
              <li>
                <Link
                  to="/connect"
                  className="text-sm text-white/80 hover:text-white transition-colors duration-200 inline-block focus:outline-none focus:underline"
                >
                  Contact & Speaking
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Stay Connected</h3>
            <p className="text-sm text-white/80">
              Subscribe to receive updates and exclusive content.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
                aria-label="Email address for newsletter"
              />
              <Button
                type="submit"
                variant="accent"
                size="md"
                fullWidth
                loading={isSubmitting}
                disabled={!email || isSubmitting}
              >
                Subscribe
              </Button>
              {message.text && (
                <p
                  className={`text-sm ${
                    message.type === 'success'
                      ? 'text-green-300'
                      : 'text-red-300'
                  }`}
                  role="alert"
                >
                  {message.text}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-sm text-white/80 text-center md:text-left">
              &copy; {currentYear} {siteName || 'My Blog'}. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center space-x-6">
              <Link
                to="/privacy"
                className="text-sm text-white/80 hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-white/80 hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
