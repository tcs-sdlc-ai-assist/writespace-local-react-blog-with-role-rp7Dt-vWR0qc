import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getAvatar } from './Avatar';

const BORDER_COLORS = [
  'border-indigo-500',
  'border-violet-500',
  'border-pink-500',
  'border-teal-500',
];

/**
 * Pencil SVG icon for the edit action.
 * @returns {JSX.Element}
 */
function PencilIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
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
 * BlogCard – Reusable post card component for WriteSpace.
 *
 * @param {object} props
 * @param {object} props.post  - Post object with id, title, content, createdAt, authorId, authorName.
 * @param {number} props.index - Position index used for top-border color cycling.
 */
function BlogCard({ post, index }) {
  const borderColor = BORDER_COLORS[index % 4];
  const session = getSession();

  const excerpt =
    post.content && post.content.length > 120
      ? `${post.content.slice(0, 120)}...`
      : post.content || '';

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString()
    : '';

  const avatarRole = post.authorId === 'admin' ? 'admin' : 'user';

  const canEdit =
    session &&
    (session.role === 'admin' || session.userId === post.authorId);

  return (
    <div
      className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-4 ${borderColor}`}
    >
      <div className="p-5">
        <Link
          to={`/blog/${post.id}`}
          className="text-lg font-semibold text-slate-800 hover:text-indigo-600 transition-colors"
        >
          {post.title}
        </Link>

        <p className="text-slate-500 text-sm mt-2">{excerpt}</p>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            {getAvatar(avatarRole)}
            <span className="text-sm text-slate-700">{post.authorName}</span>
            <span className="text-xs text-slate-400">{formattedDate}</span>
          </div>

          {canEdit && (
            <Link
              to={`/edit/${post.id}`}
              className="text-slate-400 hover:text-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
              aria-label={`Edit ${post.title}`}
            >
              <PencilIcon />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string,
    createdAt: PropTypes.string,
    authorId: PropTypes.string,
    authorName: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default BlogCard;
