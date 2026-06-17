/**
 * Returns a styled avatar <span> element based on the user role.
 * @param {string} role - The role of the user (e.g. 'admin').
 * @returns {JSX.Element} A <span> element with the appropriate emoji and styling.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-violet-600 text-white">
        👑
      </span>
    );
  }

  return (
    <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-indigo-500 text-white">
      📖
    </span>
  );
}
