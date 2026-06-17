import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * Role badge class map keyed by role name.
 */
const roleBadgeClasses = {
  admin: 'bg-violet-100 text-violet-700 ring-1 ring-violet-300 rounded-full px-3 py-0.5 text-sm font-medium',
  user: 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300 rounded-full px-3 py-0.5 text-sm font-medium',
};

/**
 * Resolves the tooltip text for the delete button.
 * @param {boolean} isDefault
 * @param {boolean} isSelf
 * @returns {string}
 */
function getDeleteTitle(isDefault, isSelf) {
  if (isDefault) return 'Default admin cannot be deleted';
  if (isSelf) return 'Cannot delete yourself';
  return 'Delete user';
}

/**
 * UserRow – Displays a single user as a table row on desktop (md+) and a
 * stacked card on mobile (below md).
 *
 * @param {object}   props
 * @param {object}   props.user       - User object ({ id, displayName, username, role, createdAt }).
 * @param {Function} props.onDelete   - Callback invoked with user.id when delete is clicked.
 * @param {boolean}  props.isDefault  - Whether this user is the default admin.
 * @param {boolean}  props.isSelf     - Whether this user is the currently logged-in user.
 */
function UserRow({ user, onDelete, isDefault, isSelf }) {
  const disabled = isDefault || isSelf;
  const formattedDate = new Date(user.createdAt).toLocaleDateString();
  const badgeClass = roleBadgeClasses[user.role] || roleBadgeClasses.user;
  const deleteTitle = getDeleteTitle(isDefault, isSelf);

  const handleDelete = () => {
    if (!disabled) {
      onDelete(user.id);
    }
  };

  return (
    <>
      {/* ── Desktop: table row (hidden below md) ── */}
      <tr className="hidden md:table-row">
        <td className="px-4 py-3">
          {getAvatar(user.role)}
        </td>
        <td className="px-4 py-3 text-sm text-slate-800">
          {user.displayName}
        </td>
        <td className="px-4 py-3 text-sm text-slate-500">
          {user.username}
        </td>
        <td className="px-4 py-3">
          <span className={badgeClass}>{user.role}</span>
        </td>
        <td className="px-4 py-3 text-sm text-slate-500">
          {formattedDate}
        </td>
        <td className="px-4 py-3">
          <button
            type="button"
            onClick={handleDelete}
            disabled={disabled}
            title={deleteTitle}
            className={`bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-lg text-sm hover:bg-red-100${
              disabled ? ' opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Delete
          </button>
        </td>
      </tr>

      {/* ── Mobile: stacked card (shown below md, hidden on md+) ── */}
      <tr className="md:hidden">
        <td colSpan="100%">
          <div className="bg-white rounded-xl shadow-sm p-4 mb-3">
            <div className="flex items-center gap-3 mb-3">
              {getAvatar(user.role)}
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {user.displayName}
                </p>
                <p className="text-xs text-slate-500">{user.username}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className={badgeClass}>{user.role}</span>
              <span className="text-xs text-slate-400">{formattedDate}</span>
            </div>

            <button
              type="button"
              onClick={handleDelete}
              disabled={disabled}
              title={deleteTitle}
              className={`w-full bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-lg text-sm hover:bg-red-100${
                disabled ? ' opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Delete
            </button>
          </div>
        </td>
      </tr>
    </>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  isDefault: PropTypes.bool.isRequired,
  isSelf: PropTypes.bool.isRequired,
};

export default UserRow;
