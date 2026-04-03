# Implementation Plan: Language Learning Website

## Overview

تنفيذ موقع تعليم لغات static بالكامل باستخدام HTML, CSS, JavaScript. الموقع SPA يعمل مباشرة من المتصفح بدون سيرفر. التنفيذ يسير بشكل تدريجي: البنية الأساسية أولاً، ثم البيانات، ثم الصفحات، ثم التفاعلية، ثم التجميع النهائي.

---

## Tasks

- [x] 1. إعداد البنية الأساسية للمشروع
  - إنشاء `index.html` مع الـ structure الأساسية (nav, main container, footer)
  - إنشاء `css/main.css` مع CSS variables (الألوان، الخطوط، المتغيرات)
  - إنشاء `css/components.css` و `css/pages.css` كملفات فارغة جاهزة
  - إنشاء مجلدات `js/data/`, `js/modules/`, `js/pages/`
  - إضافة Google Fonts و fast-check CDN في `index.html`
  - _Requirements: 1.6, 8.5_

- [x] 2. بناء قاعدة البيانات (Data Store)
  - [x] 2.1 إنشاء `js/data/languages.js` مع بيانات اللغة الإنجليزية
    - إضافة 3 دروس كاملة مع 20+ مفردة لكل درس
    - إضافة قواعد نحوية وتمارين من الأنواع الثلاثة (multiple-choice, fill-blank, matching)
    - _Requirements: 2.1, 2.2, 2.3, 2.5, 2.6_
  - [x] 2.2 إضافة بيانات اللغة الفرنسية والإسبانية في نفس الملف
    - نفس البنية: 3 دروس، 20+ مفردة، تمارين متنوعة
    - _Requirements: 2.1, 2.5, 2.6_
  - [x] 2.3 إضافة لغة رابعة (العربية للناطقين بغيرها أو الألمانية)
    - _Requirements: 2.1_
  - [ ]* 2.4 كتابة property test للـ Data Store
    - **Property 8: Data Store Integrity** - كل لغة فيها 3+ دروس، كل درس فيه 20+ مفردة وتمارين
    - **Validates: Requirements 2.3, 2.5, 2.6**
    - استخدام fast-check للتحقق من بنية البيانات
    - `Feature: language-learning-website, Property 8: Data Store Integrity`

- [x] 3. بناء Storage Manager و Progress Tracker
  - [x] 3.1 إنشاء `js/modules/storage.js`
    - تنفيذ `StorageManager` مع `save()`, `load()`, `isAvailable()`, `clearAll()`
    - معالجة حالة عدم توفر localStorage (Req 3.6)
    - _Requirements: 3.1, 3.2, 3.3, 3.6_
  - [ ]* 3.2 كتابة property test لـ Storage Manager
    - **Property 1: Progress Persistence Round Trip** - حفظ ثم تحميل يرجع نفس البيانات
    - **Validates: Requirements 3.1, 3.2, 3.3**
    - `Feature: language-learning-website, Property 1: Progress Persistence Round Trip`
  - [x] 3.3 إنشاء `js/modules/progress.js`
    - تنفيذ `ProgressTracker` مع `markLessonComplete()`, `getModuleProgress()`, `getOverallStats()`
    - تنفيذ `updateStreak()` و `checkBadges()`
    - _Requirements: 3.1, 3.2, 3.4, 3.5, 6.1, 6.3, 6.4, 6.6_
  - [ ]* 3.4 كتابة property tests لـ Progress Tracker
    - **Property 2: Module Completion Percentage Invariant** - النسبة دايماً بين 0 و100
    - **Validates: Requirements 3.4, 3.5**
    - **Property 6: Streak Counter Monotonicity** - الـ streak يزيد بـ 1 كل يوم متتالي
    - **Validates: Requirements 6.4**
    - **Property 7: Badge Award Idempotence** - الـ badge يظهر مرة واحدة بس
    - **Validates: Requirements 6.6**
    - `Feature: language-learning-website, Property 2, 6, 7`

- [ ] 4. Checkpoint - تأكد إن الـ storage والـ progress شغالين صح
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. بناء الـ Router والـ App Controller
  - [x] 5.1 إنشاء `js/modules/router.js`
    - تنفيذ hash-based router يدعم: `#home`, `#language/:id`, `#lesson/:langId/:lessonId`, `#quiz/:langId/:lessonId`, `#dashboard`, `#search`
    - معالجة invalid routes بالـ redirect لـ `#home`
    - _Requirements: 4.6_
  - [x] 5.2 إنشاء `js/app.js` كـ main controller
    - تهيئة الـ router والـ data store عند تحميل الصفحة
    - ربط الـ router بالـ page renderers
    - _Requirements: 2.4_

- [x] 6. بناء الصفحة الرئيسية (Home Page)
  - [x] 6.1 إنشاء `js/pages/home.js`
    - تنفيذ renderer يعرض كروت اللغات من الـ data store
    - كل كارت يعرض: اسم اللغة، العلم، مستوى الصعوبة، نسبة التقدم
    - _Requirements: 1.3, 6.2_
  - [x] 6.2 إضافة الـ animated hero section في `css/pages.css`
    - خلفية متحركة بـ CSS keyframes (floating particles أو gradient mesh)
    - Glassmorphism cards مع hover animations
    - _Requirements: 1.1, 1.4_
  - [x] 6.3 إضافة الـ navigation bar في `index.html` و `css/components.css`
    - روابط لـ: Home, Dashboard, Search
    - Responsive hamburger menu للموبايل
    - _Requirements: 1.2, 1.5_
  - [ ]* 6.4 كتابة unit test للـ Home Page renderer
    - اختبار إن عدد الكروت المعروضة = عدد اللغات في الـ data store
    - **Property 1.3 validation**: for any language data, one card per language
    - _Requirements: 1.3_

