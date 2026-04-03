# وثيقة التصميم - إعادة التصميم الفاخر الشامل

## نظرة عامة

هذه الوثيقة تصف التصميم التقني الشامل لإعادة تصميم موقع LinguaGo بأسلوب فاخر من الدرجة الأولى.
التصميم الجديد يبني على البنية الحالية (HTML/CSS/JS خالص) ويضيف طبقات بصرية متقدمة دون تغيير منطق التطبيق.

### مبادئ التصميم

- **الفخامة الداكنة**: خلفية كونية عميقة مع لمسات ذهبية وبنفسجية ملكية
- **الزجاجية المتطورة**: Glassmorphism بمستويات متعددة من الشفافية والضبابية
- **الحركة الهادفة**: كل انيميشن له غرض - يوجّه الانتباه ويعزز التفاعل
- **التناسق المطلق**: نظام تصميم موحد يضمن الاتساق في كل صفحة

---

## المعمارية

### هيكل الملفات المحدّث

```
css/
  main.css          ← متغيرات CSS، reset، مكونات أساسية (محدّث بالكامل)
  components.css    ← Navbar، بطاقات، نماذج، مودال (محدّث بالكامل)
  pages.css         ← تخطيطات الصفحات المحددة (محدّث بالكامل)
  animations.css    ← (جديد) جميع keyframes والانيميشن المتقدم
js/
  app.js            ← نظام الجسيمات المحدّث + تأثيرات Scroll Reveal + Ripple
```

### نهج التحديث

لا يتم تغيير منطق JavaScript الخاص بالتطبيق (router, auth, progress, etc.).
يتم تحديث:
1. **CSS بالكامل** - إعادة كتابة شاملة لجميع ملفات CSS
2. **نظام الجسيمات في app.js** - استبدال الخلفية الحالية بنظام جسيمات متقدم
3. **إضافة animations.css** - ملف جديد لجميع الانيميشن المتقدم
4. **إضافة تأثيرات JS خفيفة** - Scroll Reveal، Ripple Effect، Counter Animation

---

## المكونات والواجهات

### 1. نظام الجسيمات المتقدم (Particle System)

```javascript
// واجهة الجسيم
interface Particle {
  x: number;          // الموضع الأفقي
  y: number;          // الموضع الرأسي
  vx: number;         // السرعة الأفقية
  vy: number;         // السرعة الرأسية
  radius: number;     // نصف القطر (1-3 بكسل)
  alpha: number;      // الشفافية (0.1-0.8)
  color: number[];    // [R, G, B]
  pulsePhase: number; // طور النبض
}

// واجهة إعدادات النظام
interface ParticleConfig {
  count: number;           // 150 للسطح المكتبي، 80 للموبايل
  connectionDistance: number; // 120 بكسل
  mouseRadius: number;     // 150 بكسل
  mouseForce: number;      // 0.3 قوة الجاذبية
  speed: number;           // 0.5 السرعة الأساسية
}
```

**خوارزمية خطوط الاتصال:**
```
لكل زوج من الجسيمات (i, j):
  distance = sqrt((xi-xj)² + (yi-yj)²)
  إذا distance < 120:
    alpha = (1 - distance/120) * 0.4
    ارسم خطاً بشفافية alpha
```

**خوارزمية الجاذبية:**
```
لكل جسيم p:
  dx = mouse.x - p.x
  dy = mouse.y - p.y
  distance = sqrt(dx² + dy²)
  إذا distance < 150:
    force = (150 - distance) / 150 * 0.3
    p.vx += (dx / distance) * force
    p.vy += (dy / distance) * force
```

### 2. نظام الألوان (CSS Custom Properties)

