// Dashboard Page Renderer
const DashboardPage = (() => {
  function render() {
    const stats = ProgressTracker.getOverallStats();
    const streak = ProgressTracker.getStreak();
    const badges = ProgressTracker.getBadges();
    const badgeDefs = ProgressTracker.getAllBadgeDefs();

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="dashboard-page container">
        <div class="section-header">
          <h2>📊 لوحة <span class="gradient-text">التحكم</span></h2>
        </div>

        <!-- Streak -->
        <div class="streak-display" aria-label="سلسلة الأيام المتتالية">
          <span class="streak-fire" aria-hidden="true">🔥</span>
          <div>
            <div class="streak-count" style="font-family:'Space Grotesk',sans-serif">${streak.count}</div>
            <div class="streak-label">يوم متتالي</div>
          </div>
          <div style="margin-right:auto;color:var(--text-sub);font-size:0.9rem">
            ${streak.count === 0 ? 'ابدأ تعلمك اليوم!' : streak.count >= 7 ? 'أسبوع كامل! رائع 🌟' : 'استمر في التعلم يومياً!'}
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="stats-grid" role="list">
          <div class="stat-card" role="listitem">
            <div class="stat-value" style="font-family:'Space Grotesk',sans-serif">${stats.totalCompleted}</div>
            <div class="stat-label">درس مكتمل</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-value" style="font-family:'Space Grotesk',sans-serif">${stats.averageScore}%</div>
            <div class="stat-label">متوسط الدرجات</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-value" style="font-family:'Space Grotesk',sans-serif">${stats.languagesStarted}</div>
            <div class="stat-label">لغة بدأتها</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-value" style="font-family:'Space Grotesk',sans-serif">${badges.length}</div>
            <div class="stat-label">شارة مكتسبة</div>
          </div>
        </div>

        <!-- Language Progress -->
        <div style="margin-bottom:40px">
          <h3 style="margin-bottom:20px">تقدمك في اللغات</h3>
          ${LANGUAGES_DATA.map(lang => _renderLangProgress(lang)).join('')}
        </div>

        <!-- Badges -->
        <div>
          <h3 style="margin-bottom:20px">🏅 الشارات والإنجازات</h3>
          <div class="badges-grid" role="list">
            ${badgeDefs.map(badge => `
              <div class="achievement-badge ${badges.includes(badge.id) ? 'earned' : ''}" role="listitem" aria-label="${badge.label} ${badges.includes(badge.id) ? '(مكتسبة)' : '(غير مكتسبة)'}">
                <span class="badge-icon" aria-hidden="true">${badge.icon}</span>
                <span class="badge-name">${badge.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Animate progress bars
    setTimeout(() => {
      document.querySelectorAll('.progress-bar-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = w; }, 50);
      });
    }, 100);
  }

  function _renderLangProgress(lang) {
    const progress = ProgressTracker.getModuleProgress(lang.id);
    const diffLabels = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' };
    const completedLessons = lang.lessons.filter(l => {
      const lp = ProgressTracker.getLessonProgress(lang.id, l.id);
      return lp.completed;
    }).length;

    return `
      <div class="lang-progress-item" role="article" aria-label="تقدم ${lang.name}">
        <div class="lang-progress-header">
          <div class="lang-progress-name">
            <span aria-hidden="true">${lang.flag}</span>
            <span>${lang.name}</span>
            <span class="badge badge-${lang.difficulty}">${diffLabels[lang.difficulty]}</span>
          </div>
          <span class="lang-progress-pct">${completedLessons}/${lang.lessons.length} دروس • ${progress}%</span>
        </div>
        <div class="progress-bar-wrap" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100" aria-label="تقدم ${lang.name}">
          <div class="progress-bar-fill" style="width:${progress}%;background:${lang.gradient}"></div>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
          ${lang.lessons.map(lesson => {
            const lp = ProgressTracker.getLessonProgress(lang.id, lesson.id);
            return `<button class="btn btn-secondary" style="padding:6px 14px;font-size:0.78rem;${lp.completed ? 'border-color:rgba(16,185,129,0.4);color:var(--emerald)' : ''}"
              onclick="Router.navigate('lesson/${lang.id}/${lesson.id}')">
              ${lp.completed ? '✅' : '📖'} ${lesson.title}
              ${lp.score !== null ? `<span style="margin-right:4px;opacity:0.7">(${lp.score}%)</span>` : ''}
            </button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  return { render };
})();
