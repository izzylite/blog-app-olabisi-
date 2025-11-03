import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import { getSettings } from '../../services/firebaseSettings';

/**
 * Header Component
 *
 * Main site header with sticky positioning, logo, desktop navigation,
 * and mobile menu. Transitions from transparent to solid background on scroll.
 * Site name is dynamically loaded from Firebase settings.
 *
 * @param {Object} props - Component props
 * @param {boolean} props.transparent - Whether header should start transparent
 *
 * @example
 * <Header />
 *
 * @example
 * <Header transparent />
 */
const Header = ({ transparent = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [siteName, setSiteName] = useState('');

  // Fetch site title from settings
  useEffect(() => {
    const fetchSiteName = async () => {
      try {
        const settings = await getSettings();
        setSiteName(settings.site_title || 'My Blog');
      } catch (error) {
        console.error('Error fetching site name:', error);
        setSiteName('My Blog');
      }
    };

    fetchSiteName();
  }, []);

  // Handle scroll event for sticky header background transition
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Determine header background based on scroll and transparent prop
  const headerBackground = transparent
    ? isScrolled
      ? 'bg-primary shadow-md'
      : 'bg-transparent'
    : 'bg-primary shadow-md';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBackground}`}
      >
        <Container size="xl" padding="md">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo / Site Title */}
            <Link
              to="/"
              className="flex items-center space-x-2 group"
              aria-label="Go to homepage"
            >
              <div className="text-white">
                <h1 className="text-xl md:text-2xl font-heading font-bold tracking-tight group-hover:opacity-90 transition-opacity">
                  {siteName || 'My Blog'}
                </h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <Navigation />
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-white hover:bg-primary-light rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className="h-16 md:h-20" aria-hidden="true" />
    </>
  );
};

Header.propTypes = {
  transparent: PropTypes.bool,
};

export default Header;
