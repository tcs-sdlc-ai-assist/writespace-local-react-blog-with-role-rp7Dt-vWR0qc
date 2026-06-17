import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Navbar – Authenticated navigation bar for WriteSpace.
 * Shows role-based links, avatar chip, logout, and a responsive mobile menu.
 */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  /** Build the nav link list based on the current user role. */
  const getNavLinks = () => {
    const links = [{ label: 'All Blogs', to: '/blogs' }];

    if (session?.role === 'admin') {
      links.push(
        { label: 'Write', to: '/write' },
        { label: 'Dashboard', to: '/admin' },
        { label: 'Users', to: '/users' },
      );
    } else if (session?.role === 'user') {
      links.push({ label: 'Write', to: '/write' });
    }

    return links;
  };

  const navLinks = getNavLinks();

  const linkClasses =
    'text-slate-600 hover:text-indigo-600 font-medium transition-colors';

  return (
    <nav className="bg-white shadow-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left – Logo */}
          <Link
            to="/blogs"
            className="font-bold text-xl text-indigo-600 shrink-0"
          >
            WriteSpace
          </Link>

          {/* Center – Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className={linkClasses}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right – Avatar chip + Logout (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {session && (
              <div className="flex items-center gap-2">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-slate-700">
                  {session.displayName}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="ml-2 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Mobile – Hamburger toggle */}
          <button
            type="button"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <svg
              className="w-6 h-6 text-slate-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100">
            <div className="flex flex-col gap-2 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`${linkClasses} py-2`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {session && (
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-slate-700">
                  {session.displayName}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
