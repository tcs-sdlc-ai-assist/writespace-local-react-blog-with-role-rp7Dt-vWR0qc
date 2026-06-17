import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Guest / public navigation bar for WriteSpace.
 * Shows login/register CTAs when no session exists,
 * or an avatar chip + dashboard link when a session is active.
 */
export default function PublicNavbar() {
  const session = getSession();

  return (
    <nav className="w-full bg-white shadow-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* ---- Left: Logo ---- */}
        <Link
          to="/"
          className="font-bold text-xl text-indigo-600 hover:text-indigo-700 transition-colors"
          aria-label="WriteSpace home"
        >
          WriteSpace
        </Link>

        {/* ---- Right ---- */}
        {session ? (
          <div className="flex items-center gap-3">
            {/* Avatar chip */}
            <div className="flex items-center gap-2">
              {getAvatar(session.role)}
              <span className="text-sm font-medium text-slate-700">
                {session.displayName}
              </span>
            </div>

            {/* Dashboard link */}
            <Link
              to={session.role === 'admin' ? '/admin' : '/blogs'}
              className="ml-2 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {/* Login – ghost style */}
            <Link
              to="/login"
              className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Login
            </Link>

            {/* Get Started – primary style */}
            <Link
              to="/register"
              className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
