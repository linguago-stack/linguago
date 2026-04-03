// Lesson Page Renderer
const LessonPage = (() => {
  let _seenCards = new Set();
  let _totalCards = 0;

  function render({ langId, lessonId }) {
    // Use last occurrence to handle potential duplicates
    const langs = LANGUAGES_DATA.filter(l => l.id === langId);
    const lang = langs[langs.length - 1] || null;
    if (!lang) {
      const app = document.getElementById('app');
      app.innerHTML = `
        <div class="container" style="padding-top:60px;text-align:center">
          <button class="back-btn" onclick="Router.navigate('home')">← العودة للرئيسية</button>
          <div style="margin-top:40px">
            <div style="font-size:4rem;margin-bottom:20px">📚</div>
            <h2 style="margin-bottom:12px">هذه اللغة قيد الإضافة</h2>
            <p style="color:var(--text-muted);margin-bottom:32px">سيتم إضافة محتوى هذه اللغة قريباً!</p>
            <button class="btn btn-primary" onclick="Router.navigate('home')">استعرض اللغات المتاحة 🚀</button>
          </div>
        </div>
      `;
      return;
    }
    const lesson = lang.lessons.find(l => l.id === lessonId);
    if (!lesson) { Router.navigate('language/' + langId); return; }

    _seenCards = new Set();
    _totalCards = lesson.vocabulary.length;

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="lesson-page container">
        <button class="back-btn" onclick="Router.navigate('language/${langId}')" aria-label="العودة">← العودة إلى ${lang.name}</button>
        <div class="lesson-header">
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
            <div style="flex:1">
              <h2>${lang.flag} ${lesson.title}</h2>
              <p>${lesson.description}</p>
            </div>
            <button class="tts-lang-btn" onclick="LessonPage.speakIntro('${langId}')" title="استمع لمقدمة اللغة" aria-label="استمع للغة">
              🔊 <span>استمع</span>
            </button>
          </div>
        </div>

        <div class="lesson-tabs" role="tablist">
          <button class="tab-btn active" role="tab" aria-selected="true" onclick="switchTab('vocab',this)">📚 المفردات (${lesson.vocabulary.length})</button>
          <button class="tab-btn" role="tab" aria-selected="false" onclick="switchTab('grammar',this)">📖 القواعد</button>
          <button class="tab-btn" role="tab" aria-selected="false" onclick="switchTab('exercises',this)" id="exercises-tab">✏️ التمارين</button>
        </div>

        <div id="tab-vocab" class="tab-content active">
          <p class="vocab-counter" id="vocab-counter">اضغط على البطاقة لترى الترجمة • شاهدت <span id="seen-count">0</span>/${_totalCards}</p>
          <div class="vocab-grid" id="vocab-grid">
            ${lesson.vocabulary.map((w, i) => _renderVocabCard(w, i)).join('')}
          </div>
          <div class="vocab-actions">
            <button class="btn btn-primary" id="go-exercises-btn" disabled onclick="switchTab('exercises', document.getElementById('exercises-tab'))">
              انتقل للتمارين ✏️
            </button>
          </div>
        </div>

        <div id="tab-grammar" class="tab-content">
          ${lesson.grammar.map(g => `
            <div class="grammar-card">
              <div class="grammar-title">${g.title}</div>
              <p class="grammar-explanation">${g.explanation}</p>
              <div class="grammar-examples">
                ${g.examples.map(ex => `<div class="grammar-example">${ex}</div>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div id="tab-exercises" class="tab-content">
          ${_renderExercises(lesson.exercises, langId, lessonId)}
        </div>
      </div>
    `;

    // Attach flip handlers
    document.querySelectorAll('.vocab-card').forEach((card, i) => {
      card.addEventListener('click', () => _flipCard(card, i));
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') _flipCard(card, i); });
    });

    // Attach TTS handlers - separate from flip to avoid conflicts
    document.querySelectorAll('.tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        const word = btn.getAttribute('data-word');
        if (word) speak(word);
      });
    });
  }

  function _renderVocabCard(word, index) {
    const safeWord = word.word.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    return `
      <div class="vocab-card" tabindex="0" role="button" aria-label="بطاقة: ${word.word}" data-index="${index}">
        <div class="vocab-card-inner">
          <div class="vocab-card-front">
            <button class="tts-btn" data-word="${word.word.replace(/"/g,'&quot;')}" aria-label="استمع للنطق" title="استمع 🔊">🔊</button>
            <div class="vocab-word">${word.word}</div>
            <div class="vocab-phonetic">${word.phonetic}</div>
            <div class="flip-hint">اضغط للترجمة 👆</div>
          </div>
          <div class="vocab-card-back">
            <div class="vocab-translation">${word.translation}</div>
            <div class="vocab-example">${word.example}</div>
            <div class="vocab-example" style="color:var(--text-muted)">${word.exampleTranslation}</div>
          </div>
        </div>
      </div>
    `;
  }

  function _flipCard(card, index) {
    card.classList.toggle('flipped');
    if (card.classList.contains('flipped')) {
      _seenCards.add(index);
      document.getElementById('seen-count').textContent = _seenCards.size;
      if (_seenCards.size >= _totalCards) {
        const btn = document.getElementById('go-exercises-btn');
        if (btn) btn.disabled = false;
      }
      // Auto-play TTS when card flips
      const wordEl = card.querySelector('.vocab-word');
      if (wordEl) {
        const word = wordEl.textContent.trim();
        if (word) {
          // Simple direct speak - most reliable
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(word);
            u.volume = 1;
            u.rate = 0.85;
            window.speechSynthesis.speak(u);
          } catch(e) {}
        }
      }
    }
  }

  function _renderExercises(exercises, langId, lessonId) {
    if (!exercises || exercises.length === 0) return '<p style="color:var(--text-muted);text-align:center;padding:40px">لا توجد تمارين لهذا الدرس</p>';
    return `
      <div id="exercises-container">
        ${exercises.map((ex, i) => _renderExercise(ex, i)).join('')}
        <div style="text-align:center;margin-top:32px">
          <button class="btn btn-success" onclick="LessonPage.completeLesson('${langId}','${lessonId}')">
            إنهاء الدرس والانتقال للاختبار 🎯
          </button>
        </div>
      </div>
    `;
  }

  function _renderExercise(ex, index) {
    if (ex.type === 'multiple-choice') return _renderMC(ex, index);
    if (ex.type === 'fill-blank') return _renderFillBlank(ex, index);
    if (ex.type === 'matching') return _renderMatching(ex, index);
    return '';
  }

  function _renderMC(ex, index) {
    return `
      <div class="exercise-card" id="ex-${index}">
        <div class="question-type-badge">اختيار من متعدد</div>
        <div class="exercise-question">${index + 1}. ${ex.question}</div>
        <div class="options-grid">
          ${ex.options.map(opt => `
            <button class="option-btn" onclick="LessonPage.checkMC(this,'${opt.replace(/'/g,"\\'")}','${ex.answer.replace(/'/g,"\\'")}','ex-fb-${index}')">
              ${opt}
            </button>
          `).join('')}
        </div>
        <div class="feedback-box" id="ex-fb-${index}"></div>
      </div>
    `;
  }

  function _renderFillBlank(ex, index) {
    return `
      <div class="exercise-card" id="ex-${index}">
        <div class="question-type-badge">أكمل الفراغ</div>
        <div class="exercise-question">${index + 1}. ${ex.question}</div>
        <input class="fill-blank-input" id="fb-input-${index}" type="text" placeholder="اكتب إجابتك هنا..." aria-label="إجابة السؤال ${index + 1}" />
        <div style="margin-top:12px">
          <button class="btn btn-primary" onclick="LessonPage.checkFillBlank(${index},'${ex.answer.replace(/'/g,"\\'")}','ex-fb-${index}')">تحقق ✓</button>
        </div>
        <div class="feedback-box" id="ex-fb-${index}"></div>
      </div>
    `;
  }

  function _renderMatching(ex, index) {
    const leftItems = ex.pairs.map(p => p[0]);
    const rightItems = [...ex.pairs.map(p => p[1])].sort(() => Math.random() - 0.5);
    return `
      <div class="exercise-card" id="ex-${index}">
        <div class="question-type-badge">مطابقة</div>
        <div class="exercise-question">${index + 1}. ${ex.question}</div>
        <div class="matching-grid">
          <div>
            ${leftItems.map((item, i) => `<div class="match-item" id="left-${index}-${i}" onclick="LessonPage.selectMatch('left','${index}','${i}','${item.replace(/'/g,"\\'")}',this)">${item}</div>`).join('')}
          </div>
          <div>
            ${rightItems.map((item, i) => `<div class="match-item" id="right-${index}-${i}" onclick="LessonPage.selectMatch('right','${index}','${i}','${item.replace(/'/g,"\\'")}',this)">${item}</div>`).join('')}
          </div>
        </div>
        <div class="feedback-box" id="ex-fb-${index}"></div>
      </div>
    `;
  }

  // Exercise interaction state
  const _matchState = {};

  function checkMC(btn, selected, correct, fbId) {
    const card = btn.closest('.exercise-card');
    card.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
    const fb = document.getElementById(fbId);
    if (selected === correct) {
      btn.classList.add('correct');
      fb.className = 'feedback-box show correct';
      fb.textContent = '✅ إجابة صحيحة!';
    } else {
      btn.classList.add('wrong');
      fb.className = 'feedback-box show wrong';
      fb.textContent = `❌ الإجابة الصحيحة: ${correct}`;
      card.querySelectorAll('.option-btn').forEach(b => { if (b.textContent.trim() === correct) b.classList.add('correct'); });
    }
  }

  function checkFillBlank(index, correct, fbId) {
    const input = document.getElementById(`fb-input-${index}`);
    const fb = document.getElementById(fbId);
    const val = input.value.trim().toLowerCase();
    input.disabled = true;
    if (val === correct.toLowerCase()) {
      input.classList.add('correct');
      fb.className = 'feedback-box show correct';
      fb.textContent = '✅ إجابة صحيحة!';
    } else {
      input.classList.add('wrong');
      fb.className = 'feedback-box show wrong';
      fb.textContent = `❌ الإجابة الصحيحة: ${correct}`;
    }
  }

  function selectMatch(side, exIndex, itemIndex, value, el) {
    const key = `ex-${exIndex}`;
    if (!_matchState[key]) _matchState[key] = { left: null, right: null };
    const state = _matchState[key];

    if (el.classList.contains('matched')) return;

    // Deselect same side
    if (state[side]) {
      const prev = document.getElementById(`${side}-${exIndex}-${state[side].index}`);
      if (prev) prev.classList.remove('selected');
    }
    state[side] = { index: itemIndex, value };
    el.classList.add('selected');

    if (state.left && state.right) {
      // Find the correct pair
      const lang = LANGUAGES_DATA.find(l => l.lessons.some(ls => ls.exercises.some(e => e.type === 'matching')));
      // Simple check: left value should pair with right value
      const leftEl = document.getElementById(`left-${exIndex}-${state.left.index}`);
      const rightEl = document.getElementById(`right-${exIndex}-${state.right.index}`);

      // We check by looking at the original pairs data
      const exCard = document.getElementById(`ex-${exIndex}`);
      const leftItems = Array.from(exCard.querySelectorAll('#left-' + exIndex + '-0, [id^="left-' + exIndex + '-"]')).map(e => e.textContent.trim());

      // Find if this left-right pair is valid
      let isCorrect = false;
      // We'll use a data attribute approach - store pairs in the DOM
      const allLeftEls = exCard.querySelectorAll(`[id^="left-${exIndex}-"]`);
      const allRightEls = exCard.querySelectorAll(`[id^="right-${exIndex}-"]`);

      // Re-derive pairs from the exercise data stored in onclick
      // Simple approach: check if left value's translation matches right value
      // We'll mark as correct if they appear together in any language's vocabulary
      let foundMatch = false;
      LANGUAGES_DATA.forEach(l => l.lessons.forEach(ls => ls.exercises.forEach(ex => {
        if (ex.type === 'matching' && ex.pairs) {
          ex.pairs.forEach(pair => {
            if (pair[0] === state.left.value && pair[1] === state.right.value) foundMatch = true;
            if (pair[1] === state.left.value && pair[0] === state.right.value) foundMatch = true;
          });
        }
      })));

      if (foundMatch) {
        leftEl.classList.remove('selected'); leftEl.classList.add('matched');
        rightEl.classList.remove('selected'); rightEl.classList.add('matched');
      } else {
        leftEl.classList.add('wrong'); rightEl.classList.add('wrong');
        setTimeout(() => {
          leftEl.classList.remove('wrong', 'selected');
          rightEl.classList.remove('wrong', 'selected');
        }, 800);
      }
      state.left = null; state.right = null;
    }
  }

  function completeLesson(langId, lessonId) {
    Router.navigate(`quiz/${langId}/${lessonId}`);
  }

  // ── Text-to-Speech ──
  const TTS_LANG_MAP = {
    en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES', it:'it-IT',
    pt:'pt-BR', ru:'ru-RU', zh:'zh-CN', ja:'ja-JP', ko:'ko-KR',
    ar:'ar-SA', tr:'tr-TR', hi:'hi-IN', nl:'nl-NL', sv:'sv-SE',
    pl:'pl-PL', uk:'uk-UA', fa:'fa-IR', id:'id-ID', vi:'vi-VN',
    th:'th-TH', ms:'ms-MY', sw:'sw-KE', he:'ar-EG', el:'el-GR',
    cs:'cs-CZ'
  };

  // Intro phrases for each language
  const TTS_INTRO = {
    en: 'Hello! Welcome to English lessons.',
    fr: 'Bonjour! Bienvenue dans les cours de français.',
    de: 'Hallo! Willkommen beim Deutschkurs.',
    es: 'Hola! Bienvenido a las clases de español.',
    it: 'Ciao! Benvenuto alle lezioni di italiano.',
    pt: 'Ola! Bem-vindo as aulas de portugues.',
    ru: 'Привет! Добро пожаловать на уроки русского языка.',
    zh: '你好！欢迎来到中文课程。',
    ja: 'こんにちは！日本語のレッスンへようこそ。',
    ko: '안녕하세요! 한국어 수업에 오신 것을 환영합니다.',
    ar: 'مرحباً! أهلاً بك في دروس اللغة العربية.',
    tr: 'Merhaba! Türkçe derslerine hoş geldiniz.',
    hi: 'नमस्ते! हिंदी पाठों में आपका स्वागत है।',
    nl: 'Hallo! Welkom bij de Nederlandse lessen.',
    sv: 'Hej! Välkommen till svenska lektioner.',
    pl: 'Cześć! Witamy na lekcjach języka polskiego.',
    uk: 'Привіт! Ласкаво просимо на уроки української мови.',
    fa: 'سلام! به دروس زبان فارسی خوش آمدید.',
    id: 'Halo! Selamat datang di pelajaran bahasa Indonesia.',
    vi: 'Xin chao! Chao mung ban den voi cac bai hoc tieng Viet.',
    th: 'สวัสดี! ยินดีต้อนรับสู่บทเรียนภาษาไทย',
    ms: 'Helo! Selamat datang ke pelajaran Bahasa Melayu.',
    sw: 'Habari! Karibu katika masomo ya Kiswahili.',
    he: 'أهلاً! أهلاً بيك في دروس العربية المصرية.',
    el: 'Γεια σου! Καλώς ήρθες στα μαθήματα ελληνικών.',
    cs: 'Ahoj! Vítejte v hodinách češtiny.',
  };

  // ResponsiveVoice language map
  const RV_LANG_MAP = {
    pl: 'Polish Female', cs: 'Czech Female', uk: 'Ukrainian Female',
    sv: 'Swedish Female', nl: 'Dutch Female', el: 'Greek Female',
    vi: 'Vietnamese Female', th: 'Thai Female', ms: 'Malay Female',
    sw: 'Swahili Female', id: 'Indonesian Female', fa: 'Persian Female',
    hi: 'Hindi Female', tr: 'Turkish Female', ko: 'Korean Female',
    zh: 'Chinese Female', ja: 'Japanese Female', ru: 'Russian Female',
    ar: 'Arabic Female', fr: 'French Female', de: 'Deutsch Female',
    es: 'Spanish Female', it: 'Italian Female', pt: 'Brazilian Portuguese Female',
    en: 'UK English Female', he: 'Arabic Female'
  };

  function speak(text) {
    if (!window.speechSynthesis) return;

    const hash = window.location.hash || '';
    const parts = hash.replace('#','').split('/');
    const langId = parts[1] || 'en';
    const langCode = TTS_LANG_MAP[langId] || 'en-US';

    window.speechSynthesis.cancel();

    const _doSpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.85;
      utt.pitch = 1;
      utt.volume = 1;

      // Try to find matching voice
      const match = voices.find(v => v.lang === langCode) ||
                    voices.find(v => v.lang.startsWith(langCode.split('-')[0]));

      if (match) {
        utt.voice = match;
        utt.lang = match.lang;
      } else {
        // Force English voice as fallback - guaranteed to work
        const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];
        if (enVoice) utt.voice = enVoice;
        utt.lang = enVoice ? enVoice.lang : 'en-US';
      }

      window.speechSynthesis.speak(utt);
    };

    // Wait for voices to be ready
    if (window.speechSynthesis.getVoices().length > 0) {
      setTimeout(_doSpeak, 50);
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        setTimeout(_doSpeak, 50);
      };
    }
  }

  function _speakViaGoogleTTS(text, langCode) {
    const lang = langCode.split('-')[0];
    // Use MyMemory TTS API - works without CORS issues
    const encoded = encodeURIComponent(text.substring(0, 200));
    const url = `https://api.mymemory.translated.net/api/tts?q=${encoded}&lang=${lang}`;

    const audio = new Audio(url);
    audio.volume = 1;
    audio.play().catch(() => {
      // Final fallback - use any available voice
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = langCode;
      utt.rate = 0.85;
      const voices = window.speechSynthesis.getVoices();
      const fallback = voices.find(v => v.lang.startsWith('en'));
      if (fallback) utt.voice = fallback;
      window.speechSynthesis.speak(utt);
    });
  }

  function speakIntro(langId) {
    if (!window.speechSynthesis) { _showTTSFallback(); return; }
    window.speechSynthesis.cancel();

    const text = TTS_INTRO[langId] || TTS_INTRO['en'];
    const langCode = TTS_LANG_MAP[langId] || 'en-US';

    // Animate button
    const btn = document.querySelector('.tts-lang-btn');
    if (btn) { btn.classList.add('speaking'); btn.querySelector('span').textContent = 'جاري النطق...'; }

    _doSpeak(text, langCode, () => {
      if (btn) { btn.classList.remove('speaking'); btn.querySelector('span').textContent = 'استمع'; }
    });
  }

  function _doSpeak(text, langCode, onEnd) {
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = langCode;
    utt.rate = 0.85;
    utt.pitch = 1;

    // Wait for voices to load then pick best match
    const trySpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find(v => v.lang === langCode) ||
                    voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
      if (match) utt.voice = match;
      if (onEnd) utt.onend = onEnd;
      window.speechSynthesis.speak(utt);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      trySpeak();
    } else {
      window.speechSynthesis.onvoiceschanged = trySpeak;
    }
  }

  function _showTTSFallback() {
    showToast('متصفحك لا يدعم النطق الصوتي', 'warning');
  }

  return { render, checkMC, checkFillBlank, selectMatch, completeLesson, speak, speakIntro };
})();

// Global tab switcher
function switchTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
  const tab = document.getElementById('tab-' + name);
  if (tab) tab.classList.add('active');
  if (btn) { btn.classList.add('active'); btn.setAttribute('aria-selected','true'); }
}
