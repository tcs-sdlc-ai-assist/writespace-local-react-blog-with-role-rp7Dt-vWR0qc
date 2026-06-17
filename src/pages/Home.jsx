import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import BlogCard from '../components/BlogCard';
import Navbar from '../components/Navbar';

/**
 * Home – Authenticated blog list page rendered at '/blogs'.
 * Loads all posts on mount, sorts newest-first, and displays them in a responsive grid.
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const sorted = [...allPosts].sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
      setPosts(sorted);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-800">All Blog Posts</h1>

        {loading && (
          <p className="text-slate-500 mt-6 text-center">Loading posts…</p>
        )}

        {error && (
          <p className="text-red-600 mt-6 text-center">{error}</p>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {posts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-16">
            <p className="text-slate-500 text-lg">No posts yet.</p>
            <Link
              to="/write"
              className="mt-4 inline-block px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Write your first post
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
