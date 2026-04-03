// Firebase - must load after Firebase CDN scripts
(function () {
  const cfg = {
    apiKey: "AIzaSyAYvW7khRE0EtJ5-yJLdm3Bmq7UF1T_fBs",
    authDomain: "project1-8adc3.firebaseapp.com",
    projectId: "project1-8adc3",
    storageBucket: "project1-8adc3.firebasestorage.app",
    messagingSenderId: "13074457412",
    appId: "1:13074457412:web:f4ffbc2bbdf5df39e32d11"
  };

  if (!firebase.apps.length) firebase.initializeApp(cfg);

  const auth = firebase.auth();
  const db   = firebase.firestore();

  // Keep session alive across refreshes
  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

  async function register(username, password, displayName) {
    const email = username + '@linguago.app';
    const cred  = await auth.createUserWithEmailAndPassword(email, password);
    await db.collection('users').doc(cred.user.uid).set({
      id: username, displayName: displayName || username,
      createdAt: new Date().toISOString(),
      progress: {}, streak: { lastDate: null, count: 0 }, badges: []
    });
  }

  async function login(username, password) {
    await auth.signInWithEmailAndPassword(username + '@linguago.app', password);
  }

  async function logout() {
    await auth.signOut();
  }

  async function getProfile() {
    const u = auth.currentUser;
    if (!u) return null;
    const snap = await db.collection('users').doc(u.uid).get();
    return snap.exists ? snap.data() : null;
  }

  async function saveField(field, value) {
    const u = auth.currentUser;
    if (!u) return;
    await db.collection('users').doc(u.uid).update({ [field]: value });
  }

  // Returns unsubscribe function
  function onAuthChange(cb) {
    return auth.onAuthStateChanged(cb);
  }

  window.FB = { register, login, logout, getProfile, saveField, onAuthChange };
})();
