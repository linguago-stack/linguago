// Home Page Renderer
const HomePage = (() => {
  function render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="hero" aria-label="الصفحة الرئيسية">
        <div class="hero-orb hero-orb-1"></div>
        <div class="hero-orb hero-orb-2"></div>
        <div class="hero-orb hero-orb-3"></div>
        <div class="hero-eyebrow">
          <span class="hero-eyebrow-dot"></span>
          تعلم اللغات بطريقة ذكية ✨
        </div>
        <h1>تحدث مع العالم<br><span class="gradient-text">بلغته</span></h1>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="Router.navigate('language/en')">ابدأ التعلم الآن 🚀</button>
          <button class="btn btn-secondary" onclick="Router.navigate('dashboard')">لوحة التحكم 📊</button>
        </div>
      </section>

      <section class="languages-section container" aria-label="اللغات المتاحة">
        <div class="section-header">
          <div>
            <div class="section-label">اختر لغتك</div>
            <h2>ابدأ رحلتك <span class="gradient-text">اللغوية</span></h2>
          </div>
          <span style="color:var(--text-muted);font-size:0.85rem;font-weight:600">${LANGUAGES_DATA.length} لغات متاحة</span>
        </div>
        <div class="languages-grid" id="languages-grid">
          ${LANGUAGES_DATA.map(lang => _renderLangCard(lang)).join('')}
        </div>
      </section>
    `;
  }

  function _renderLangCard(lang) {
    const progress = ProgressTracker.getModuleProgress(lang.id);
    const diffLabels = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' };
    return `
      <article class="lang-card" role="button" tabindex="0"
        style="--card-color: ${lang.gradient}"
        onclick="Router.navigate('language/${lang.id}')"
        onkeydown="if(event.key==='Enter'||event.key===' ')Router.navigate('language/${lang.id}')"
        aria-label="تعلم ${lang.name}">
        <div class="lang-card-accent"></div>
        <div class="lang-card-header">
          <span class="lang-flag" aria-hidden="true">${lang.flag}</span>
          <div class="lang-info">
            <h3>${lang.name}</h3>
            <div class="lang-native">${lang.nativeName}</div>
          </div>
        </div>
        <p class="lang-description">${lang.description}</p>
        <div class="progress-bar-wrap" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100" aria-label="تقدمك في ${lang.name}">
          <div class="progress-bar-fill" style="width:${progress}%;background:${lang.gradient}"></div>
        </div>
        <div class="lang-card-footer">
          <span class="badge badge-${lang.difficulty}">${diffLabels[lang.difficulty]}</span>
          <span class="lang-progress-text">${progress}%</span>
          <span class="lang-arrow">←</span>
        </div>
      </article>
    `;
  }

  return { render };
})();