- [x] 7. بناء صفحة الدرس (Lesson Page)
  - [x] 7.1 إنشاء `js/pages/lesson.js`
    - عرض المفردات كـ Vocabulary Cards قابلة للقلب
    - عرض قواعد النحو بتنسيق واضح
    - تفعيل زر "التالي" بعد مشاهدة كل الكروت
    - _Requirements: 4.1, 4.4, 4.6_
  - [x] 7.2 إضافة CSS flip animation للـ Vocabulary Cards في `css/components.css`
    - CSS 3D transform للقلب
    - Front: الكلمة + النطق (phonetic)
    - Back: الترجمة + مثال
    - _Requirements: 4.2, 4.5_
  - [ ]* 7.3 كتابة property test للـ Vocabulary Cards
    - **Property 4.1/4.5 validation**: for any lesson, rendered cards count = vocabulary count, each card shows phonetic
    - _Requirements: 4.1, 4.5_

- [x] 8. بناء نظام التمارين والاختبارات (Quiz Engine)
  - [x] 8.1 إنشاء `js/pages/quiz.js` مع `QuizEngine`
    - تنفيذ عرض الأسئلة من الأنواع الثلاثة: multiple-choice, fill-blank, matching
    - تنفيذ `submitAnswer()` مع إرجاع نتيجة صح/غلط + الشرح
    - حساب الـ score النهائي كنسبة مئوية
    - عرض اقتراح المراجعة لو الـ score أقل من 60%
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_
  - [ ]* 8.2 كتابة property tests للـ Quiz Engine
    - **Property 3: Quiz Score Calculation Correctness** - score = (correct/total) × 100
    - **Validates: Requirements 5.4**
    - **Property 5: Exercise Answer Validation** - الإجابة الصح دايماً تعدي، أي إجابة تانية ترفض
    - **Validates: Requirements 5.2, 5.6**
    - `Feature: language-learning-website, Property 3: Quiz Score, Property 5: Answer Validation`
  - [x] 8.3 ربط الـ Quiz Engine بالـ Progress Tracker
    - حفظ الـ score في localStorage بعد إنهاء الاختبار
    - _Requirements: 3.2_

- [ ] 9. Checkpoint - تأكد إن الدروس والاختبارات شغالين صح
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. بناء الـ Search Module
  - [x] 10.1 إنشاء `js/modules/search.js`
    - تنفيذ real-time search يفلتر المفردات من كل اللغات
    - تنفيذ filter بالـ difficulty level
    - _Requirements: 7.1, 7.2, 7.4_
  - [x] 10.2 إنشاء `js/pages/search.js`
    - عرض نتائج البحث مع رابط للدرس المناسب
    - عرض "no results" message مع اقتراحات
    - _Requirements: 7.3, 7.5_
  - [ ]* 10.3 كتابة property test للـ Search
    - **Property 4: Search Filter Completeness** - كل الكلمات المطابقة تظهر، لا يوجد false positives
    - **Validates: Requirements 7.1, 7.2**
    - `Feature: language-learning-website, Property 4: Search Filter Completeness`

- [x] 11. بناء الـ Dashboard
  - [x] 11.1 إنشاء `js/pages/dashboard.js`
    - عرض إجمالي الدروس المكتملة
    - عرض progress bars لكل لغة
    - عرض متوسط الـ scores
    - عرض الـ streak counter
    - عرض الـ badges المكتسبة
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_
  - [ ]* 11.2 كتابة unit test للـ Dashboard stats
    - اختبار حساب متوسط الـ scores مع بيانات معروفة
    - _Requirements: 6.3_

- [x] 12. التصميم المتقدم والـ Responsive Design
  - [x] 12.1 إكمال `css/main.css` بالـ responsive breakpoints
    - Mobile (< 768px), Tablet (768-1024px), Desktop (> 1024px)
    - _Requirements: 1.5_
  - [x] 12.2 إضافة print stylesheet في `css/main.css`
    - `@media print` يخفي الـ animations والـ nav
    - _Requirements: 8.4_
  - [x] 12.3 إضافة semantic HTML و ARIA attributes في `index.html`
    - استخدام `<nav>`, `<main>`, `<article>`, `<section>`, `role` attributes
    - Keyboard navigation لكل العناصر التفاعلية
    - _Requirements: 8.3, 8.6_

- [x] 13. التجميع النهائي والـ Wiring
  - [x] 13.1 ربط كل الـ modules في `js/app.js`
    - تهيئة الـ router مع كل الـ page renderers
    - ربط الـ progress tracker مع الـ lesson و quiz pages
    - ربط الـ search module مع الـ search page
    - _Requirements: 2.4_
  - [x] 13.2 اختبار التنقل بين كل الصفحات
    - التأكد إن الـ back button شغال صح مع الـ hash router
    - التأكد إن الـ progress يتحفظ ويترجع صح
    - _Requirements: 3.3, 4.6_
  - [x] 13.3 إضافة loading states و error handling
    - معالجة invalid routes
    - معالجة corrupted localStorage data
    - _Requirements: 3.6_

- [ ] 14. Checkpoint نهائي - تأكد إن كل حاجة شغالة
  - Ensure all tests pass, ask the user if questions arise.
  - تأكد إن الموقع يفتح صح من المتصفح مباشرة (file:// protocol)
  - تأكد إن كل الـ 8 properties متغطية بالـ tests

---

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- الموقع يشتغل بـ `file://` protocol مباشرة بدون سيرفر
- fast-check CDN: `https://cdn.jsdelivr.net/npm/fast-check/+esm`
- كل property test لازم يشتغل 100+ iteration
- الـ tests ممكن تتشغل في Node.js باستخدام Vitest أو في المتصفح مباشرة
