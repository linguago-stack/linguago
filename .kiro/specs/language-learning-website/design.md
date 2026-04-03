# Design Document: Language Learning Website

## Overview

موقع تعليم لغات static بالكامل مبني على HTML, CSS, JavaScript. لا يحتاج سيرفر أو backend. كل البيانات مخزنة في ملفات JSON مدمجة في الكود، والتقدم محفوظ في localStorage. الموقع مكون من صفحة واحدة (SPA - Single Page Application) تُحمّل المحتوى ديناميكياً بدون إعادة تحميل الصفحة.

---

## Architecture

```mermaid
graph TD
    A[index.html - Entry Point] --> B[app.js - Main Controller]
    B --> C[data/languages.js - JSON Data Store]
    B --> D[modules/router.js - Page Router]
    B --> E[modules/storage.js - localStorage Manager]
    D --> F[pages/home.js]
    D --> G[pages/lesson.js]
    D --> H[pages/quiz.js]
    D --> I[pages/dashboard.js]
    D --> J[pages/search.js]
    E --> K[(localStorage)]
    C --> L[English Data]
    C --> M[French Data]
    C --> N[Spanish Data]
    C --> O[Arabic Data]
```

### File Structure

```
language-learning-website/
├── index.html              # Entry point - single HTML file
├── css/
│   ├── main.css            # Global styles, variables, animations
│   ├── components.css      # Reusable component styles
│   └── pages.css           # Page-specific styles
├── js/
│   ├── app.js              # Main app controller & initialization
│   ├── data/
│   │   └── languages.js    # All language content as JS objects
│   ├── modules/
│   │   ├── router.js       # Hash-based SPA router
│   │   ├── storage.js      # localStorage abstraction layer
│   │   ├── progress.js     # Progress tracking logic
│   │   └── search.js       # Search & filter logic
│   └── pages/
│       ├── home.js         # Home page renderer
│       ├── lesson.js       # Lesson page renderer
│       ├── quiz.js         # Quiz engine
│       └── dashboard.js    # Dashboard renderer
└── assets/
    └── icons/              # SVG flag icons (inline)
```

---

## Components and Interfaces

### 1. Router (Hash-based SPA)

```javascript
// Hash-based routing - no server needed
// Routes: #home, #language/:id, #lesson/:langId/:lessonId, #quiz/:langId/:lessonId, #dashboard, #search

Router = {
  routes: Map<string, Function>,
  navigate(path: string): void,
  getCurrentRoute(): string,
  init(): void
}
```

### 2. Data Store Interface

```javascript
LanguageData = {
  id: string,           // "en", "fr", "es", "ar"
  name: string,         // "English"
  nativeName: string,   // "English"
  flag: string,         // emoji or SVG
  difficulty: "beginner" | "intermediate" | "advanced",
  description: string,
  color: string,        // theme color for the language
  lessons: Lesson[]
}

Lesson = {
  id: string,
  title: string,
  description: string,
  vocabulary: VocabularyWord[],
  grammar: GrammarRule[],
  exercises: Exercise[]
}

VocabularyWord = {
  word: string,
  translation: string,
  phonetic: string,     // IPA or simplified pronunciation
  example: string,
  exampleTranslation: string
}

GrammarRule = {
  title: string,
  explanation: string,
  examples: string[]
}

Exercise = {
  type: "multiple-choice" | "fill-blank" | "matching",
  question: string,
  options?: string[],     // for multiple-choice
  pairs?: [string, string][], // for matching
  answer: string | string[],
  explanation: string
}
```

### 3. Storage Manager

```javascript
StorageManager = {
  save(key: string, value: any): boolean,
  load(key: string): any | null,
  isAvailable(): boolean,
  clearAll(): void
}

// localStorage keys:
// "llw_progress"   → { [langId]: { [lessonId]: { completed, score, date } } }
// "llw_streak"     → { lastDate: string, count: number }
// "llw_badges"     → string[]
```

### 4. Progress Tracker

```javascript
ProgressTracker = {
  markLessonComplete(langId, lessonId, score): void,
  getLessonProgress(langId, lessonId): LessonProgress,
  getModuleProgress(langId): number,  // 0-100 percentage
  getOverallStats(): Stats,
  updateStreak(): void,
  checkBadges(): string[]
}
```

### 5. Vocabulary Card Component

```javascript
// CSS flip card - pure CSS 3D transform
// Front: word + phonetic
// Back: translation + example sentence
VocabularyCard = {
  render(word: VocabularyWord): HTMLElement,
  flip(): void,
  isFlipped: boolean
}
```

### 6. Quiz Engine

```javascript
QuizEngine = {
  questions: Question[],
  currentIndex: number,
  score: number,
  init(lessonId, langId): void,
  nextQuestion(): void,
  submitAnswer(answer: string): boolean,
  getResults(): QuizResult
}
```

---

## Data Models

### Progress Data (localStorage)

```json
{
  "llw_progress": {
    "en": {
      "lesson-1": { "completed": true, "score": 85, "date": "2024-01-15" },
      "lesson-2": { "completed": false, "score": null, "date": null }
    },
    "fr": {
      "lesson-1": { "completed": true, "score": 92, "date": "2024-01-14" }
    }
  },
  "llw_streak": { "lastDate": "2024-01-15", "count": 3 },
  "llw_badges": ["first-lesson", "half-way"]
}
```

### Language Content Structure (Sample)

