import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import Navbar from '../components/Navbar';

/**
 * WriteBlog – Blog create ('/write') and edit ('/edit/:id') form page.
 * Determines mode from URL params: if an id param exists it is edit mode,
 * otherwise create mode. Enforces ownership on edit (author or admin only).
 */
function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [session, setSession] = useState(null);

  useEffect(() => {
    const currentSession = getSession();
    setSession(currentSession);

    if (isEditMode) {
      const posts = getPosts();
      const post = posts.find((p) => p.id === id);

      if (!post) {
        navigate('/blogs');
        return;
      }

      // Enforce ownership: only the author or an admin may edit
      if (
        currentSession?.role !== 'admin' &&
        post.authorId !== currentSession?.userId
      ) {
        navigate('/blogs');
        return;
      }

      setTitle(post.title);
      setContent(post.content);
    }
  }, [id, isEditMode, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required.');
      return;
    }

    if (!content.trim()) {
      setError('Content is required.');
      return;
    }

    const posts = getPosts();

    if (isEditMode) {
      const updatedPosts = posts.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            title: title.trim(),
            content: content.trim(),
          };
        }
        return p;
      });
      savePosts(updatedPosts);
    } else {
      const newPost = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
        authorId: session?.userId,
        authorName: session?.displayName,
      };
      savePosts([newPost, ...posts]);
    }

    navigate('/blogs');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-800">
          {isEditMode ? 'Edit Post' : 'Write New Post'}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm p-6 mt-6"
        >
          <div className="flex flex-col gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
              required
              className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            />

            <div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story..."
                required
                rows={12}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
              <p className="text-sm text-slate-400 mt-1">
                {content.length} chars
              </p>
            </div>

            {error && (
              <p className="text-sm text-red-600 font-medium">{error}</p>
            )}

            <div className="flex gap-3 mt-4">
              <button
                type="button"
                onClick={() => navigate('/blogs')}
                className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-transparent border border-slate-200 rounded-lg hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
              >
                {isEditMode ? 'Update Post' : 'Publish Post'}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

export default WriteBlog;
