// Hash-based SPA Router
const Router = (() => {
  const routes = {};
  let currentRoute = null;

  function register(pattern, handler) {
    routes[pattern] = handler;
  }

  function navigate(path) {
    window.location.hash = path;
  }

  function _matchRoute(hash) {
    const clean = hash.replace(/^#\/?/, '') || 'home';
    const parts = clean.split('/');

    // Exact match first
    if (routes[clean]) return { handler: routes[clean], params: {} };

    // Pattern matching
    for (const pattern of Object.keys(routes)) {
      const patternParts = pattern.split('/');
      if (patternParts.length !== parts.length) continue;
      const params = {};
      let match = true;
      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(':')) {
          params[patternParts[i].slice(1)] = parts[i];
        } else if (patternParts[i] !== parts[i]) {
          match = false; break;
        }
      }
      if (match) return { handler: routes[pattern], params };
    }
    return null;
  }

  function _handleRoute() {
    const hash = window.location.hash || '#home';
    const result = _matchRoute(hash);

    if (!result) {
      navigate('home');
      return;
    }

    currentRoute = hash;
    _updateActiveNav(hash);
    result.handler(result.params);
  }

  function _updateActiveNav(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      const route = link.getAttribute('data-route');
      if (hash.includes(route)) link.classList.add('active');
    });
    // Always highlight home if on home
    if (hash === '#home' || hash === '#' || hash === '') {
      const homeLink = document.querySelector('[data-route="home"]');
      if (homeLink) homeLink.classList.add('active');
    }
  }

  function getCurrentRoute() { return currentRoute; }

  function init() {
    window.addEventListener('hashchange', _handleRoute);
    _handleRoute();
  }

  return { register, navigate, getCurrentRoute, init };
})();
