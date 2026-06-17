const SESSION_KEY = 'writespace_session';

/**
 * Reads the current session from localStorage.
 * @returns {Object|null} The session object, or null if none exists or on failure.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Saves a session object to localStorage.
 * @param {Object} session - The session object to persist.
 */
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Clears the current session from localStorage.
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
