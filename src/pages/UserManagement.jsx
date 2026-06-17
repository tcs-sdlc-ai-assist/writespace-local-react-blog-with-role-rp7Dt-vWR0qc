import { useState, useEffect } from 'react';
import { getUsers, saveUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import UserRow from '../components/UserRow';
import { getAvatar } from '../components/Avatar';
import Navbar from '../components/Navbar';

/**
 * Hardcoded default admin user displayed at the top of the user list.
 */
const DEFAULT_ADMIN = {
  id: 'admin',
  displayName: 'Admin',
  username: 'admin',
  role: 'admin',
  createdAt: '2026-01-01T00:00:00.000Z',
};

/**
 * UserManagement – Admin page for managing users at '/users'.
 * Allows creating new users and deleting existing ones.
 */
function UserManagement() {
  const [users, setUsers] = useState([]);
  const [session, setSession] = useState(null);

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    try {
      const loadedUsers = getUsers();
      setUsers(loadedUsers);
    } catch {
      setUsers([]);
    }

    const currentSession = getSession();
    setSession(currentSession);
  }, []);

  /**
   * Validates and creates a new user, persists to storage, and updates state.
   * @param {Event} e - Form submit event.
   */
  const handleCreateUser = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmedDisplayName = displayName.trim();
    const trimmedUsername = username.trim();

    if (!trimmedDisplayName || !trimmedUsername || !password) {
      setError('All fields are required.');
      return;
    }

    if (trimmedUsername.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    if (password.length < 3) {
      setError('Password must be at least 3 characters.');
      return;
    }

    const usernameLower = trimmedUsername.toLowerCase();

    if (
      usernameLower === 'admin' ||
      users.some((u) => u.username.toLowerCase() === usernameLower)
    ) {
      setError('Username is already taken.');
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      displayName: trimmedDisplayName,
      username: trimmedUsername,
      password,
      role,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    setUsers(updatedUsers);

    setDisplayName('');
    setUsername('');
    setPassword('');
    setRole('user');
    setSuccess('User created successfully.');
  };

  /**
   * Deletes a user after confirmation.
   * @param {string} userId - The id of the user to delete.
   */
  const handleDelete = (userId) => {
    const confirmed = window.confirm('Are you sure you want to delete this user?');
    if (!confirmed) return;

    const filtered = users.filter((u) => u.id !== userId);
    saveUsers(filtered);
    setUsers(filtered);
  };

  const totalCount = 1 + users.length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900">User Management</h1>

        {/* ── Create User Form ── */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h2 className="text-lg font-semibold text-slate-800">Create New User</h2>

          <form onSubmit={handleCreateUser} className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="um-displayName"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Display Name
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="um-displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Enter display name"
                aria-required="true"
              />
            </div>

            <div>
              <label
                htmlFor="um-username"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Username
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="um-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Enter username (min 3 characters)"
                aria-required="true"
              />
            </div>

            <div>
              <label
                htmlFor="um-password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="um-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Enter password (min 3 characters)"
                aria-required="true"
              />
            </div>

            <div>
              <label
                htmlFor="um-role"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Role
              </label>
              <select
                id="um-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {error && (
              <div
                role="alert"
                className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                aria-live="polite"
                className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2"
              >
                {success}
              </div>
            )}

            <button
              type="submit"
              className="px-6 py-3 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Create User
            </button>
          </form>
        </div>

        {/* ── User List ── */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-slate-800">
            All Users{' '}
            <span className="text-sm font-normal text-slate-500">
              ({totalCount})
            </span>
          </h2>

          {/* Desktop table (hidden below md) */}
          <div className="hidden md:block mt-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Username
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <UserRow
                  user={DEFAULT_ADMIN}
                  onDelete={handleDelete}
                  isDefault={true}
                  isSelf={session?.userId === 'admin'}
                />
                {users.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onDelete={handleDelete}
                    isDefault={false}
                    isSelf={session?.userId === user.id}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards (shown below md) */}
          <div className="md:hidden mt-4">
            <table className="w-full">
              <tbody>
                <UserRow
                  user={DEFAULT_ADMIN}
                  onDelete={handleDelete}
                  isDefault={true}
                  isSelf={session?.userId === 'admin'}
                />
                {users.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onDelete={handleDelete}
                    isDefault={false}
                    isSelf={session?.userId === user.id}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
