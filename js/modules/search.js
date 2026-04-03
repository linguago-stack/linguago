// Search Module - real-time vocabulary search across all languages
const SearchModule = (() => {
  function search(query, difficultyFilter) {
    if (!query || query.trim().length === 0) return [];
    const q = query.trim().toLowerCase();
    const results = [];

    LANGUAGES_DATA.forEach(lang => {
      if (difficultyFilter && difficultyFilter !== 'all' && lang.difficulty !== difficultyFilter) return;
      lang.lessons.forEach(lesson => {
        lesson.vocabulary.forEach(word => {
          if (
            word.word.toLowerCase().includes(q) ||
            word.translation.toLowerCase().includes(q) ||
            word.example.toLowerCase().includes(q)
          ) {
            results.push({
              word: word.word,
              translation: word.translation,
              phonetic: word.phonetic,
              example: word.example,
              exampleTranslation: word.exampleTranslation,
              langId: lang.id,
              langName: lang.name,
              langFlag: lang.flag,
              lessonId: lesson.id,
              lessonTitle: lesson.title
            });
          }
        });
      });
    });

    return results;
  }

  function filterByDifficulty(difficulty) {
    if (difficulty === 'all') return LANGUAGES_DATA;
    return LANGUAGES_DATA.filter(l => l.difficulty === difficulty);
  }

  return { search, filterByDifficulty };
})();
