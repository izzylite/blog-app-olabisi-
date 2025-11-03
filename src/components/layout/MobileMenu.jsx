import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import { X, ChevronRight } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';

/**
 * MobileMenu Component
 *
 * Full-screen mobile navigation drawer with slide-in animation from right.
 * Includes backdrop overlay that closes menu on click.
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether menu is open
 * @param {function} props.onClose - Function to close menu
 *
 * @example
 * <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
 */
const MobileMenu = ({ isOpen, onClose }) => {
  // Handle escape key to close menu
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-80 bg-white z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-heading font-semibold text-primary">
            Menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Menu Navigation */}
        <nav className="p-4" role="navigation" aria-label="Mobile navigation">
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                    }`
                  }
                  end={link.path === '/'}
                >
                  <span className="font-medium">{link.name}</span>
                  <ChevronRight
                    className="w-5 h-5 opacity-50"
                    aria-hidden="true"
                  />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Optional: Add social links or additional info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-center text-gray-600">
            Living a life of purpose
          </p>
        </div>
      </div>
    </>
  );
};

MobileMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default MobileMenu;
