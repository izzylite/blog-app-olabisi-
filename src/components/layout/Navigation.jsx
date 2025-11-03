import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '@/lib/constants';

/**
 * Navigation Component
 *
 * Desktop navigation menu with horizontal layout.
 * Uses NavLink for automatic active state styling.
 *
 * @example
 * <Navigation />
 */
const Navigation = () => {
  return (
    <nav role="navigation" aria-label="Main navigation">
      <ul className="flex items-center space-x-1">
        {NAV_LINKS.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'bg-white text-primary'
                    : 'text-white hover:bg-primary-light hover:text-white'
                }`
              }
              end={link.path === '/'}
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