```css
:root {
  /* ألوان أساسية */
  --c-bg:        #080614;   /* خلفية كونية عميقة */
  --c-bg2:       #0D0A1E;   /* خلفية ثانوية */
  --c-bg-card:   rgba(255,255,255,0.03); /* خلفية البطاقات */

  /* ألوان العلامة التجارية */
  --c-purple:    #6C63FF;   /* بنفسجي ملكي */
  --c-pink:      #FF6EC7;   /* وردي ماجنتا */
  --c-gold:      #FFD700;   /* ذهبي فاخر */
  --c-cyan:      #00D4FF;   /* أزرق كوني */
  --c-emerald:   #00FFA3;   /* أخضر زمردي */

  /* تدرجات */
  --grad-primary:  linear-gradient(135deg, #6C63FF 0%, #FF6EC7 100%);
  --grad-gold:     linear-gradient(135deg, #FFD700 0%, #FF8C00 100%);
  --grad-cosmic:   linear-gradient(135deg, #00D4FF 0%, #6C63FF 100%);
  --grad-emerald:  linear-gradient(135deg, #00FFA3 0%, #00D4FF 100%);

  /* توهجات */
  --glow-purple: 0 0 30px rgba(108,99,255,0.5), 0 0 60px rgba(108,99,255,0.2);
  --glow-gold:   0 0 30px rgba(255,215,0,0.4),  0 0 60px rgba(255,215,0,0.15);
  --glow-pink:   0 0 30px rgba(255,110,199,0.4), 0 0 60px rgba(255,110,199,0.15);

  /* زجاجية */
  --glass-bg:     rgba(255,255,255,0.04);
  --glass-border: rgba(255,255,255,0.08);
  --glass-blur:   blur(24px);

  /* انتقالات */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --trans-fast:  all 0.2s var(--ease-smooth);
  --trans-base:  all 0.3s var(--ease-smooth);
  --trans-slow:  all 0.5s var(--ease-smooth);
}
```

### 3. شريط التنقل العائم

```
┌─────────────────────────────────────────────────────────┐
│  خط تدرج علوي: شفاف → بنفسجي → وردي → شفاف           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  🌍 LinguaGo    [الرئيسية] [لوحة التحكم] [بحث] │   │
│  └─────────────────────────────────────────────────┘   │
│  خلفية: rgba(8,6,20,0.75) + backdrop-filter: blur(40px) │
└─────────────────────────────────────────────────────────┘
```

**تأثير التمرير:**
- عند scroll > 50px: زيادة الشفافية إلى 0.92 + إضافة ظل أعمق
- انتقال سلس 300ms

### 4. بطاقة اللغة الفاخرة

```
┌──────────────────────────────────────┐
│ ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔ │ ← خط تدرج ملون (يظهر عند hover)
│                                      │
│  🇫🇷  الفرنسية                       │
│       Français                       │
│                                      │
│  تعلم لغة الحب والثقافة...           │
│                                      │
│  [مبتدئ]              ████░░░░ 45%  │
│                                      │
│  ابدأ التعلم                    ←   │
└──────────────────────────────────────┘
  خلفية: glass + حدود متوهجة عند hover
```

### 5. بطاقة المفردات ثلاثية الأبعاد

```
الوجه الأمامي:                    الوجه الخلفي (بعد القلب):
┌─────────────────┐               ┌─────────────────┐
│                 │               │                 │
│   Hello         │  ──flip──►   │   مرحباً         │
│   /həˈloʊ/      │               │                 │
│                 │               │  "Hello, world!" │
│   [اضغط للقلب] │               │                 │
└─────────────────┘               └─────────────────┘
  تدرج بنفسجي                      تدرج زمردي
```

---

## نماذج البيانات

### نموذج إعدادات الجسيمات

```javascript
const PARTICLE_CONFIG = {
  desktop: {
    count: 150,
    connectionDistance: 120,
    mouseRadius: 150,
    mouseForce: 0.3,
    baseSpeed: 0.5,
    minRadius: 1,
    maxRadius: 3,
  },
  mobile: {
    count: 80,
    connectionDistance: 80,
    mouseRadius: 0,      // لا جاذبية على الموبايل
    mouseForce: 0,
    baseSpeed: 0.4,
    minRadius: 0.8,
    maxRadius: 2,
  }
};
```

### نموذج إعدادات الكرات الضبابية (Nebula Orbs)

```javascript
const ORB_COLORS = [
  [108, 99, 255],   // بنفسجي
  [255, 110, 199],  // وردي
  [0, 212, 255],    // أزرق كوني
  [0, 255, 163],    // زمردي
  [255, 215, 0],    // ذهبي
];
```

