// StorageManager - routes data to the current user's profile
const StorageManager = (() => {
  const PREFIX = 'llw_';

  function isAvailable() {
    try {
      const t = '__llw_test__';
      localStorage.setItem(t, '1');
      localStorage.removeItem(t);
      return true;
    } catch (e) { return false; }
  }

  function save(key, value) {
    try {
      if (!isAvailable()) return false;
      // If a user is logged in, save inside their profile
      if (typeof AuthManager !== 'undefined' && AuthManager.isLoggedIn()) {
        AuthManager.saveUserData(key, value);
      } else {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
      }
      return true;
    } catch (e) {
      console.warn('StorageManager: save failed', e);
      return false;
    }
  }

  function load(key) {
    try {
      if (!isAvailable()) return null;
      if (typeof AuthManager !== 'undefined' && AuthManager.isLoggedIn()) {
        const val = AuthManager.loadUserData(key);
        return val !== null ? val : null;
      }
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('StorageManager: load failed', e);
      return null;
    }
  }

  function remove(key) {
    try {
      if (typeof AuthManager !== 'undefined' && AuthManager.isLoggedIn()) {
        AuthManager.saveUserData(key, null);
      } else {
        localStorage.removeItem(PREFIX + key);
      }
    } catch (e) {}
  }

  function clearAll() {
    try {
      // NEVER delete user accounts or session - only clear progress/streak/badges
      const PROTECTED = ['llw_users', 'llw_session'];
      const keys = Object.keys(localStorage).filter(
        k => k.startsWith(PREFIX) && !PROTECTED.includes(k)
      );
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {}
  }

  return { save, load, remove, clearAll, isAvailable };
})();
