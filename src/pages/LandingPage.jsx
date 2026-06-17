import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import BlogCard from '../components/BlogCard';
import { getPosts } from '../utils/storage';

/**
 * SVG icon for the "Easy Writing" feature card.
 * @returns {JSX.Element}
 */
function WritingIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 text-indigo-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  );
}

/**
 * SVG icon for the "Role-Based Access" feature card.
 * @returns {JSX.Element}
 */
function UsersIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 text-violet-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

/**
 * SVG icon for the "Responsive Design" feature card.
 * @returns {JSX.Element}
 */
function DevicesIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 text-pink-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: <WritingIcon />,
    title: 'Easy Writing',
    description:
      'A simple, distraction-free editor that lets you focus on what matters — your words.',
  },
  {
    icon: <UsersIcon />,
    title: 'Role-Based Access',
    description:
      'Built-in admin and user roles so you can manage content and permissions with ease.',
  },
  {
    icon: <DevicesIcon />,
    title: 'Responsive Design',
    description:
      'Looks great on every screen — desktop, tablet, or phone. Write anywhere, anytime.',
  },
];

/**
 * LandingPage – Public landing page for WriteSpace at route '/'.
 * Displays a hero section, feature highlights, latest posts, and a footer.
 */
export default function LandingPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const sorted = [...allPosts].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setPosts(sorted.slice(0, 3));
    } catch (err) {
      setError('Failed to load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ---- Public Navbar ---- */}
      <PublicNavbar />

      {/* ---- Hero Section ---- */}
      <section className="bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Welcome to WriteSpace
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-white/90">
            Your space to write, share, and discover amazing stories.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="bg-white text-indigo-600 rounded-lg px-6 py-3 font-semibold hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border border-white text-white rounded-lg px-6 py-3 font-semibold hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Features Section ---- */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Why WriteSpace?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-slate-50 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  {feature.title}
                </h3>
                <p className="mt-2 text-slate-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Latest Posts Section ---- */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
            Latest Posts
          </h2>

          {loading && (
            <p className="text-center text-slate-500" role="status">
              Loading posts…
            </p>
          )}

          {error && (
            <p
              className="text-center text-red-600"
              role="alert"
              aria-live="assertive"
            >
              {error}
            </p>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="text-center py-10">
              <p className="text-slate-500 text-lg">
                No posts yet. Be the first to write!
              </p>
              <Link
                to="/register"
                className="mt-4 inline-block bg-indigo-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
              >
                Start Writing
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="bg-slate-800 text-white py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-6 mb-4">
            <Link
              to="/login"
              className="text-slate-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-800 rounded"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-slate-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-800 rounded"
            >
              Register
            </Link>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; 2026 WriteSpace. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
