// AuthUI - Modal + Navbar user menu
const AuthUI = (() => {

  // ── Modal ──
  function showModal() {
    if (document.getElementById('auth-modal')) return;
    const el = document.createElement('div');
    el.id = 'auth-modal';
    el.className = 'modal-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = _html();
    document.body.appendChild(el);
    const sy = window.scrollY;
    document.body.style.cssText += ';overflow:hidden;position:fixed;top:-' + sy + 'px;width:100%';
    el._sy = sy;
    el.addEventListener('click', e => { if (e.target === el) hideModal(); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') hideModal(); });
    el.querySelector('#auth-username').focus();
  }

  function hideModal() {
    const el = document.getElementById('auth-modal');
    if (!el) return;
    const sy = el._sy || 0;
    el.remove();
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, sy);
  }

  function _html() {
    return `
    <div class="modal-box">
      <button onclick="AuthUI.hideModal()" aria-label="إغلاق"
        style="position:absolute;top:16px;left:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:var(--text-muted);width:32px;height:32px;border-radius:50%;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2">✕</button>
      <div class="modal-logo">
        <span class="logo-icon">🌍</span>
        <h2 class="gradient-text">LinguaGo</h2>
        <p style="color:var(--text-muted);font-size:0.85rem;margin-top:4px">تعلم اللغات بطريقة ممتعة</p>
      </div>
      <div class="auth-tabs" role="tablist">
        <button class="auth-tab active" id="tab-login-btn" role="tab" aria-selected="true"  onclick="AuthUI.switchTab('login')">تسجيل الدخول</button>
        <button class="auth-tab"        id="tab-reg-btn"   role="tab" aria-selected="false" onclick="AuthUI.switchTab('register')">حساب جديد</button>
      </div>
      <div id="auth-error" class="auth-error" role="alert"></div>
      <form id="login-form" onsubmit="AuthUI.submitLogin(event)" novalidate>
        <div class="form-group">
          <label class="form-label" for="auth-username">اسم المستخدم</label>
          <input class="form-input" id="auth-username" type="text" placeholder="username" autocomplete="username" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="auth-password">كلمة المرور</label>
          <input class="form-input" id="auth-password" type="password" placeholder="••••••" autocomplete="current-password" required />
        </div>
        <button type="submit" class="btn btn-primary btn-full" style="margin-top:8px">دخول 🚀</button>
      </form>
      <form id="register-form" style="display:none" onsubmit="AuthUI.submitRegister(event)" novalidate>
        <div class="form-group">
          <label class="form-label" for="reg-name">الاسم الذي يظهر</label>
          <input class="form-input" id="reg-name" type="text" placeholder="مثال: أحمد محمد" autocomplete="name" />
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-username">اسم المستخدم <span style="color:var(--text-muted);font-size:0.75rem">(إنجليزي وأرقام)</span></label>
          <input class="form-input" id="reg-username" type="text" placeholder="ahmed123" autocomplete="username" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-pass">كلمة المرور</label>
          <input class="form-input" id="reg-pass" type="password" placeholder="6 أحرف على الأقل" autocomplete="new-password" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-pass2">تأكيد كلمة المرور</label>
          <input class="form-input" id="reg-pass2" type="password" placeholder="أعد كتابة كلمة المرور" autocomplete="new-password" required />
        </div>
        <button type="submit" class="btn btn-primary btn-full" style="margin-top:8px">إنشاء الحساب ✨</button>
      </form>
    </div>`;
  }

  function switchTab(tab) {
    const lf = document.getElementById('login-form');
    const rf = document.getElementById('register-form');
    const lb = document.getElementById('tab-login-btn');
    const rb = document.getElementById('tab-reg-btn');
    _clearErr();
    if (tab === 'login') {
      lf.style.display = 'block'; rf.style.display = 'none';
      lb.classList.add('active');    lb.setAttribute('aria-selected','true');
      rb.classList.remove('active'); rb.setAttribute('aria-selected','false');
      document.getElementById('auth-username').focus();
    } else {
      lf.style.display = 'none'; rf.style.display = 'block';
      lb.classList.remove('active'); lb.setAttribute('aria-selected','false');
      rb.classList.add('active');    rb.setAttribute('aria-selected','true');
      document.getElementById('reg-name').focus();
    }
  }

  function _showErr(msg) {
    const el = document.getElementById('auth-error');
    if (el) { el.textContent = msg; el.classList.add('show'); }
  }
  function _clearErr() {
    const el = document.getElementById('auth-error');
    if (el) { el.textContent = ''; el.classList.remove('show'); }
  }

  async function submitLogin(e) {
    e.preventDefault(); _clearErr();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'جاري الدخول...';
    const result = await AuthManager.login(
      document.getElementById('auth-username').value,
      document.getElementById('auth-password').value
    );
    btn.disabled = false; btn.textContent = 'دخول 🚀';
    if (!result.ok) { _showErr(result.error); return; }
    hideModal();
    _onSuccess();
  }

  async function submitRegister(e) {
    e.preventDefault(); _clearErr();
    const pass  = document.getElementById('reg-pass').value;
    const pass2 = document.getElementById('reg-pass2').value;
    if (pass !== pass2) { _showErr('كلمتا المرور غير متطابقتين'); return; }
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'جاري الإنشاء...';
    const result = await AuthManager.register(
      document.getElementById('reg-username').value,
      pass,
      document.getElementById('reg-name').value
    );
    btn.disabled = false; btn.textContent = 'إنشاء الحساب ✨';
    if (!result.ok) { _showErr(result.error); return; }
    hideModal();
    _onSuccess();
  }

  function _onSuccess() {
    const user = AuthManager.getCurrentUser();
    if (user) showToast('أهلاً ' + user.displayName + '! 👋', 'success');
    renderUserMenu();
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }

  // ── Navbar user menu ──
  function renderUserMenu() {
    const user = AuthManager.getCurrentUser();
    const nav  = document.querySelector('.nav-container');
    if (!nav) return;

    const old = nav.querySelector('.user-menu');
    if (old) old.remove();

    const authBtn = document.getElementById('nav-auth-btn');
    if (!user) {
      if (authBtn) authBtn.innerHTML = `<button class="btn btn-primary" style="padding:8px 20px;font-size:0.82rem" onclick="AuthUI.showModal()">تسجيل الدخول 🔑</button>`;
      return;
    }
    if (authBtn) authBtn.innerHTML = '';

    const initials = (user.displayName || 'U').slice(0, 2).toUpperCase();
    const menu = document.createElement('div');
    menu.className = 'user-menu';
    menu.innerHTML = `
      <button class="user-avatar-btn" id="umenu-btn" aria-haspopup="true" aria-expanded="false" aria-label="قائمة المستخدم">
        <div class="user-avatar" aria-hidden="true">${initials}</div>
        <span>${user.displayName}</span>
        <span aria-hidden="true">▾</span>
      </button>
      <div class="user-dropdown" id="umenu-drop" role="menu">
        <div style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:6px">
          <div style="font-weight:700">${user.displayName}</div>
          <div style="color:var(--text-muted);font-size:0.8rem">@${user.id}</div>
        </div>
        <button class="dropdown-item" role="menuitem" onclick="Router.navigate('dashboard');AuthUI.closeMenu()">📊 لوحة التحكم</button>
        <div class="dropdown-divider"></div>
        <button class="dropdown-item danger" role="menuitem" onclick="AuthUI.logout()">🚪 تسجيل الخروج</button>
      </div>`;
    nav.appendChild(menu);

    const btn  = menu.querySelector('#umenu-btn');
    const drop = menu.querySelector('#umenu-drop');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', closeMenu);
  }

  function closeMenu() {
    const d = document.getElementById('umenu-drop');
    const b = document.getElementById('umenu-btn');
    if (d) d.classList.remove('open');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  async function logout() {
    await AuthManager.logout();
    const m = document.querySelector('.user-menu');
    if (m) m.remove();
    showToast('تم تسجيل الخروج', 'success');
    showModal();
  }

  function init() {
    // Region
    const saved = localStorage.getItem('linguago_region') || 'ar';
    document.documentElement.setAttribute('lang', saved === 'ar' ? 'ar' : 'en');
    document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr');

    // Show login button while waiting for Firebase
    const authBtn = document.getElementById('nav-auth-btn');
    if (authBtn) authBtn.innerHTML = `<button class="btn btn-primary" style="padding:8px 20px;font-size:0.82rem" onclick="AuthUI.showModal()">تسجيل الدخول 🔑</button>`;

    // Listen to Firebase auth state - fires once with persisted session
    window.FB.onAuthChange(async (fbUser) => {
      if (fbUser) {
        // Session restored after refresh OR just logged in
        const profile = await window.FB.getProfile();
        AuthManager.setUser(profile);
        hideModal();
        renderUserMenu();
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      } else {
        // No session
        AuthManager.setUser(null);
        renderUserMenu();
        if (!document.getElementById('auth-modal')) showModal();
      }
    });
  }

  return { init, showModal, hideModal, switchTab, submitLogin, submitRegister, logout, renderUserMenu, closeMenu };
})();
