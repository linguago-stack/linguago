// Quiz Engine
const QuizPage = (() => {
  let _state = { questions: [], current: 0, correct: 0, answers: [], langId: null, lessonId: null };

  function render({ langId, lessonId }) {
    const lang = LANGUAGES_DATA.find(l => l.id === langId);
    if (!lang) { Router.navigate('home'); return; }
    const lesson = lang.lessons.find(l => l.id === lessonId);
    if (!lesson) { Router.navigate('language/' + langId); return; }

    // Build quiz questions from exercises + extra vocab questions
    const questions = _buildQuestions(lesson, lang);
    _state = { questions, current: 0, correct: 0, answers: [], langId, lessonId };

    _renderQuestion();
  }

  function _buildQuestions(lesson, lang) {
    const qs = [...lesson.exercises.map(ex => ({ ...ex, source: 'exercise' }))];

    // Add extra vocab questions if less than 5
    if (qs.length < 5) {
      lesson.vocabulary.slice(0, 10).forEach(word => {
        const wrongOptions = lesson.vocabulary
          .filter(w => w.word !== word.word)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.translation);
        qs.push({
          type: 'multiple-choice',
          question: `ما معنى كلمة "${word.word}"؟`,
          options: [...wrongOptions, word.translation].sort(() => Math.random() - 0.5),
          answer: word.translation,
          explanation: `"${word.word}" تعني "${word.translation}" بالعربية.`,
          source: 'vocab'
        });
      });
    }

    return qs.slice(0, Math.max(5, lesson.exercises.length)).sort(() => Math.random() - 0.5);
  }

  function _renderQuestion() {
    const app = document.getElementById('app');
    const { questions, current, langId, lessonId } = _state;
    const lang = LANGUAGES_DATA.find(l => l.id === langId);
    const lesson = lang.lessons.find(l => l.id === lessonId);

    if (current >= questions.length) {
      _renderResults();
      return;
    }

    const q = questions[current];
    const progress = Math.round((current / questions.length) * 100);

    app.innerHTML = `
      <div class="quiz-page container">
        <button class="back-btn" onclick="Router.navigate('lesson/${langId}/${lessonId}')" aria-label="العودة للدرس">← العودة للدرس</button>
        <div class="quiz-header">
          <h2>${lang.flag} اختبار: ${lesson.title}</h2>
          <div class="quiz-progress-info">
            <span>السؤال ${current + 1} من ${questions.length}</span>
            <span>${_state.correct} إجابة صحيحة</span>
          </div>
          <div class="progress-bar-wrap" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar-fill" style="width:${progress}%"></div>
          </div>
        </div>
        <div id="question-area">
          ${_renderQuestionCard(q, current)}
        </div>
      </div>
    `;
  }

  function _renderQuestionCard(q, index) {
    if (q.type === 'multiple-choice') return _renderMCQuestion(q, index);
    if (q.type === 'fill-blank') return _renderFillQuestion(q, index);
    if (q.type === 'matching') return _renderMatchQuestion(q, index);
    return '';
  }

  function _renderMCQuestion(q, index) {
    return `
      <div class="quiz-question-card">
        <div class="question-type-badge">اختيار من متعدد</div>
        <div class="exercise-question">${q.question}</div>
        <div class="options-grid">
          ${q.options.map(opt => `
            <button class="option-btn" onclick="QuizPage.submitMC(this,'${opt.replace(/'/g,"\\'")}','${q.answer.replace(/'/g,"\\'")}','${q.explanation.replace(/'/g,"\\'")}')">
              ${opt}
            </button>
          `).join('')}
        </div>
        <div class="feedback-box" id="quiz-feedback"></div>
        <div class="quiz-actions">
          <button class="btn btn-primary" id="next-btn" style="display:none" onclick="QuizPage.nextQuestion()">
            ${_state.current + 1 < _state.questions.length ? 'السؤال التالي ←' : 'عرض النتائج 🏆'}
          </button>
        </div>
      </div>
    `;
  }

  function _renderFillQuestion(q, index) {
    return `
      <div class="quiz-question-card">
        <div class="question-type-badge">أكمل الفراغ</div>
        <div class="exercise-question">${q.question}</div>
        <input class="fill-blank-input" id="quiz-fill-input" type="text" placeholder="اكتب إجابتك..." aria-label="إجابتك" />
        <div class="feedback-box" id="quiz-feedback"></div>
        <div class="quiz-actions">
          <button class="btn btn-primary" id="check-fill-btn" onclick="QuizPage.submitFill('${q.answer.replace(/'/g,"\\'")}','${q.explanation.replace(/'/g,"\\'")}')">تحقق ✓</button>
          <button class="btn btn-primary" id="next-btn" style="display:none" onclick="QuizPage.nextQuestion()">
            ${_state.current + 1 < _state.questions.length ? 'السؤال التالي ←' : 'عرض النتائج 🏆'}
          </button>
        </div>
      </div>
    `;
  }

  function _renderMatchQuestion(q, index) {
    // For quiz, convert matching to MC
    const pairs = q.pairs || [];
    if (pairs.length === 0) { nextQuestion(); return ''; }
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    const wrongOptions = pairs.filter(p => p[1] !== pair[1]).map(p => p[1]);
    const options = [...wrongOptions.slice(0, 3), pair[1]].sort(() => Math.random() - 0.5);
    return `
      <div class="quiz-question-card">
        <div class="question-type-badge">مطابقة</div>
        <div class="exercise-question">ما معنى "${pair[0]}"؟</div>
        <div class="options-grid">
          ${options.map(opt => `
            <button class="option-btn" onclick="QuizPage.submitMC(this,'${opt.replace(/'/g,"\\'")}','${pair[1].replace(/'/g,"\\'")}','${(q.explanation||'').replace(/'/g,"\\'")}')">
              ${opt}
            </button>
          `).join('')}
        </div>
        <div class="feedback-box" id="quiz-feedback"></div>
        <div class="quiz-actions">
          <button class="btn btn-primary" id="next-btn" style="display:none" onclick="QuizPage.nextQuestion()">
            ${_state.current + 1 < _state.questions.length ? 'السؤال التالي ←' : 'عرض النتائج 🏆'}
          </button>
        </div>
      </div>
    `;
  }

  function submitMC(btn, selected, correct, explanation) {
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
    const fb = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('next-btn');
    if (selected === correct) {
      btn.classList.add('correct');
      _state.correct++;
      fb.className = 'feedback-box show correct';
      fb.textContent = '✅ إجابة صحيحة!';
    } else {
      btn.classList.add('wrong');
      fb.className = 'feedback-box show wrong';
      fb.innerHTML = `❌ الإجابة الصحيحة: <strong>${correct}</strong><br><small>${explanation}</small>`;
      document.querySelectorAll('.option-btn').forEach(b => { if (b.textContent.trim() === correct) b.classList.add('correct'); });
    }
    _state.answers.push({ correct: selected === correct });
    if (nextBtn) nextBtn.style.display = 'inline-flex';
  }

  function submitFill(correct, explanation) {
    const input = document.getElementById('quiz-fill-input');
    const fb = document.getElementById('quiz-feedback');
    const checkBtn = document.getElementById('check-fill-btn');
    const nextBtn = document.getElementById('next-btn');
    if (!input) return;
    input.disabled = true;
    if (checkBtn) checkBtn.style.display = 'none';
    const val = input.value.trim().toLowerCase();
    if (val === correct.toLowerCase()) {
      input.classList.add('correct');
      _state.correct++;
      fb.className = 'feedback-box show correct';
      fb.textContent = '✅ إجابة صحيحة!';
    } else {
      input.classList.add('wrong');
      fb.className = 'feedback-box show wrong';
      fb.innerHTML = `❌ الإجابة الصحيحة: <strong>${correct}</strong><br><small>${explanation}</small>`;
    }
    _state.answers.push({ correct: val === correct.toLowerCase() });
    if (nextBtn) nextBtn.style.display = 'inline-flex';
  }

  function nextQuestion() {
    _state.current++;
    _renderQuestion();
  }

  function _renderResults() {
    const { questions, correct, langId, lessonId } = _state;
    const total = questions.length;
    const score = Math.round((correct / total) * 100);
    const deg = Math.round((score / 100) * 360);

    // Save progress
    ProgressTracker.markLessonComplete(langId, lessonId, score);

    const lang = LANGUAGES_DATA.find(l => l.id === langId);
    const lesson = lang.lessons.find(l => l.id === lessonId);
    const lessonIndex = lang.lessons.indexOf(lesson);
    const nextLesson = lang.lessons[lessonIndex + 1];

    let message, emoji;
    if (score >= 90) { message = 'ممتاز! أداء رائع جداً'; emoji = '🏆'; }
    else if (score >= 70) { message = 'جيد جداً! استمر في التعلم'; emoji = '⭐'; }
    else if (score >= 60) { message = 'جيد! يمكنك التحسن أكثر'; emoji = '👍'; }
    else { message = 'تحتاج لمراجعة الدرس مرة أخرى'; emoji = '📚'; }

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="quiz-results container">
        <div class="result-score-circle" style="--score-deg:${deg}deg">
          <div class="result-score-value">${score}%</div>
        </div>
        <div class="result-message">${emoji} ${message}</div>
        <p>${correct} إجابة صحيحة من ${total} سؤال</p>
        ${score < 60 ? '<div style="margin:16px 0;padding:16px;background:rgba(244,63,94,0.07);border:1px solid rgba(244,63,94,0.2);border-radius:12px;color:var(--rose)">💡 ننصحك بمراجعة الدرس مرة أخرى لتحسين نتيجتك</div>' : ''}
        <div class="result-actions">
          <button class="btn btn-secondary" onclick="Router.navigate('lesson/${langId}/${lessonId}')">إعادة الدرس 🔄</button>
          ${nextLesson ? `<button class="btn btn-primary" onclick="Router.navigate('lesson/${langId}/${nextLesson.id}')">الدرس التالي ←</button>` : ''}
          <button class="btn btn-success" onclick="Router.navigate('language/${langId}')">العودة للغة ${lang.flag}</button>
        </div>
      </div>
    `;
  }

  // Public API for score calculation (used in tests)
  function calculateScore(correct, total) {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
  }

  function submitAnswer(exercise, userAnswer) {
    if (!exercise || !exercise.answer) return false;
    const correct = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
    return correct.some(a => a.toLowerCase().trim() === userAnswer.toLowerCase().trim());
  }

  return { render, submitMC, submitFill, nextQuestion, calculateScore, submitAnswer };
})();
