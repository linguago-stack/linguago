// AuthManager - thin wrapper over Firebase
const AuthManager = (() => {
  let _user = null; // cached profile from Firestore

  function setUser(u) { _user = u; }
  function getCurrentUser() { return _user; }
  function isLoggedIn() { return !!_user; }

  async function register(username, password, displayName) {
    username = username.trim().toLowerCase();
    if (!username || username.length < 3)  return { ok:false, error:'اسم المستخدم 3 أحرف على الأقل' };
    if (!password  || password.length  < 4)  return { ok:false, error:'كلمة المرور 4 أحرف على الأقل' };
    if (!/^[a-z0-9_]+$/.test(username))      return { ok:false, error:'أحرف إنجليزية وأرقام فقط' };
    try {
      await window.FB.register(username, password, displayName);
      _user = await window.FB.getProfile();
      return { ok: true };
    } catch(e) {
      if (e.code === 'auth/email-already-in-use') return { ok:false, error:'اسم المستخدم موجود بالفعل' };
      if (e.code === 'auth/weak-password')        return { ok:false, error:'كلمة المرور 6 أحرف على الأقل' };
      return { ok:false, error:'خطأ في إنشاء الحساب' };
    }
  }

  async function login(username, password) {
    username = username.trim().toLowerCase();
    try {
      await window.FB.login(username, password);
      _user = await window.FB.getProfile();
      return { ok: true };
    } catch(e) {
      return { ok:false, error:'اسم المستخدم أو كلمة المرور غير صحيحة' };
    }
  }

  async function logout() {
    await window.FB.logout();
    _user = null;
  }

  async function saveUserData(field, value) {
    await window.FB.saveField(field, value);
  }

  return { register, login, logout, getCurrentUser, isLoggedIn, setUser, saveUserData };
})();
