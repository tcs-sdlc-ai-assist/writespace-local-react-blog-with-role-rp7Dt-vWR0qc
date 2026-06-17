import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts, savePosts, getUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import StatCard from '../components/StatCard';
import Navbar from '../components/Navbar';

/**
 * AdminDashboard – Admin overview page rendered at '/admin'.
 * Displays stats, quick actions, and recent posts with edit/delete capabilities.
 */
function AdminDashboard() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const loadedPosts = getPosts();
      const loadedUsers = getUsers();
      const loadedSession = getSession();

      if (!loadedSession) {
        navigate('/login');
        return;
      }

      setPosts(loadedPosts);
      setUsers(loadedUsers);
      setSession(loadedSession);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const handleDelete = (postId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?',
    );
    if (!confirmed) return;

    const updatedPosts = posts.filter((post) => post.id !== postId);
    savePosts(updatedPosts);
    setPosts(updatedPosts);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <p className="text-slate-500 text-lg">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  const recentPosts = [...posts]
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, 5);

  const totalAdmins = users.filter((u) => u.role === 'admin').length + 1;
  const totalRegularUsers = users.filter((u) => u.role === 'user').length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Gradient header banner */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold">
            Welcome back, {session?.displayName}!
          </h1>
          <p className="mt-2 text-violet-100">
            Here&apos;s what&apos;s happening with WriteSpace.
          </p>
        </div>
      </div>

      {/* Stats section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon="📝"
            label="Total Posts"
            value={posts.length}
            color="bg-indigo-100"
          />
          <StatCard
            icon="👥"
            label="Total Users"
            value={users.length + 1}
            color="bg-violet-100"
          />
          <StatCard
            icon="👑"
            label="Total Admins"
            value={totalAdmins}
            color="bg-pink-100"
          />
          <StatCard
            icon="📖"
            label="Total Regular Users"
            value={totalRegularUsers}
            color="bg-teal-100"
          />
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 mt-6">
          <Link
            to="/write"
            className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            Write New Post
          </Link>
          <Link
            to="/users"
            className="px-5 py-2.5 text-sm font-medium text-indigo-600 bg-white border border-indigo-600 rounded-lg hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            Manage Users
          </Link>
        </div>

        {/* Recent Posts */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-800">Recent Posts</h2>

          {recentPosts.length === 0 ? (
            <p className="text-slate-500 mt-4">No posts yet.</p>
          ) : (
            <div className="mt-4 flex flex-col gap-4">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      By {post.authorName} &middot;{' '}
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString()
                        : 'Unknown date'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to={`/edit/${post.id}`}
                      className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