```javascript
// js/data/languages.js
const LANGUAGES_DATA = [
  {
    id: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    difficulty: "beginner",
    color: "#3B82F6",
    description: "تعلم الإنجليزية من الصفر",
    lessons: [
      {
        id: "lesson-1",
        title: "التحيات والمقدمات",
        vocabulary: [
          { word: "Hello", translation: "مرحبا", phonetic: "/həˈloʊ/", example: "Hello, how are you?", exampleTranslation: "مرحبا، كيف حالك؟" },
          // ... 20+ words
        ],
        grammar: [
          { title: "الفعل To Be", explanation: "...", examples: ["I am a student", "She is happy"] }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى Hello؟", options: ["مرحبا", "وداعاً", "شكراً", "من فضلك"], answer: "مرحبا", explanation: "Hello تعني مرحبا بالعربية" }
        ]
      }
    ]
  }
];
```

---

## Visual Design System

### Color Palette

```css
:root {
  --primary: #6C63FF;       /* Purple - main brand */
  --secondary: #FF6584;     /* Pink - accents */
  --accent: #43E97B;        /* Green - success */
  --dark: #0F0E17;          /* Dark background */
  --dark-card: #1A1A2E;     /* Card background */
  --text-primary: #FFFFFE;  /* Main text */
  --text-secondary: #A7A9BE;/* Secondary text */
  --gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Animated Background (Home Page)

```css
/* Floating particles using CSS keyframes + JS canvas */
/* Gradient mesh animation */
/* Glassmorphism cards */
```

### Component Styles

- **Cards**: Glassmorphism effect (backdrop-filter: blur)
- **Buttons**: Gradient with hover glow effect
- **Progress bars**: Animated fill with gradient
- **Vocabulary cards**: CSS 3D flip animation
- **Badges**: SVG icons with shimmer animation

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Progress Persistence Round Trip

*For any* lesson completion event, saving progress to localStorage and then loading it back should produce an equivalent progress object with the same completion status and score.

**Validates: Requirements 3.1, 3.2, 3.3**

---

### Property 2: Module Completion Percentage Invariant

*For any* Language_Module with N lessons, the completion percentage should equal (completed lessons / N) × 100, and should always be a value between 0 and 100 inclusive.

**Validates: Requirements 3.4, 3.5**

---

### Property 3: Quiz Score Calculation Correctness

*For any* quiz with N questions where the user answers K questions correctly, the calculated score percentage should equal (K / N) × 100, rounded to the nearest integer.

**Validates: Requirements 5.4**

---

### Property 4: Search Filter Completeness

*For any* search query string, every vocabulary word in the Data_Store whose word or translation contains the query string (case-insensitive) should appear in the search results, and no word that does not match should appear.

**Validates: Requirements 7.1, 7.2**

---

### Property 5: Exercise Answer Validation

*For any* exercise in the Data_Store, submitting the stored correct answer should always return a "correct" result, and submitting any other value should return an "incorrect" result.

**Validates: Requirements 5.2, 5.6**

---

### Property 6: Streak Counter Monotonicity

*For any* sequence of daily learning sessions on consecutive days, the streak counter should increment by exactly 1 for each consecutive day, and reset to 1 when a day is skipped.

**Validates: Requirements 6.4**

---

### Property 7: Badge Award Idempotence

*For any* milestone achievement, awarding a badge multiple times should result in the badge appearing exactly once in the badges list (no duplicates).

**Validates: Requirements 6.6**

---

### Property 8: Data Store Integrity

*For any* language in the Data_Store, every lesson should contain at least 1 vocabulary word, at least 1 grammar rule, and at least 1 exercise, ensuring no empty lessons exist.

**Validates: Requirements 2.3, 2.5, 2.6**

---

## Error Handling

| Scenario | Handling |
|---|---|
| localStorage unavailable | Show warning banner, continue in memory-only mode (Req 3.6) |
| Invalid route hash | Redirect to #home |
| Missing language data | Show "content not found" message |
| Quiz with 0 questions | Skip quiz, mark lesson complete with 100% |
| Corrupted localStorage data | Clear and reinitialize with empty progress |

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required for comprehensive coverage.

**Unit Tests** (specific examples and edge cases):
- Test StorageManager with mock localStorage
- Test ProgressTracker.getModuleProgress() with known data
- Test QuizEngine.submitAnswer() with correct and incorrect answers
- Test search filter with specific queries
- Test streak counter with specific date sequences
- Test badge deduplication with repeated awards

**Property-Based Tests** (universal properties):

Using a lightweight property-based testing library such as **fast-check** (loaded via CDN for browser compatibility, or used in a Node.js test runner like Vitest/Jest for the test suite).

Each property test must run a minimum of **100 iterations**.

Tag format: `Feature: language-learning-website, Property {N}: {property_text}`

| Property | Test Description | Library |
|---|---|---|
| Property 1 | Round-trip localStorage save/load | fast-check |
| Property 2 | Completion % always in [0, 100] | fast-check |
| Property 3 | Quiz score = correct/total × 100 | fast-check |
| Property 4 | Search returns all matches, no false positives | fast-check |
| Property 5 | Correct answer always passes validation | fast-check |
| Property 6 | Streak increments correctly for consecutive days | fast-check |
| Property 7 | Badge list has no duplicates after repeated awards | fast-check |
| Property 8 | All lessons have non-empty content arrays | fast-check |

**Unit Testing Balance**:
- Unit tests cover specific examples, integration points, and edge cases
- Property tests cover universal correctness across all inputs
- Together they provide comprehensive coverage without redundancy