### نموذج تكوين الانيميشن

```javascript
const ANIMATION_CONFIG = {
  scrollReveal: {
    threshold: 0.15,      // 15% من العنصر يجب أن يكون مرئياً
    rootMargin: '0px 0px -50px 0px',
    staggerDelay: 100,    // 100ms بين كل عنصر
  },
  counter: {
    duration: 2000,       // 2 ثانية للعد
    easing: 'easeOutCubic',
  },
  ripple: {
    duration: 600,        // 600ms لتأثير الموجة
    maxRadius: 100,       // أقصى نصف قطر للموجة
  }
};
```

---

## خصائص الصحة (Correctness Properties)

*الخاصية هي سمة أو سلوك يجب أن يكون صحيحاً عبر جميع حالات التنفيذ الصالحة - وهي جسر بين المواصفات المقروءة وضمانات الصحة القابلة للتحقق آلياً.*

### الخاصية 1: عدد الجسيمات يتكيف مع حجم الشاشة

*لأي* عرض شاشة، يجب أن يكون عدد الجسيمات المُهيَّأة مساوياً لـ 150 إذا كان العرض ≥ 768 بكسل، أو 80 إذا كان العرض < 768 بكسل.

**يتحقق من: المتطلبات 1.1، 1.8**

### الخاصية 2: خطوط الاتصال تتبع قاعدة المسافة

*لأي* زوج من الجسيمات، يجب رسم خط اتصال بينهما إذا وفقط إذا كانت المسافة الإقليدية بينهما أقل من 120 بكسل.

**يتحقق من: المتطلب 1.3**

### الخاصية 3: الجاذبية تعمل في النطاق الصحيح

*لأي* جسيم، يجب أن تتأثر سرعته بموضع الفأرة إذا وفقط إذا كانت المسافة بينه وبين الفأرة أقل من 150 بكسل.

**يتحقق من: المتطلب 1.4**

### الخاصية 4: سرعات الجسيمات متنوعة

*لأي* مجموعة من الجسيمات المُهيَّأة، يجب ألا تكون جميع الجسيمات لها نفس السرعة (vx, vy) - يجب أن يكون هناك تنوع في القيم.

**يتحقق من: المتطلب 1.2**

### الخاصية 5: أبعاد Canvas تتطابق مع النافذة

*لأي* حدث تغيير حجم النافذة، يجب أن تتطابق أبعاد عنصر Canvas مع أبعاد النافذة (innerWidth × innerHeight).

**يتحقق من: المتطلب 1.7**

### الخاصية 6: متغيرات CSS الأساسية موجودة

*لأي* تحميل للصفحة، يجب أن تكون جميع متغيرات CSS المحددة في نظام الألوان موجودة وقابلة للقراءة من خلال getComputedStyle.

**يتحقق من: المتطلبات 2.1، 2.2، 2.4**

### الخاصية 7: مناطق اللمس بالحجم الصحيح

*لأي* عنصر تفاعلي (زر، رابط، بطاقة قابلة للنقر)، يجب أن تكون مساحة اللمس لا تقل عن 44×44 بكسل.

**يتحقق من: المتطلب 11.3**

---

## معالجة الأخطاء

### Canvas غير مدعوم
```javascript
if (!canvas.getContext) {
  // إخفاء Canvas وعرض خلفية CSS gradient بديلة
  canvas.style.display = 'none';
  document.body.style.background = 'linear-gradient(135deg, #080614, #0D0A1E)';
}
```

### أداء منخفض (requestAnimationFrame)
```javascript
// مراقبة معدل الإطارات
let frameCount = 0, lastTime = performance.now();
function checkPerformance() {
  frameCount++;
  const now = performance.now();
  if (now - lastTime >= 1000) {
    const fps = frameCount;
    frameCount = 0; lastTime = now;
    // إذا FPS < 30، تقليل عدد الجسيمات بنسبة 25%
    if (fps < 30) reduceParticles();
  }
}
```

