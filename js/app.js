// LinguaGo - Main App Controller
(function () {
  'use strict';

  // ═══ GLOBE BACKGROUND ═══
  function initCanvas() {
    if (typeof GlobeBG !== 'undefined') {
      GlobeBG.init();
    }
    if (typeof SpaceEffects !== 'undefined') {
      SpaceEffects.init();
    }
  }

    // ===== Navbar Scroll Effect =====
  function initNavScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // ===== Scroll Reveal =====
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-hidden');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            e.target.classList.add('visible', 'reveal-visible');
          }, i * 100);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => io.observe(el));
  }

  // ===== Ripple Effect =====
  function initRipple() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('.btn, .lang-card, .lesson-card, .option-btn, .filter-chip');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-wave';
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      target.style.position = 'relative';
      target.style.overflow = 'hidden';
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  }

  // ===== Counter Animation =====
  function animateCounter(el) {
    const target = parseInt(el.dataset.count || el.textContent.replace(/\D/g, ''), 10);
    if (!target) return;
    const duration = 2000;
    const start = performance.now();
    const suffix = el.dataset.suffix || '';
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => io.observe(el));
  }

  // ===== Language Detail Page =====
  function renderLanguagePage({ id }) {
    // Use last occurrence to handle potential duplicates
    const langs = LANGUAGES_DATA.filter(l => l.id === id);
    const lang = langs[langs.length - 1] || null;
    if (!lang) {
      // Language not found - show friendly message instead of redirect
      const app = document.getElementById('app');
      app.innerHTML = `
        <div class="container" style="padding-top:60px;text-align:center">
          <button class="back-btn" onclick="Router.navigate('home')">← العودة للرئيسية</button>
          <div style="margin-top:40px">
            <div style="font-size:4rem;margin-bottom:20px">🌍</div>
            <h2 style="margin-bottom:12px">هذه اللغة قيد الإضافة</h2>
            <p style="color:var(--text-muted);margin-bottom:32px">سيتم إضافة محتوى هذه اللغة قريباً. جرب لغة أخرى في الوقت الحالي!</p>
            <button class="btn btn-primary" onclick="Router.navigate('home')">استعرض اللغات المتاحة 🚀</button>
          </div>
        </div>
      `;
      return;
    }

    const progress = ProgressTracker.getModuleProgress(id);
    const diffLabels = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' };

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container">
        <button class="back-btn" onclick="Router.navigate('home')" aria-label="العودة للرئيسية">← العودة للرئيسية</button>
        <div class="lang-detail-hero">
          <div class="lang-detail-header">
            <span class="lang-detail-flag" aria-hidden="true">${lang.flag}</span>
            <div>
              <h2>${lang.name} <span style="font-family:var(--font-en);font-size:1.2rem;color:var(--text-muted)">${lang.nativeName}</span></h2>
              <p>${lang.description}</p>
              <div style="display:flex;gap:12px;align-items:center;margin-top:12px;flex-wrap:wrap">
                <span class="badge badge-${lang.difficulty}">${diffLabels[lang.difficulty]}</span>
                <span style="color:var(--text-muted);font-size:0.85rem">${lang.lessons.length} دروس</span>
              </div>
            </div>
          </div>
          <div style="max-width:400px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.85rem;color:var(--text-muted)">
              <span>التقدم الكلي</span><span>${progress}%</span>
            </div>
            <div class="progress-bar-wrap" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar-fill" style="width:${progress}%;background:${lang.gradient}"></div>
            </div>
          </div>
        </div>

        <h3 style="margin-bottom:20px">الدروس المتاحة</h3>
        <div class="lessons-grid">
          ${lang.lessons.map((lesson, i) => {
            const lp = ProgressTracker.getLessonProgress(id, lesson.id);
            return `
              <article class="lesson-card ${lp.completed ? 'completed' : ''}" role="button" tabindex="0"
                onclick="Router.navigate('lesson/${id}/${lesson.id}')"
                onkeydown="if(event.key==='Enter')Router.navigate('lesson/${id}/${lesson.id}')"
                aria-label="درس ${i + 1}: ${lesson.title}">
                <div class="lesson-number" aria-hidden="true">${lp.completed ? '✓' : i + 1}</div>
                <div class="lesson-info">
                  <h3>${lesson.title}</h3>
                  <div class="lesson-meta">
                    ${lesson.vocabulary.length} مفردة •
                    ${lesson.grammar.length} قاعدة •
                    ${lesson.exercises.length} تمرين
                    ${lp.score !== null ? ` • <span style="color:var(--electric)">${lp.score}%</span>` : ''}
                  </div>
                </div>
                <span style="color:var(--electric);font-size:1.2rem">←</span>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ===== Navbar Hamburger =====
  function initNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });

    // Close on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== Toast Notification =====
  window.showToast = function (msg, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className = `toast ${type}`;
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.classList.remove('show'), 3000);
  };

  // ===== localStorage Warning =====
  function checkStorage() {
    if (!StorageManager.isAvailable()) {
      showToast('⚠️ التخزين المحلي غير متاح - لن يتم حفظ تقدمك', 'warning');
    }
  }

  // ===== Init =====
  function init() {
    initCanvas();
    initNav();
    initNavScroll();
    initScrollReveal();
    initRipple();
    initCounters();
    checkStorage();

    // Init Firebase auth listener
    if (AuthManager.initFirebase) AuthManager.initFirebase();

    AuthUI.init();

    // Register routes
    Router.register('home', () => HomePage.render());
    Router.register('language/:id', renderLanguagePage);
    Router.register('lesson/:langId/:lessonId', LessonPage.render.bind(LessonPage));
    Router.register('quiz/:langId/:lessonId', QuizPage.render.bind(QuizPage));
    Router.register('dashboard', () => DashboardPage.render());
    Router.register('search', () => SearchPage.render());

    Router.init();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
