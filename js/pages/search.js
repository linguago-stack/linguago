// Search Page Renderer
const SearchPage = (() => {
  let _currentFilter = 'all';
  let _debounceTimer = null;

  function render(params) {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="search-page container">
        <div class="search-hero">
          <h2>🔍 البحث في <span class="gradient-text">المفردات</span></h2>
          <p>ابحث عن أي كلمة في جميع اللغات المتاحة</p>
        </div>

        <div class="search-wrap">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <input class="search-input" id="search-input" type="search"
            placeholder="ابحث عن كلمة بالعربية أو بأي لغة..."
            aria-label="حقل البحث"
            autocomplete="off" />
        </div>

        <div class="filter-chips" role="group" aria-label="تصفية حسب المستوى">
          <button class="filter-chip active" onclick="SearchPage.setFilter('all',this)" aria-pressed="true">الكل</button>
          <button class="filter-chip" onclick="SearchPage.setFilter('beginner',this)" aria-pressed="false">مبتدئ 🟢</button>
          <button class="filter-chip" onclick="SearchPage.setFilter('intermediate',this)" aria-pressed="false">متوسط 🟡</button>
          <button class="filter-chip" onclick="SearchPage.setFilter('advanced',this)" aria-pressed="false">متقدم 🔴</button>
        </div>

        <div id="search-results" aria-live="polite" aria-label="نتائج البحث">
          <div class="no-results">
            <div class="no-results-icon">🔍</div>
            <p>اكتب كلمة للبحث عنها</p>
          </div>
        </div>
      </div>
    `;

    const input = document.getElementById('search-input');
    input.addEventListener('input', () => {
      clearTimeout(_debounceTimer);
      _debounceTimer = setTimeout(() => _doSearch(input.value), 200);
    });
    input.focus();
  }

  function setFilter(filter, btn) {
    _currentFilter = filter;
    document.querySelectorAll('.filter-chip').forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed','false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed','true');
    const input = document.getElementById('search-input');
    if (input) _doSearch(input.value);
  }

  function _doSearch(query) {
    const container = document.getElementById('search-results');
    if (!container) return;

    if (!query || query.trim().length === 0) {
      container.innerHTML = `<div class="no-results"><div class="no-results-icon">🔍</div><p>اكتب كلمة للبحث عنها</p></div>`;
      return;
    }

    const results = SearchModule.search(query, _currentFilter);

    if (results.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">😕</div>
          <p>لا توجد نتائج لـ "<strong>${query}</strong>"</p>
          <p style="margin-top:8px;font-size:0.85rem">جرب البحث بكلمة مختلفة أو تغيير الفلتر</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:16px">وجدنا ${results.length} نتيجة</p>
      <div class="search-results-grid">
        ${results.map(r => _renderResult(r)).join('')}
      </div>
    `;
  }

  function _renderResult(r) {
    return `
      <article class="search-result-card" role="button" tabindex="0"
        onclick="Router.navigate('lesson/${r.langId}/${r.lessonId}')"
        onkeydown="if(event.key==='Enter')Router.navigate('lesson/${r.langId}/${r.lessonId}')"
        aria-label="${r.word} - ${r.translation}">
        <span style="font-size:1.8rem" aria-hidden="true">${r.langFlag}</span>
        <div>
          <div class="result-word">${r.word}</div>
          <div class="result-translation">${r.translation}</div>
          <div class="result-lang">${r.langName} • ${r.lessonTitle}</div>
        </div>
        <span style="margin-right:auto;color:var(--electric);font-size:0.8rem">←</span>
      </article>
    `;
  }

  return { render, setFilter };
})();