### prefers-reduced-motion
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  // إيقاف جميع الانيميشن، عرض خلفية ثابتة
  canvas.style.display = 'none';
  document.documentElement.classList.add('reduced-motion');
}
```

---

## استراتيجية الاختبار

### اختبارات الوحدة (Unit Tests)

تركز على:
- دوال حساب المسافة بين الجسيمات
- منطق تحديد عدد الجسيمات بناءً على حجم الشاشة
- دوال تطبيق الجاذبية
- التحقق من وجود متغيرات CSS

### اختبارات الخصائص (Property-Based Tests)

**مكتبة الاختبار المقترحة:** fast-check (JavaScript)

**إعداد الاختبارات:**
- الحد الأدنى: 100 تكرار لكل اختبار خاصية
- كل اختبار يُشير إلى رقم الخاصية في وثيقة التصميم

**تنسيق التعليق:**
```javascript
// Feature: premium-design-overhaul, Property 1: عدد الجسيمات يتكيف مع حجم الشاشة
```

#### اختبار الخاصية 1: عدد الجسيمات
```javascript
// Feature: premium-design-overhaul, Property 1
fc.assert(fc.property(
  fc.integer({ min: 320, max: 2560 }), // عرض الشاشة
  (width) => {
    const count = getParticleCount(width);
    return width >= 768 ? count === 150 : count === 80;
  }
), { numRuns: 100 });
```

#### اختبار الخاصية 2: خطوط الاتصال
```javascript
// Feature: premium-design-overhaul, Property 2
fc.assert(fc.property(
  fc.record({ x: fc.float(), y: fc.float() }),
  fc.record({ x: fc.float(), y: fc.float() }),
  (p1, p2) => {
    const dist = getDistance(p1, p2);
    const shouldConnect = dist < 120;
    return shouldConnect === shouldDrawConnection(p1, p2);
  }
), { numRuns: 100 });
```

#### اختبار الخاصية 3: الجاذبية
```javascript
// Feature: premium-design-overhaul, Property 3
fc.assert(fc.property(
  fc.record({ x: fc.float(), y: fc.float(), vx: fc.float(), vy: fc.float() }),
  fc.record({ x: fc.float(), y: fc.float() }),
  (particle, mouse) => {
    const dist = getDistance(particle, mouse);
    const before = { vx: particle.vx, vy: particle.vy };
    applyMouseForce(particle, mouse);
    const velocityChanged = particle.vx !== before.vx || particle.vy !== before.vy;
    return dist < 150 ? velocityChanged : !velocityChanged;
  }
), { numRuns: 100 });
```

#### اختبار الخاصية 4: تنوع السرعات
```javascript
// Feature: premium-design-overhaul, Property 4
fc.assert(fc.property(
  fc.integer({ min: 768, max: 1920 }),
  (width) => {
    const particles = initParticles(width);
    const speeds = particles.map(p => Math.sqrt(p.vx**2 + p.vy**2));
    const uniqueSpeeds = new Set(speeds.map(s => s.toFixed(3)));
    return uniqueSpeeds.size > 1; // يجب أن تكون هناك سرعات متنوعة
  }
), { numRuns: 100 });
```

#### اختبار الخاصية 5: أبعاد Canvas
```javascript
// Feature: premium-design-overhaul, Property 5
fc.assert(fc.property(
  fc.integer({ min: 320, max: 2560 }),
  fc.integer({ min: 568, max: 1440 }),
  (width, height) => {
    resizeCanvas(canvas, width, height);
    return canvas.width === width && canvas.height === height;
  }
), { numRuns: 100 });
```

### اختبارات التكامل

- التحقق من أن الصفحة تُحمَّل بدون أخطاء JavaScript
- التحقق من أن جميع الصفحات تعرض المحتوى بشكل صحيح بعد التحديث
- التحقق من أن نظام التوجيه (Router) يعمل بشكل صحيح مع التصميم الجديد

### اختبارات إمكانية الوصول

- التحقق من نسب تباين الألوان باستخدام axe-core أو Lighthouse
- التحقق من وجود سمات ARIA على جميع العناصر التفاعلية
- التحقق من عمل الموقع مع إعداد prefers-reduced-motion
