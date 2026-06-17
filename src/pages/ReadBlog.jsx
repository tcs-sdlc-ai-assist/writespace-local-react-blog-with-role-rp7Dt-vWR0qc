import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import { getAvatar } from '../components/Avatar';
import Navbar from '../components/Navbar';

/**
 * ReadBlog – Full post reader page rendered at '/blog/:id'.
 * Loads the matching post on mount and displays its full content.
 * Provides edit/delete controls for the post author or admin users.
 */
function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const currentSession = getSession();
      const found = allPosts.find((p) => p.id === id);

      setPosts(allPosts);
      setSession(currentSession);
      setPost(found || null);
    } catch (err) {
      setError('Failed to load post. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?',
    );
    if (!confirmed) return;

    const updated = posts.filter((p) => p.id !== post.id);
    savePosts(updated);
    navigate('/blogs');
  };

  const formattedDate = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString()
    : '';

  const avatarRole =
    post?.authorId === 'admin' ? 'admin' : 'user';

  const canControl =
    session &&
    post &&
    (session.role === 'admin' || session.userId === post.authorId);

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading && (
          <p className="text-slate-500 text-center">Loading post…</p>
        )}

        {error && (
          <p className="text-red-600 text-center">{error}</p>
        )}

        {!loading && !error && !post && (
          <div className="flex flex-col items-center justify-center mt-16">
            <p className="text-slate-500 text-lg">Post not found</p>
            <Link
              to="/blogs"
              className="mt-4 inline-block px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Back to Posts
            </Link>
          </div>
        )}

        {!loading && !error && post && (
          <article>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              ← Back to Posts
            </Link>

            <h1 className="text-3xl font-bold text-slate-800 mt-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 mt-4">
              {getAvatar(avatarRole)}
              <span className="text-sm font-medium text-slate-700">
                {post.authorName}
              </span>
              <span className="text-sm text-slate-500">
                {formattedDate}
              </span>
            </div>

            <p className="whitespace-pre-wrap text-slate-700 leading-relaxed mt-6">
              {post.content}
            </p>

            {canControl && (
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-200">
                <Link
                  to={`/edit/${post.id}`}
                  className="px-4 py-2 text-sm font-medium text-indigo-600 bg-white border border-indigo-300 rounded-lg hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                >
                  Delete
                </button>
              </div>
            )}
          </article>
        )}
      </main>
    </div>
  );
}

export default ReadBlog;
