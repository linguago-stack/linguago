// ProgressTracker - tracks user learning progress
const ProgressTracker = (() => {
  const PROGRESS_KEY = 'progress';
  const STREAK_KEY   = 'streak';
  const BADGES_KEY   = 'badges';

  const BADGE_DEFS = [
    { id: 'first-lesson',   label: 'أول درس',        icon: '🎯', condition: (s) => s.totalCompleted >= 1 },
    { id: 'five-lessons',   label: 'خمسة دروس',      icon: '⭐', condition: (s) => s.totalCompleted >= 5 },
    { id: 'ten-lessons',    label: 'عشرة دروس',      icon: '🏆', condition: (s) => s.totalCompleted >= 10 },
    { id: 'perfect-score',  label: 'علامة كاملة',    icon: '💯', condition: (s) => s.hasPerfectScore },
    { id: 'three-day-streak', label: 'ثلاثة أيام',   icon: '🔥', condition: (s) => s.streak >= 3 },
    { id: 'week-streak',    label: 'أسبوع كامل',     icon: '🌟', condition: (s) => s.streak >= 7 },
    { id: 'multilingual',   label: 'متعدد اللغات',   icon: '🌍', condition: (s) => s.languagesStarted >= 2 },
    { id: 'completionist',  label: 'مكتمل',          icon: '👑', condition: (s) => s.totalCompleted >= 12 },
  ];

  function _getProgress() {
    return StorageManager.load(PROGRESS_KEY) || {};
  }

  function _saveProgress(data) {
    StorageManager.save(PROGRESS_KEY, data);
  }

  function markLessonComplete(langId, lessonId, score) {
    const progress = _getProgress();
    if (!progress[langId]) progress[langId] = {};
    progress[langId][lessonId] = {
      completed: true,
      score: score,
      date: new Date().toISOString().split('T')[0]
    };
    _saveProgress(progress);
    updateStreak();
    checkBadges();
  }

  function getLessonProgress(langId, lessonId) {
    const progress = _getProgress();
    return (progress[langId] && progress[langId][lessonId]) || { completed: false, score: null, date: null };
  }

  function getModuleProgress(langId) {
    const lang = LANGUAGES_DATA.find(l => l.id === langId);
    if (!lang || !lang.lessons.length) return 0;
    const progress = _getProgress();
    const langProgress = progress[langId] || {};
    const completed = lang.lessons.filter(l => langProgress[l.id] && langProgress[l.id].completed).length;
    return Math.round((completed / lang.lessons.length) * 100);
  }

  function getOverallStats() {
    const progress = _getProgress();
    let totalCompleted = 0;
    let totalScore = 0;
    let scoreCount = 0;
    let hasPerfectScore = false;
    let languagesStarted = 0;

    LANGUAGES_DATA.forEach(lang => {
      const langProgress = progress[lang.id] || {};
      const langLessons = Object.values(langProgress);
      if (langLessons.length > 0) languagesStarted++;
      langLessons.forEach(lp => {
        if (lp.completed) {
          totalCompleted++;
          if (lp.score !== null) {
            totalScore += lp.score;
            scoreCount++;
            if (lp.score === 100) hasPerfectScore = true;
          }
        }
      });
    });

    const streak = getStreak();
    return {
      totalCompleted,
      averageScore: scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0,
      hasPerfectScore,
      languagesStarted,
      streak: streak.count,
      badges: getBadges()
    };
  }

  function getStreak() {
    return StorageManager.load(STREAK_KEY) || { lastDate: null, count: 0 };
  }

  function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    const streak = getStreak();

    if (streak.lastDate === today) return; // already updated today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (streak.lastDate === yesterdayStr) {
      streak.count += 1;
    } else {
      streak.count = 1;
    }
    streak.lastDate = today;
    StorageManager.save(STREAK_KEY, streak);
  }

  function getBadges() {
    return StorageManager.load(BADGES_KEY) || [];
  }

  function checkBadges() {
    const stats = getOverallStats();
    const earned = getBadges();
    let changed = false;

    BADGE_DEFS.forEach(badge => {
      if (!earned.includes(badge.id) && badge.condition(stats)) {
        earned.push(badge.id);
        changed = true;
      }
    });

    if (changed) StorageManager.save(BADGES_KEY, earned);
    return earned;
  }

  function getAllBadgeDefs() { return BADGE_DEFS; }

  return {
    markLessonComplete,
    getLessonProgress,
    getModuleProgress,
    getOverallStats,
    updateStreak,
    getStreak,
    checkBadges,
    getBadges,
    getAllBadgeDefs
  };
})();
