/* ==========================================================
   HC-SR04 Ultrasonic Alarm — Zero to Pro Study Deck Engine
   Created & Designed by: مريم مهدي (Maryam Mahdi)
   18 Slides • Egyptian Arabic • Animated • Offline-ready
   ========================================================== */

const FULL_COMMENTED_CODE = `#define TRIG 7            // بن الإرسال (OUTPUT) - بيبعت نبضة للحساس
#define ECHO 6            // بن الاستقبال (INPUT) - بيستقبل زمن الصدى
#define BUZZER 8          // بن الصفارة (OUTPUT) - بيشتغل وقت الخطر

#define SAFE_DISTANCE 20  // حد الأمان بالسنتيمتر (لو أقل منه يصفر)

unsigned long duration;   // الزمن بالميكروثانية (موجب وكبير)
float distance;           // المسافة بالسنتيمتر (فيها كسور عشرية)

void setup() {
  Serial.begin(9600);     // فتح التواصل مع السيريال مونيتور

  pinMode(TRIG, OUTPUT);  // TRIG بيبعت إشارة
  pinMode(ECHO, INPUT);   // ECHO بيستقبل إشارة
  pinMode(BUZZER, OUTPUT);// BUZZER بياخد أمر تشغيل/إيقاف

  digitalWrite(TRIG, LOW);   // بداية نضيفة: مفيش نبضة عشوائية
  digitalWrite(BUZZER, LOW); // بداية نضيفة: البازر ساكت
}

void loop() {
  // 1) تجهيز وبعت نبضة Trigger مدتها 10 ميكروثانية
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);

  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  // 2) قياس مدة بقاء ECHO على HIGH (بحد أقصى 30ms timeout)
  duration = pulseIn(ECHO, HIGH, 30000UL);

  // 3) لو مرجعش صدى (الجسم بعيد أوي أو مفيش جسم)
  if (duration == 0) {
    digitalWrite(BUZZER, LOW);
    Serial.println("No Echo");
    delay(100);
    return; // يرجع يبدأ loop() من الأول ومايحسبش مسافة صفر!
  }

  // 4) حساب المسافة (سرعة الصوت 0.0343 cm/µs ÷ 2 للذهاب والعودة)
  distance = duration * 0.0343 / 2.0;

  // 5) طباعة النتيجة على سطر واحد نضيف
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  // 6) قرار الإنذار (أقل من 20 بالظبط، مش <=)
  if (distance < SAFE_DISTANCE) {
    digitalWrite(BUZZER, HIGH); // خطر -> صفّر!
  } else {
    digitalWrite(BUZZER, LOW);  // أمان -> اسكت
  }

  delay(100); // استنى 100ms (~10 قياسات في الثانية)
}`;

/* ===== Metadata & Study Notes for all 18 Slides ===== */
const SLIDES = [
  { id: 1, lvl: 'START', title: 'الغلاف وخريطة الكورس', beats: 1,
    note: 'الكورس ده بياخدك من <b>الصفر خالص</b> لحد مستوى <b>محترف embedded</b> في مشروع حساس المسافة <b>HC-SR04</b> وإنذار البازر.',
    tips: ['استخدم <b>M</b> لفتح خريطة الـ 18 شريحة في أي وقت.', 'اضغط <b>P</b> لفتح الزتونة + الكود المشروح.', 'كل شريحة فيها خطوات تفاعلية (اضغط Space أو السهم).'] },
  { id: 2, lvl: 'ZERO', title: 'أساسيات الأردوينو من الصفر', beats: 3,
    note: 'قبل ما تقرا الكود لازم تعرف 3 حاجات: <b>HIGH=5V / LOW=0V</b>، اتجاه البن <b>OUTPUT/INPUT</b>، ووحدة الزمن <b>µs (ميكروثانية)</b>.',
    tips: ['<b>OUTPUT</b> زي لسانك (بيبعت أمر)، و<b>INPUT</b> زي ودنك (بتستقبل إشارة).', '<b>1 ثانية = 1,000 ms = 1,000,000 µs</b>.'] },
  { id: 3, lvl: 'ZERO', title: 'فيزياء الموجات فوق الصوتية و HC-SR04', beats: 1,
    note: 'الحساس بيشتغل على تردد <b>40 kHz</b> (أعلى من سمع الإنسان اللي آخره 20 kHz). مداه <b>2–400 cm</b> وزاويته <b>~15°</b>.',
    tips: ['السطح الصلب المستوي بيعكس الصوت ممتاز.', 'السطح المائل بيحيد الصدى بعيد، والقماش/الإسفنج بيمتص الصوت!'] },
  { id: 4, lvl: 'ZERO', title: 'التوصيل والهاردوير (Wiring)', beats: 5,
    note: '<b>TRIG → D7</b> و <b>ECHO → D6</b> و <b>BUZZER → D8</b>، مع <b>5V</b> و <b>GND مشترك</b> لكل القطع.',
    tips: ['أشهر غلطة في المعمل: عكس سلكي TRIG و ECHO.', 'لازم Common Ground بين الأردوينو والحساس والبازر.'] },
  { id: 5, lvl: 'ZERO', title: 'الصورة الكبيرة (5 بلوكات)', beats: 1,
    note: 'بدل ما تحفظ 52 سطر، قسّم الكود لـ <b>5 بلوكات منطقية</b>: تعريفات ← setup ← إرسال وقياس ← حساب وطباعة ← إنذار وتكرار.',
    tips: ['دوس على أي بلوك على اليمين عشان يتنور مكانه في الكود الكامل.'] },
  { id: 6, lvl: 'CORE', title: 'الثوابت والمتغيرات وأنواع البيانات', beats: 4,
    note: '<b>#define</b> مبتاخدش RAM ومفيش آخرها <b>;</b>. و<b>unsigned long</b> بتاخد 4 bytes ومبتقلبش سالب، بعكس <b>int</b> اللي آخره 32,767.',
    tips: ['<b>pulseIn()</b> دايماً بترجع <code>unsigned long</code>.', 'لو خزنت المسافة في <code>int</code> هتضيع الكسور العشرية!'] },
  { id: 7, lvl: 'CORE', title: 'دالة التجهيز setup()', beats: 3,
    note: 'بتتنفذ <b>مرة واحدة فقط</b>: نفتح <b>Serial.begin(9600)</b>، نحدد اتجاه البنات بـ <b>pinMode()</b>، ونصفر المخارج لبداية آمنة.',
    tips: ['تأكد إن الـ Baud Rate في الـ Serial Monitor مضبوط على 9600.'] },
  { id: 8, lvl: 'CORE', title: 'نبضة TRIG (10 µs)', beats: 3,
    note: 'بنعمل <b>LOW 2µs</b> للاستقرار ← <b>HIGH 10µs</b> لتحفيز الحساس ← <b>LOW</b> عشان الحساس يطلق 8 نبضات 40 kHz (200µs).',
    tips: ['ممنوع تخلط بين <code>delayMicroseconds(10)</code> و <code>delay(10)</code>!'] },
  { id: 9, lvl: 'CORE', title: 'قراءة ECHO و pulseIn() و Timeout', beats: 3,
    note: '<b>pulseIn(ECHO, HIGH, 30000UL)</b> بتقيس مدة الصدى لحد 30ms كحد أقصى. لو رجعت 0 لازم نطبع No Echo ونعمل <b>return;</b>.',
    tips: ['من غير <code>30000UL</code>، الافتراضي ثانية كاملة (البرنامج يعلق)!', 'من غير <code>return;</code>، المسافة هتتحسب 0 والبازر هيصفر غلط.'] },
  { id: 10, lvl: 'CORE', title: 'معادلة المسافة + تأثير الحرارة', beats: 3,
    note: 'سرعة الصوت <b>343 m/s = 0.0343 cm/µs</b>. نقسم على <b>2.0</b> عشان الذهاب والعودة. وبتتأثر بدرجة الحرارة: <b>v = 331.3 + 0.606 × T</b>.',
    tips: ['<code>duration / 58.3</code> بتدي نفس النتيجة لأن <code>2 / 0.0343 ≈ 58.3</code>.'] },
  { id: 11, lvl: 'CORE', title: 'الطباعة على Serial Monitor', beats: 3,
    note: '<b>print</b> بيكمل على نفس السطر، <b>println</b> بينزل سطر جديد. وتقدر تتحكم في الكسور: <b>Serial.print(distance, 1)</b>.',
    tips: ['لو ظهرت طلاسم ⸮⸮ على الشاشة يبقى سرعة الباود مش مطابقة للكود!'] },
  { id: 12, lvl: 'CORE', title: 'شرط الإنذار if / else و delay(100)', beats: 1,
    note: 'لو <b>distance &lt; 20</b> → البازر <b>HIGH</b>، غير كده <b>LOW</b>. وبعدها <b>delay(100)</b> عشان ≈ 10 قياسات في الثانية.',
    tips: ['عند <b>20.0 cm بالظبط</b>، النتيجة <b>FALSE</b> والبازر بيفضل ساكت لأن الشرط <code>&lt;</code> مش <code>&lt;=</code>.'] },
  { id: 13, lvl: 'PRO', title: 'المحاكي التفاعلي الكامل (Lab)', beats: 1,
    note: 'جرّب بنفسك: اسحب الجسم، غير حد الأمان، اضغط <b>شيل الجسم (No Echo)</b>، وشغّل الوضع البطيء أو صوت البازر الحقيقي!',
    tips: ['راقب الـ LEDs على البنات D7 / D6 / D8 والسطر المتنور في الكود لايف.'] },
  { id: 14, lvl: 'PRO', title: 'أسرار المحترفين (Dead Zone & millis)', beats: 1,
    note: 'أهم 3 مهارات احترافية: <b>Hysteresis</b> لمنع رعشة البازر، الفرق بين <b>Active/Passive Buzzer</b>، وبديل delay وهو <b>millis()</b>.',
    tips: ['<b>millis()</b> بيخلي الأردوينو يعمل كذا حاجة في نفس الوقت من غير ما يقف متجمد!'] },
  { id: 15, lvl: 'PRO', title: '3 ترقيات احترافية جاهزة للنسخ', beats: 1,
    note: 'كود جاهز لـ: ① <b>حساس ركن العربية</b> (map+tone)، ② <b>مؤشر 3 لمبات LED</b>، ③ <b>فلتر متوسط 3 قراءات</b> لمنع الإنذارات الكاذبة.',
    tips: ['اضغط زر «نسخ كود الترقية» وجربه فوراً في Arduino IDE أو Tinkercad!'] },
  { id: 16, lvl: 'PRO', title: 'أشهر 5 أخطاء في المعمل والامتحان', beats: 1,
    note: 'عكس TRIG/ECHO، نسيان القسمة على 2، نسيان return، استخدام int بدل unsigned long، ونسيان الـ timeout.',
    tips: ['ترتيب التصليح الذهبي: 5V/GND ← أسلاك ← 9600 ← اطبع duration الخام الأول!'] },
  { id: 17, lvl: 'MASTER', title: 'تحدي تتبع الكود (Trace the Code)', beats: 1,
    note: '4 مسائل عملية زي امتحانات الفاينال — احسبها في دماغك الأول وبعدين اكشف الحل!',
    tips: ['افتكر دايماً: <code>duration == 0</code> بيخرج بـ <code>return;</code> قبل الحساب.'] },
  { id: 18, lvl: 'MASTER', title: 'الاختبار الشامل (24 سؤال + مناقشة)', beats: 1,
    note: '<b>14 سؤال اختبار</b> + <b>10 أسئلة مناقشة شفوية مع الدكتور</b>، ومعاهم بنك إجابات نموذجية جاهز قبل ما تدخل المناقشة!',
    tips: ['استخدم تاب <b>مناقشة مع الدكتور</b> للتدريب، أو افتح <b>بنك أسئلة المناقشة (12)</b> لمراجعة سريعة.', 'تقدر تقلب بين الأسئلة بـ السابق/التالي أو تغيّر التصنيف في أي وقت.'] }
];

/* ===== Audio Synthesizer (Optional real Buzzer Beep) ===== */
const AudioBeep = (() => {
  let ctx = null, enabled = false, osc = null, gain = null;
  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }
  function setOn(on) {
    if (!enabled || !on) {
      if (osc && gain) try { gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015); } catch (e) {}
      return;
    }
    ensureCtx();
    if (!ctx) return;
    if (!osc) {
      osc = ctx.createOscillator();
      gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 1850;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
    }
    gain.gain.setTargetAtTime(0.035, ctx.currentTime, 0.01);
  }
  function toggle() {
    enabled = !enabled;
    if (enabled) ensureCtx(); else setOn(false);
    return enabled;
  }
  return { toggle, setOn, isEnabled: () => enabled };
})();

/* ===== Toast & Clipboard ===== */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}
function copyText(text, okMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
  } else fallbackCopy(text, okMsg);
}
function fallbackCopy(text, okMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(okMsg); } catch (e) { showToast('انسخ الكود يدوياً'); }
  ta.remove();
}
function copyCommentedCode() { copyText(FULL_COMMENTED_CODE, 'تم نسخ الكود كامل مع تعليقات مصرية ✓'); }

/* ===== Deck Engine ===== */
const Deck = (() => {
  let pageIndex = 0, beat = 0;
  const total = SLIDES.length;
  const wraps = Array.from(document.querySelectorAll('.pagewrap'));
  const POS_KEY = 'hcsr04-pro-deck-pos';
  const pad2 = (n) => String(n).padStart(2, '0');

  function updateReveal(wrap) {
    wrap.querySelectorAll('.st').forEach(el => el.classList.remove('in'));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      wrap.querySelectorAll('.st').forEach(el => el.classList.add('in'));
    }));
  }

  function spotlightCode(containerSel, attr, targetBeat, activeCls) {
    const box = document.querySelector(containerSel);
    if (!box) return;
    box.querySelectorAll('.ln').forEach(ln => {
      ln.classList.remove('active', 'active-blue', 'active-red', 'active-amber', 'dim');
      const v = ln.getAttribute(attr);
      if (v === null) return;
      if (parseInt(v, 10) === targetBeat) ln.classList.add(activeCls);
      else ln.classList.add('dim');
    });
  }

  function applyBeats(pIdx, b) {
    const slideNum = pIdx + 1;
    const wrap = wraps[pIdx];
    wrap.querySelectorAll('.beat-item').forEach(item => {
      const ib = parseInt(item.getAttribute('data-beat'), 10);
      item.classList.toggle('seen', ib <= b);
      item.classList.toggle('current', ib === b);
    });

    if (slideNum === 4) updateWiringDiagram(b);
    if (slideNum === 6) spotlightCode('#s3Code', 'data-s3', b, 'active');
    if (slideNum === 7) spotlightCode('#s4Code', 'data-s4', b, 'active');
    if (slideNum === 8) spotlightCode('#s5Code', 'data-s5', b, 'active-blue');
    if (slideNum === 9) {
      spotlightCode('#s6Code', 'data-s6', b, b === 1 ? 'active-red' : (b === 2 ? 'active-amber' : 'active-blue'));
      if (b === 1 || b === 2) setEchoScenario('none', true);
      else setEchoScenario('ok', true);
    }
    if (slideNum === 11) spotlightCode('#s8Code', 'data-s8', b, b === 1 ? 'active-blue' : (b === 2 ? 'active-amber' : 'active'));

    const meta = SLIDES[pIdx];
    const dotsBox = wrap.querySelector('.stage-dots');
    if (dotsBox) {
      dotsBox.innerHTML = '';
      for (let i = 0; i < meta.beats; i++) {
        const d = document.createElement('span');
        d.className = 'dot' + (i === b ? ' on' : (i < b ? ' done' : ''));
        d.title = `خطوة ${i + 1} من ${meta.beats}`;
        d.addEventListener('click', (e) => { e.stopPropagation(); setBeat(i); });
        dotsBox.appendChild(d);
      }
      if (meta.beats > 1) {
        const lbl = document.createElement('span');
        lbl.className = 'stage-label';
        lbl.textContent = `خطوة ${b + 1} / ${meta.beats}`;
        dotsBox.appendChild(lbl);
      }
    }
  }

  function updateHUD() {
    document.getElementById('hudCounter').textContent = `${pad2(pageIndex + 1)} / ${pad2(total)}`;
    const pct = ((pageIndex + (beat + 1) / Math.max(1, SLIDES[pageIndex].beats)) / total) * 100;
    document.getElementById('progressFill').style.width = `${Math.min(100, Math.max(2, pct))}%`;
    updateTeachPanel();
    document.querySelectorAll('.ov-card').forEach((c, idx) => c.classList.toggle('current', idx === pageIndex));
  }

  function persist() {
    try {
      sessionStorage.setItem(POS_KEY, JSON.stringify({ pageIndex, beat }));
      const u = new URL(location.href);
      u.searchParams.set('slide', String(pageIndex + 1));
      u.searchParams.set('beat', String(beat));
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }

  function goto(idx, b = 0) {
    pageIndex = Math.max(0, Math.min(total - 1, idx));
    beat = Math.max(0, Math.min(SLIDES[pageIndex].beats - 1, b));
    wraps.forEach((w, i) => w.classList.toggle('on', i === pageIndex));
    updateReveal(wraps[pageIndex]);
    applyBeats(pageIndex, beat);
    updateHUD();
    persist();
    // Simulator lives on Slide 13 (index 12)
    if (pageIndex === 12) Sim.resumeOnVisible();
    else Sim.pauseOffSlide();
  }

  function setBeat(b) {
    beat = Math.max(0, Math.min(SLIDES[pageIndex].beats - 1, b));
    applyBeats(pageIndex, beat);
    updateHUD();
    persist();
  }

  function next() {
    const boot = document.getElementById('bootOverlay');
    if (pageIndex === 0 && boot && !boot.classList.contains('out')) { dismissBoot(); return; }
    if (beat < SLIDES[pageIndex].beats - 1) setBeat(beat + 1);
    else if (pageIndex < total - 1) goto(pageIndex + 1, 0);
    else showToast('مبروك! خلصت الـ 18 شريحة من الصفر للاحتراف 🎉');
  }

  function prev() {
    if (beat > 0) setBeat(beat - 1);
    else if (pageIndex > 0) {
      const prevIdx = pageIndex - 1;
      goto(prevIdx, SLIDES[prevIdx].beats - 1);
    }
  }

  return { goto, setBeat, next, prev, state: () => ({ pageIndex, slide: pageIndex + 1, beat, total }) };
})();

/* ===== Stage Scaling & Keyboard ===== */
let deckZoom = 1;
function fitCanvas() {
  const base = Math.min((window.innerWidth - 16) / 1920, (window.innerHeight - 70) / 1080);
  document.documentElement.style.setProperty('--s', String(Math.max(0.18, base * deckZoom)));
}
function setZoom(next) { deckZoom = Math.min(2.2, Math.max(0.5, Math.round(next * 100) / 100)); fitCanvas(); }
window.addEventListener('resize', fitCanvas);
fitCanvas();

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey) {
    if (e.key === '+' || e.key === '=') { e.preventDefault(); setZoom(deckZoom * 1.1); return; }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); setZoom(deckZoom / 1.1); return; }
    if (e.key === '0') { e.preventDefault(); setZoom(1); return; }
  }
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key === 'Escape') { toggleOverview(false); toggleTeachPanel(false); toggleVivaModal(false); return; }
  if (e.key.toLowerCase() === 'm' || e.key.toLowerCase() === 'o') { toggleOverview(); return; }
  if (e.key.toLowerCase() === 'p') { toggleTeachPanel(); return; }
  if (e.key.toLowerCase() === 'f') { toggleFullscreen(); return; }
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); Deck.next(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); Deck.prev(); }
  else if (e.key === 'Home') Deck.goto(0, 0);
  else if (e.key === 'End') Deck.goto(SLIDES.length - 1, 0);
});

/* ===== Slide 1: Boot Intro ===== */
let bootDismissed = false;
function runBootIntro() {
  const boot = document.getElementById('bootOverlay'), term = document.getElementById('bootTerm');
  if (!boot || !term) return;
  const lines = [
    `<span class="p">$</span> arduino-cli compile --fqbn arduino:avr:uno ultrasonic_alarm.ino`,
    `<span class="m">  → Author:</span> Maryam Mahdi (مريم مهدي)`,
    `<span class="m">  → Mode:</span> ZERO TO PRO (18 Slides • Physics • Timing • Lab • Quiz)`,
    `<span class="m">  → Sketch uses</span> 3,148 bytes (9%) of flash memory.`,
    `<span class="ok">[OK]</span> Ready! Launching interactive Egyptian Arabic deck... <span class="cur"></span>`
  ];
  let idx = 0; term.innerHTML = '';
  const timer = setInterval(() => {
    if (bootDismissed) { clearInterval(timer); return; }
    if (idx < lines.length) { term.innerHTML += lines[idx++] + '\n'; }
    else { clearInterval(timer); setTimeout(() => { if (!bootDismissed) dismissBoot(); }, 850); }
  }, 420);
  boot.addEventListener('click', dismissBoot);
}
function dismissBoot() {
  if (bootDismissed) return;
  bootDismissed = true;
  document.getElementById('bootOverlay')?.classList.add('out');
}

/* ===== Slide 2: HIGH / LOW Voltage Demo ===== */
function setS2Signal(high) {
  const fill = document.getElementById('s2VoltFill');
  const badge = document.getElementById('s2VoltBadge');
  const state = document.getElementById('s2PinState');
  const hb = document.getElementById('s2HighBtn');
  const lb = document.getElementById('s2LowBtn');
  if (!fill) return;
  fill.classList.toggle('high', high);
  if (high) {
    badge.className = 'badge blue'; badge.textContent = '5V • HIGH';
    state.textContent = '← لمبة/بازر: شغال 🔊'; state.style.color = 'var(--blue)';
    hb.className = 'btn blue'; lb.className = 'btn ghost';
  } else {
    badge.className = 'badge gray'; badge.textContent = '0V • LOW';
    state.textContent = '← لمبة/بازر: مطفي'; state.style.color = 'var(--muted)';
    hb.className = 'btn ghost'; lb.className = 'btn active-tab';
  }
}

/* ===== Slide 3: Surface Reflection Simulator ===== */
function setSurface(type) {
  ['surfHard', 'surfAngled', 'surfSoft'].forEach(id => document.getElementById(id).className = 'btn ghost');
  const wall = document.getElementById('surfWall');
  const ret = document.getElementById('surfReturnPath');
  const txt = document.getElementById('surfResultTxt');
  const exp = document.getElementById('surfExplain');
  const badge = document.getElementById('surfBadge');

  if (type === 'hard') {
    document.getElementById('surfHard').className = 'btn active-tab';
    wall.setAttribute('transform', ''); wall.setAttribute('fill', '#cbd5e1'); wall.setAttribute('stroke', '#334155');
    ret.setAttribute('d', 'M450 100 L92 100'); ret.setAttribute('stroke', '#db2777'); ret.setAttribute('opacity', '1');
    badge.className = 'badge'; badge.textContent = '✓ انعكاس ممتاز';
    txt.setAttribute('fill', '#db2777'); txt.textContent = 'الموجة بترجع كاملة ومستقيمة ← قراءة دقيقة جداً!';
    exp.innerHTML = 'الأجسام الصلبة المستوية زي الحيطة أو الكرتونة أو الإيد بتعكس الصوت بقوة ناحية عين الاستقبال <b>R</b>.';
  } else if (type === 'angled') {
    document.getElementById('surfAngled').className = 'btn active-tab';
    wall.setAttribute('transform', 'rotate(28 477 85)'); wall.setAttribute('fill', '#fef3c7'); wall.setAttribute('stroke', '#d97706');
    ret.setAttribute('d', 'M455 68 L355 10'); ret.setAttribute('stroke', '#d97706'); ret.setAttribute('opacity', '1');
    badge.className = 'badge amber'; badge.textContent = '⚠ الصدى تاه!';
    txt.setAttribute('fill', '#b45309'); txt.textContent = 'الصوت ارتد لفوق بعيد عن الحساس ← No Echo أو قراءة غلط!';
    exp.innerHTML = 'لو الجسم مايل أكتر من ~30°، الموجة بتنعكس بعيد ومش بترجع للعين <b>R</b> — فتطلع <b>No Echo</b>!';
  } else {
    document.getElementById('surfSoft').className = 'btn red solid';
    wall.setAttribute('transform', ''); wall.setAttribute('fill', '#fee2e2'); wall.setAttribute('stroke', '#dc2626');
    ret.setAttribute('d', 'M450 100 L340 100'); ret.setAttribute('stroke', '#dc2626'); ret.setAttribute('opacity', '0.45');
    badge.className = 'badge red'; badge.textContent = '✕ امتصاص للصوت';
    txt.setAttribute('fill', '#dc2626'); txt.textContent = 'القماش والإسفنج بيمتصوا الموجات ← الصدى ضعيف أو معدوم!';
    exp.innerHTML = 'الأجسام الناعمة (هدوم، إسفنج، فرو، ستائر) بتمتص طاقة الموجة فوق الصوتية وممكن الحساس مايشوفهاش!';
  }
}

/* ===== Slide 4: Wiring Diagram Highlighter ===== */
function updateWiringDiagram(b) {
  const ids = {
    power: document.getElementById('wirePower'), trig: document.getElementById('wireTrig'),
    echo: document.getElementById('wireEcho'), buzz: document.getElementById('wireBuzz'),
    gnd1: document.getElementById('wireGnd1'), gnd2: document.getElementById('wireGnd2')
  };
  const lbl = document.getElementById('lblWireTxt'), ring = document.getElementById('w2BuzzRing');
  if (!ids.trig) return;
  Object.values(ids).forEach(el => el.classList.remove('wire-dim', 'wire-hot'));
  if (ring) ring.style.opacity = '0';
  if (b === 0) lbl.textContent = 'نظرة عامة على توصيل الدائرة';
  else if (b === 1) { Object.values(ids).forEach(e => e.classList.add('wire-dim')); ids.trig.classList.replace('wire-dim', 'wire-hot'); lbl.textContent = 'بن D7 (TRIG): إرسال نبضة 10µs للحساس'; }
  else if (b === 2) { Object.values(ids).forEach(e => e.classList.add('wire-dim')); ids.echo.classList.replace('wire-dim', 'wire-hot'); lbl.textContent = 'بن D6 (ECHO): استقبال زمن الصدى'; }
  else if (b === 3) { Object.values(ids).forEach(e => e.classList.add('wire-dim')); ids.buzz.classList.replace('wire-dim', 'wire-hot'); if (ring) ring.style.opacity = '1'; lbl.textContent = 'بن D8 (BUZZER): تشغيل الصفارة وقت الخطر'; }
  else if (b === 4) { Object.values(ids).forEach(e => e.classList.add('wire-dim')); [ids.power, ids.gnd1, ids.gnd2].forEach(e => e.classList.replace('wire-dim', 'wire-hot')); lbl.textContent = '5V لتشغيل الحساس + GND مشترك للكل'; }
}

/* ===== Slide 5: Big Picture Block Map ===== */
const BP_LINES = [
  [0, `<span class="tok-pp">#define</span> <span class="tok-fn">TRIG</span> <span class="tok-num">7</span>`, 1],
  [0, `<span class="tok-pp">#define</span> <span class="tok-fn">ECHO</span> <span class="tok-num">6</span>`, 2],
  [0, `<span class="tok-pp">#define</span> <span class="tok-fn">BUZZER</span> <span class="tok-num">8</span>`, 3],
  [0, `<span class="tok-pp">#define</span> <span class="tok-fn">SAFE_DISTANCE</span> <span class="tok-num">20</span>`, 5],
  [0, `<span class="tok-ty">unsigned long</span> duration;`, 7],
  [0, `<span class="tok-ty">float</span> distance;`, 8],
  [1, `<span class="tok-ty">void</span> <span class="tok-fn">setup</span>() {`, 10],
  [1, `  Serial.<span class="tok-fn">begin</span>(<span class="tok-num">9600</span>);`, 11],
  [1, `  <span class="tok-fn">pinMode</span>(TRIG, OUTPUT);`, 13],
  [1, `  <span class="tok-fn">pinMode</span>(ECHO, INPUT);`, 14],
  [1, `  <span class="tok-fn">pinMode</span>(BUZZER, OUTPUT);`, 15],
  [1, `  <span class="tok-fn">digitalWrite</span>(TRIG, LOW);`, 17],
  [1, `  <span class="tok-fn">digitalWrite</span>(BUZZER, LOW);`, 18],
  [1, `}`, 19],
  [2, `<span class="tok-ty">void</span> <span class="tok-fn">loop</span>() {`, 21],
  [2, `  <span class="tok-fn">digitalWrite</span>(TRIG, LOW); <span class="tok-fn">delayMicroseconds</span>(<span class="tok-num">2</span>);`, 22],
  [2, `  <span class="tok-fn">digitalWrite</span>(TRIG, HIGH); <span class="tok-fn">delayMicroseconds</span>(<span class="tok-num">10</span>);`, 25],
  [2, `  <span class="tok-fn">digitalWrite</span>(TRIG, LOW);`, 27],
  [2, `  duration = <span class="tok-fn">pulseIn</span>(ECHO, HIGH, <span class="tok-num">30000UL</span>);`, 29],
  [2, `  <span class="tok-kw">if</span> (duration == <span class="tok-num">0</span>) { Serial.<span class="tok-fn">println</span>(<span class="tok-str">"No Echo"</span>); <span class="tok-kw">return</span>; }`, 31],
  [3, `  distance = duration * <span class="tok-num">0.0343</span> / <span class="tok-num">2.0</span>;`, 38],
  [3, `  Serial.<span class="tok-fn">print</span>(<span class="tok-str">"Distance: "</span>);`, 40],
  [3, `  Serial.<span class="tok-fn">print</span>(distance);`, 41],
  [3, `  Serial.<span class="tok-fn">println</span>(<span class="tok-str">" cm"</span>);`, 42],
  [4, `  <span class="tok-kw">if</span> (distance &lt; SAFE_DISTANCE) <span class="tok-fn">digitalWrite</span>(BUZZER, HIGH);`, 44],
  [4, `  <span class="tok-kw">else</span> <span class="tok-fn">digitalWrite</span>(BUZZER, LOW);`, 47],
  [4, `  <span class="tok-fn">delay</span>(<span class="tok-num">100</span>);`, 51],
  [4, `}`, 52]
];
const BP_CLS = ['active', 'active-blue', 'active-blue', 'active-amber', 'active-red'];
function initBP() {
  const el = document.getElementById('bpCode');
  if (!el) return;
  el.innerHTML = BP_LINES.map(([blk, html, num]) => `<div class="ln" data-bpblk="${blk}"><span class="lnum">${num}</span>${html}</div>`).join('');
  selectBP(0);
}
function selectBP(idx) {
  document.querySelectorAll('#bpList .bp-block').forEach((b, i) => b.classList.toggle('on', i === idx));
  document.getElementById('bpTag').textContent = `BLOCK ${idx + 1} / 5`;
  document.querySelectorAll('#bpCode .ln').forEach(ln => {
    ln.classList.remove('active', 'active-blue', 'active-red', 'active-amber', 'dim');
    if (parseInt(ln.getAttribute('data-bpblk'), 10) === idx) ln.classList.add(BP_CLS[idx]);
    else ln.classList.add('dim');
  });
}

/* ===== Slide 8: Trigger Pulse Button ===== */
function initTriggerSlide() {
  const btn = document.getElementById('btnFireTrig'), wave = document.getElementById('trigWave'),
        dot = document.getElementById('trigPulseDot'), burst = document.getElementById('trigBurst');
  if (!btn || !wave) return;
  btn.addEventListener('click', () => {
    wave.classList.remove('on'); void wave.offsetWidth; wave.classList.add('on');
    dot.setAttribute('opacity', '1');
    burst.style.transition = 'none'; burst.setAttribute('opacity', '0.25'); burst.setAttribute('transform', 'translate(118,45)');
    [{ x: 55, y: 140, t: 0 }, { x: 185, y: 140, t: 220 }, { x: 185, y: 45, t: 320 },
     { x: 485, y: 45, t: 880 }, { x: 485, y: 140, t: 980 }, { x: 705, y: 140, t: 1220 }].forEach(p => {
      setTimeout(() => { dot.style.transition = 'cx 0.2s linear, cy 0.1s linear'; dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); }, p.t);
    });
    setTimeout(() => { burst.style.transition = 'transform 0.9s ease-out, opacity 0.9s ease-out'; burst.setAttribute('opacity', '1'); burst.setAttribute('transform', 'translate(220,45)'); }, 980);
    setTimeout(() => dot.setAttribute('opacity', '0'), 1500);
  });
}

/* ===== Slide 9: Echo Scenario Switcher (Dual Channel) ===== */
function setEchoScenario(mode, silent = false) {
  const okBtn = document.getElementById('echoOkBtn'), failBtn = document.getElementById('echoFailBtn'),
        path = document.getElementById('echoScopePath'), box = document.getElementById('echoMeasureBox'),
        badge = document.getElementById('echoBadge'), lbl = document.getElementById('echoScopeLbl');
  if (!path) return;
  if (mode === 'ok') {
    okBtn.className = 'btn active-tab'; failBtn.className = 'btn ghost';
    path.setAttribute('d', 'M70 182 H265 V146 H560 V182 H710'); path.setAttribute('stroke', '#db2777');
    box.setAttribute('x', '265'); box.setAttribute('width', '295');
    box.setAttribute('fill', 'rgba(219,39,119,0.08)'); box.setAttribute('stroke', '#db2777');
    badge.className = 'badge'; badge.textContent = 'duration = 1166 µs (~20 cm)';
    lbl.setAttribute('fill', '#db2777'); lbl.textContent = 'duration = pulseIn() بيقيس العرض ده';
    if (!silent) Deck.setBeat(0);
  } else {
    okBtn.className = 'btn ghost'; failBtn.className = 'btn red solid';
    path.setAttribute('d', 'M70 182 H710'); path.setAttribute('stroke', '#dc2626');
    box.setAttribute('x', '265'); box.setAttribute('width', '405');
    box.setAttribute('fill', 'rgba(220,38,38,0.07)'); box.setAttribute('stroke', '#dc2626');
    badge.className = 'badge red'; badge.textContent = 'duration = 0 → "No Echo" (Timeout!)';
    lbl.setAttribute('fill', '#dc2626'); lbl.textContent = 'عدّت 30,000 µs ومفيش صدى → return;';
    if (!silent) Deck.setBeat(1);
  }
}

/* ===== Slide 10: Distance Calculator + Temperature Slider ===== */
function initCalcSlide() {
  const slider = document.getElementById('calcSlider');
  const tempSlider = document.getElementById('tempSlider');
  if (!slider || !tempSlider) return;

  function update() {
    const dur = parseFloat(slider.value);
    const temp = parseFloat(tempSlider.value);
    const speedMs = 331.3 + 0.606 * temp;          // m/s
    const speedCmUs = speedMs / 10000;             // cm/µs
    const totalCm = dur * speedCmUs;
    const dist = totalCm / 2.0;

    document.getElementById('calcDurLbl').textContent = `${dur.toFixed(0)} µs`;
    document.getElementById('calcDurChip').textContent = `${dur.toFixed(0)} µs`;
    document.getElementById('calcTempLbl').textContent = `${temp}°C (${speedMs.toFixed(1)} m/s)`;
    document.getElementById('calcSpeedChip').textContent = `${speedCmUs.toFixed(4)} cm/µs`;
    document.getElementById('calcResChip').textContent = `${dist.toFixed(2)} cm`;
    document.getElementById('calcTotalTxt').textContent = `${totalCm.toFixed(2)} cm`;
    document.getElementById('calcOneWayTxt').textContent = `÷ 2 = ${dist.toFixed(2)} cm`;

    const ratio = (dur - 150) / (20000 - 150);
    const x = Math.round(480 + ratio * 660);
    document.getElementById('calcObj').setAttribute('x', x);
    document.getElementById('calcObjLbl').setAttribute('x', x + 22);
    document.getElementById('calcObjLbl').textContent = `${dist.toFixed(1)} cm`;
    document.getElementById('goLine').setAttribute('x2', x - 8);
    document.getElementById('retLine').setAttribute('x1', x - 8);
    const mid = Math.round((186 + x - 8) / 2);
    document.getElementById('goTxt').setAttribute('x', mid);
    document.getElementById('retTxt').setAttribute('x', mid);
  }
  slider.addEventListener('input', update);
  tempSlider.addEventListener('input', update);
  update();
}

/* ===== Slide 11: Serial Monitor Demo (3 modes) ===== */
function setSerialMode(mode) {
  const term = document.getElementById('s8Term'), tag = document.getElementById('serModeTag'),
        fname = document.getElementById('serFname'),
        gb = document.getElementById('serGoodBtn'), bb = document.getElementById('serBadBtn'), bd = document.getElementById('serBaudBtn');
  if (!term) return;
  gb.className = 'btn ghost'; bb.className = 'btn ghost'; bd.className = 'btn ghost';
  if (mode === 'good') {
    gb.className = 'btn active-tab'; tag.textContent = 'CLEAN OUTPUT'; tag.style.color = 'var(--accent)';
    fname.textContent = 'Serial Monitor — COM3 • 9600 baud';
    term.innerHTML = `<div class="term-line safe">Distance: 24.51 cm</div><div class="term-line safe">Distance: 21.10 cm</div><div class="term-line danger">Distance: 14.32 cm</div><div class="term-line warn">No Echo</div><div class="term-line"><span class="cur"></span></div>`;
  } else if (mode === 'bad') {
    bb.className = 'btn red solid'; tag.textContent = 'MESSY OUTPUT'; tag.style.color = 'var(--red)';
    fname.textContent = 'Serial Monitor — COM3 • 9600 baud';
    term.innerHTML = `<div class="term-line danger">Distance: </div><div class="term-line danger">24.51</div><div class="term-line danger"> cm</div><div class="term-line" style="color:var(--muted);font-size:18px;margin-top:8px;">// كل حتة نزلت في سطر لوحدها!</div>`;
  } else {
    bd.className = 'btn red solid'; tag.textContent = 'BAUD MISMATCH!'; tag.style.color = 'var(--red)';
    fname.textContent = 'Serial Monitor — COM3 • 115200 baud (WRONG!)';
    term.innerHTML = `<div class="term-line warn">⸮x⸮⸮~⸮@⸮⸮p⸮⸮!#⸮⸮</div><div class="term-line warn">⸮⸮$f⸮⸮⸮⸮~q⸮⸮⸮⸮</div><div class="term-line" style="color:var(--muted);font-size:18px;margin-top:10px;">// الكود بيبعت على 9600 والمونيتور بيقرا على 115200!</div>`;
  }
}

/* ===== Slide 12: Interactive if/else Tester ===== */
function setS9Dist(val) { const s = document.getElementById('s9Slider'); if (s) { s.value = val; updateS9(val); } }
function updateS9(raw) {
  const d = parseFloat(raw), SAFE = 20, isDanger = d < SAFE;
  document.getElementById('s9DistVal').textContent = `${d.toFixed(1)} cm`;
  document.getElementById('s9DistVal').style.color = isDanger ? 'var(--red)' : 'var(--accent)';
  document.getElementById('s9CondExpr').textContent = `${d.toFixed(1)} < ${SAFE} → ${isDanger ? 'TRUE ✓ (خطر!)' : 'FALSE ✕ (أمان)'}`;
  document.getElementById('s9FlowCond').className = 'flow-node ' + (isDanger ? 'on-red' : 'on-green');
  document.getElementById('s9FlowTrue').className = 'flow-node ' + (isDanger ? 'on-red' : '');
  document.getElementById('s9FlowFalse').className = 'flow-node ' + (!isDanger ? 'on-green' : '');
  ['s9LnIf', 's9LnOn', 's9LnOff', 's9LnDelay'].forEach(id => document.getElementById(id).classList.remove('active', 'active-red', 'active-blue', 'dim'));
  document.getElementById('s9LnIf').classList.add('active-blue');
  if (isDanger) { document.getElementById('s9LnOn').classList.add('active-red'); document.getElementById('s9LnOff').classList.add('dim'); }
  else { document.getElementById('s9LnOff').classList.add('active'); document.getElementById('s9LnOn').classList.add('dim'); }
}

/* ===== Slide 13: Full Live Simulator ===== */
const SIM_CODE_LINES = [
  [1, `<span class="tok-pp">#define</span> <span class="tok-fn">TRIG</span> <span class="tok-num">7</span>`],
  [2, `<span class="tok-pp">#define</span> <span class="tok-fn">ECHO</span> <span class="tok-num">6</span>`],
  [3, `<span class="tok-pp">#define</span> <span class="tok-fn">BUZZER</span> <span class="tok-num">8</span>`],
  [5, `<span class="tok-pp">#define</span> <span class="tok-fn">SAFE_DISTANCE</span> <span class="tok-num">20</span>`],
  [7, `<span class="tok-ty">unsigned long</span> duration;`],
  [8, `<span class="tok-ty">float</span> distance;`],
  [21, `<span class="tok-ty">void</span> <span class="tok-fn">loop</span>() {`],
  [22, `  <span class="tok-fn">digitalWrite</span>(TRIG, LOW); <span class="tok-fn">delayMicroseconds</span>(<span class="tok-num">2</span>);`],
  [25, `  <span class="tok-fn">digitalWrite</span>(TRIG, HIGH); <span class="tok-fn">delayMicroseconds</span>(<span class="tok-num">10</span>);`],
  [27, `  <span class="tok-fn">digitalWrite</span>(TRIG, LOW);`],
  [29, `  duration = <span class="tok-fn">pulseIn</span>(ECHO, HIGH, <span class="tok-num">30000UL</span>);`],
  [31, `  <span class="tok-kw">if</span> (duration == <span class="tok-num">0</span>) {`],
  [32, `    <span class="tok-fn">digitalWrite</span>(BUZZER, LOW);`],
  [33, `    Serial.<span class="tok-fn">println</span>(<span class="tok-str">"No Echo"</span>);`],
  [35, `    <span class="tok-fn">delay</span>(<span class="tok-num">100</span>); <span class="tok-kw">return</span>;`],
  [36, `  }`],
  [38, `  distance = duration * <span class="tok-num">0.0343</span> / <span class="tok-num">2.0</span>;`],
  [40, `  Serial.<span class="tok-fn">print</span>(<span class="tok-str">"Distance: "</span>);`],
  [41, `  Serial.<span class="tok-fn">print</span>(distance);`],
  [42, `  Serial.<span class="tok-fn">println</span>(<span class="tok-str">" cm"</span>);`],
  [44, `  <span class="tok-kw">if</span> (distance &lt; SAFE_DISTANCE) {`],
  [45, `    <span class="tok-fn">digitalWrite</span>(BUZZER, HIGH);`],
  [47, `  } <span class="tok-kw">else</span> {`],
  [48, `    <span class="tok-fn">digitalWrite</span>(BUZZER, LOW);`],
  [49, `  }`],
  [51, `  <span class="tok-fn">delay</span>(<span class="tok-num">100</span>);`],
  [52, `}`]
];
function clearSimSerial() { const out = document.getElementById('simSerialOut'); if (out) out.innerHTML = ''; }

const Sim = (() => {
  let running = true, slowMode = false, noEcho = false, trueDist = 35, safeDist = 20, phase = 0, timer = null, onSlide = false, buzzOn = false;
  const distToX = (cm) => 175 + (cm / 100) * (880 - 175);
  function renderCode() {
    const body = document.getElementById('simCodeBody');
    if (body) body.innerHTML = SIM_CODE_LINES.map(([num, html]) => `<div class="ln" data-simln="${num}"><span class="lnum">${num}</span>${html}</div>`).join('');
  }
  function highlightLine(lineNum, cls = 'active') {
    document.querySelectorAll('#simCodeBody .ln').forEach(el => {
      el.classList.remove('active', 'active-blue', 'active-red', 'active-amber');
      if (parseInt(el.getAttribute('data-simln'), 10) === lineNum) el.classList.add(cls);
    });
  }
  function appendSerial(text, cls = '') {
    const out = document.getElementById('simSerialOut'); if (!out) return;
    const div = document.createElement('div'); div.className = 'term-line ' + cls;
    div.innerHTML = `<span class="ts">${new Date().toTimeString().slice(0, 8)}</span><span>${text}</span>`;
    out.appendChild(div); while (out.children.length > 26) out.removeChild(out.firstChild); out.scrollTop = out.scrollHeight;
  }
  function updateGeometry() {
    const obs = document.getElementById('simObstacle'), safeLine = document.getElementById('simSafeLine'),
          safeZone = document.getElementById('simSafeZone'), safeTxt = document.getElementById('simSafeTxt');
    if (!obs) return;
    const sx = distToX(safeDist);
    safeLine.setAttribute('x1', sx); safeLine.setAttribute('x2', sx);
    safeZone.setAttribute('width', Math.max(0, sx - 175));
    safeTxt.setAttribute('x', sx); safeTxt.textContent = `SAFE=${safeDist}`;
    if (noEcho) {
      obs.style.opacity = '0.18'; obs.querySelector('rect').setAttribute('x', 825);
      obs.querySelector('text').setAttribute('x', 844); obs.querySelector('text').setAttribute('transform', 'rotate(-90 844 96)');
    } else {
      obs.style.opacity = '1'; const ox = distToX(trueDist); obs.querySelector('rect').setAttribute('x', ox);
      obs.querySelector('text').setAttribute('x', ox + 19); obs.querySelector('text').setAttribute('transform', `rotate(-90 ${ox + 19} 96)`);
    }
  }
  function setLEDs(trig, echo, buzz) {
    document.getElementById('ledTrig').setAttribute('fill', trig ? '#7dd3fc' : '#1e293b');
    document.getElementById('ledEcho').setAttribute('fill', echo ? '#f472b6' : '#1e293b');
    document.getElementById('ledBuzz').setAttribute('fill', buzz ? '#ef4444' : '#1e293b');
    document.getElementById('simBuzzCore').setAttribute('fill', buzz ? '#dc2626' : '#334155');
    document.getElementById('simBuzzHalo').setAttribute('opacity', buzz ? '1' : '0');
    document.getElementById('simBuzzHalo').setAttribute('class', buzz ? 'buzzer-pulse' : '');
    const bTxt = document.getElementById('simBuzzTxt'); bTxt.textContent = buzz ? 'ON!' : 'OFF'; bTxt.setAttribute('fill', buzz ? '#dc2626' : '#475569');
    buzzOn = buzz; AudioBeep.setOn(onSlide && running && buzzOn);
  }
  function animateWave(dir) {
    const tx = document.getElementById('simWaveTx'), rx = document.getElementById('simWaveRx'), endX = noEcho ? 890 : distToX(trueDist);
    if (dir === 'tx') { tx.setAttribute('opacity', '1'); rx.setAttribute('opacity', '0'); tx.style.transition = 'none'; tx.setAttribute('cx', 180); requestAnimationFrame(() => { tx.style.transition = `cx ${slowMode ? 0.55 : 0.22}s linear`; tx.setAttribute('cx', endX); }); }
    else if (dir === 'rx' && !noEcho) { tx.setAttribute('opacity', '0'); rx.setAttribute('opacity', '1'); rx.style.transition = 'none'; rx.setAttribute('cx', endX); requestAnimationFrame(() => { rx.style.transition = `cx ${slowMode ? 0.55 : 0.22}s linear`; rx.setAttribute('cx', 180); }); }
    else { tx.setAttribute('opacity', '0'); rx.setAttribute('opacity', '0'); }
  }
  function tick() {
    if (!onSlide || !running) return;
    const dur = noEcho ? 0 : Math.round((trueDist * 2) / 0.0343);
    const calcDist = noEcho ? null : (dur * 0.0343) / 2.0;
    const pTag = document.getElementById('simPhaseTag'), eBar = document.getElementById('simExplainBar'), badge = document.getElementById('simStatusBadge');
    if (phase === 0) { highlightLine(22, 'active-blue'); pTag.textContent = 'TRIG LOW'; eBar.textContent = 'بنصفر بن TRIG لمدة 2µs عشان الحافة تكون نضيفة'; setLEDs(false, false, buzzOn); animateWave('none'); }
    else if (phase === 1) { highlightLine(25, 'active-blue'); pTag.textContent = 'TRIG 10µs'; eBar.textContent = 'نبعت نبضة HIGH لمدة 10µs → الحساس يطلق 8 موجات 40kHz!'; setLEDs(true, false, buzzOn); animateWave('tx'); }
    else if (phase === 2) { highlightLine(29, 'active'); pTag.textContent = 'PULSEIN()'; eBar.textContent = noEcho ? 'بنستنى صدى... عدّت 30,000µs ومفيش رد!' : `الصوت خبط في الجسم وراجع! pulseIn بتقيس ${dur} µs`; setLEDs(false, !noEcho, buzzOn); animateWave('rx'); document.getElementById('mDur').textContent = noEcho ? '0' : String(dur); }
    else if (phase === 3) {
      animateWave('none');
      if (noEcho) {
        highlightLine(33, 'active-amber'); pTag.textContent = 'NO ECHO!'; eBar.textContent = 'duration == 0 → نطفي البازر، نطبع "No Echo"، ونعمل return;';
        setLEDs(false, false, false); appendSerial('No Echo', 'warn');
        document.getElementById('mDist').textContent = '---'; document.getElementById('mCond').textContent = 'skip'; document.getElementById('mBuzz').textContent = 'LOW';
        document.getElementById('mDurPill').className = 'metric-pill warn'; document.getElementById('mDistPill').className = 'metric-pill'; document.getElementById('mCondPill').className = 'metric-pill'; document.getElementById('mBuzzPill').className = 'metric-pill';
        badge.className = 'badge amber'; badge.textContent = 'NO ECHO • RETURN'; phase = 5; scheduleNext(); return;
      } else { highlightLine(38, 'active'); pTag.textContent = 'CALC MATH'; eBar.textContent = `${dur} × 0.0343 ÷ 2.0 = ${calcDist.toFixed(2)} cm`; document.getElementById('mDist').textContent = calcDist.toFixed(2); document.getElementById('mDurPill').className = 'metric-pill'; }
    } else if (phase === 4) { highlightLine(42, 'active-blue'); pTag.textContent = 'SERIAL OUT'; const isDanger = calcDist < safeDist; appendSerial(`Distance: ${calcDist.toFixed(2)} cm`, isDanger ? 'danger' : 'safe'); eBar.textContent = `طباعة: Distance: ${calcDist.toFixed(2)} cm`; }
    else if (phase === 5) {
      if (noEcho) { highlightLine(35, 'active-amber'); pTag.textContent = 'RETURN;'; }
      else {
        const isDanger = calcDist < safeDist; highlightLine(isDanger ? 45 : 48, isDanger ? 'active-red' : 'active');
        pTag.textContent = isDanger ? 'ALARM HIGH' : 'SAFE LOW'; setLEDs(false, false, isDanger);
        document.getElementById('mCond').textContent = isDanger ? 'true' : 'false'; document.getElementById('mBuzz').textContent = isDanger ? 'HIGH' : 'LOW';
        document.getElementById('mCondPill').className = 'metric-pill ' + (isDanger ? 'danger' : 'safe'); document.getElementById('mBuzzPill').className = 'metric-pill ' + (isDanger ? 'danger' : 'safe'); document.getElementById('mDistPill').className = 'metric-pill ' + (isDanger ? 'danger' : 'safe');
        badge.className = 'badge ' + (isDanger ? 'red' : ''); badge.textContent = isDanger ? 'DANGER • HIGH' : 'SAFE • LOW';
        eBar.textContent = isDanger ? `${calcDist.toFixed(1)} < ${safeDist} → TRUE → صفارة الإنذار شغالة!` : `${calcDist.toFixed(1)} < ${safeDist} → FALSE → البازر ساكت`;
      }
    } else { highlightLine(51, 'active'); pTag.textContent = 'DELAY 100ms'; eBar.textContent = 'انتظار 100 ملي ثانية قبل القياس اللي بعده...'; }
    phase = (phase + 1) % 7; scheduleNext();
  }
  function scheduleNext() { clearTimeout(timer); if (!onSlide || !running) return; timer = setTimeout(tick, slowMode ? 880 : 250); }
  function init() {
    renderCode(); updateGeometry();
    const distSlider = document.getElementById('simDistSlider'), safeSlider = document.getElementById('simSafeSlider'),
          playBtn = document.getElementById('simPlayBtn'), slowBtn = document.getElementById('simSlowBtn'),
          noEchoBtn = document.getElementById('simNoEchoBtn'), soundBtn = document.getElementById('simSoundBtn');
    distSlider.addEventListener('input', () => { trueDist = parseFloat(distSlider.value); noEcho = false; noEchoBtn.className = 'btn red'; document.getElementById('simDistLbl').textContent = `${trueDist.toFixed(1)} cm`; updateGeometry(); });
    safeSlider.addEventListener('input', () => { safeDist = parseInt(safeSlider.value, 10); document.getElementById('simSafeLbl').textContent = `${safeDist} cm`; updateGeometry(); });
    playBtn.addEventListener('click', () => { running = !running; playBtn.textContent = running ? '⏸ إيقاف مؤقت' : '▶ تشغيل'; if (running) scheduleNext(); else AudioBeep.setOn(false); });
    slowBtn.addEventListener('click', () => { slowMode = !slowMode; slowBtn.className = slowMode ? 'btn active-tab' : 'btn soft'; slowBtn.textContent = slowMode ? '🐢 بطيء: شغال' : '🐢 خطوة خطوة'; });
    noEchoBtn.addEventListener('click', () => { noEcho = !noEcho; noEchoBtn.className = noEcho ? 'btn red solid' : 'btn red'; noEchoBtn.textContent = noEcho ? '✓ رجّع الجسم' : '🚫 شيل الجسم (No Echo)'; document.getElementById('simDistLbl').textContent = noEcho ? 'No Object' : `${trueDist.toFixed(1)} cm`; updateGeometry(); });
    soundBtn.addEventListener('click', () => { const en = AudioBeep.toggle(); soundBtn.className = en ? 'btn active-tab' : 'btn ghost'; soundBtn.textContent = en ? '🔊 صوت البازر: شغال' : '🔇 صوت البازر: مقفول'; AudioBeep.setOn(en && onSlide && running && buzzOn); });
  }
  return { init, resumeOnVisible: () => { onSlide = true; scheduleNext(); }, pauseOffSlide: () => { onSlide = false; clearTimeout(timer); AudioBeep.setOn(false); } };
})();

/* ===== Slide 15: Pro Upgrades ===== */
const UPGRADES = [
  {
    tab: '🚗 حساس ركن العربية',
    fname: 'parking_sensor.ino',
    badge: 'UPGRADE 01',
    title: 'صفارة ذكية بتسرع كل ما الجسم يقرب!',
    desc: 'بدل ما البازر يكون يا إما شغال أو مطفي، بنستخدم Passive Buzzer ودالة map() عشان نحول المسافة لتردد أو زمن تقطيع بيزيد كل ما تقرب للحيطة!',
    bullets: ['استخدام <code>map(distance, 5, 50, 2000, 500)</code>', 'الـ <code>tone(BUZZER, freq)</code> بتغيّر نغمة الصوت', 'تقدر تستخدم <code>noTone(BUZZER)</code> لما الجسم يبعد'],
    code: `// يحتاج Passive Buzzer على Pin 8
if (distance < 5) {
  tone(BUZZER, 2200);          // خطر شديد: صوت متصل!
} else if (distance < 40) {
  int gap = map(distance, 5, 40, 40, 350);
  tone(BUZZER, 1600);
  delay(50);
  noTone(BUZZER);
  delay(gap);                  // كل ما يقرب gap يصغر!
} else {
  noTone(BUZZER);              // أمان: سكوت تام
}`
  },
  {
    tab: '🚦 مؤشر 3 لمبات LED',
    fname: 'zone_leds.ino',
    badge: 'UPGRADE 02',
    title: 'نظام ألوان: أخضر / أصفر / أحمر!',
    desc: 'بنقسم المسافة لـ 3 مناطق أمان واضحة بالعين: أمان (أخضر)، تحذير (أصفر)، وخطر + صفارة (أحمر) — مثالي لمشاريع الجامعة والعملي!',
    bullets: ['أخضر D9 (أكبر من 40 سم)', 'أصفر D10 (بين 20 و 40 سم)', 'أحمر D11 + بازر (أقل من 20 سم)'],
    code: `#define LED_G 9
#define LED_Y 10
#define LED_R 11

// جوه setup() نعمل pinMode OUTPUT للتلاتة
if (distance < 20) {
  digitalWrite(LED_R, HIGH);
  digitalWrite(LED_Y, LOW);
  digitalWrite(LED_G, LOW);
  digitalWrite(BUZZER, HIGH);
} else if (distance < 40) {
  digitalWrite(LED_R, LOW);
  digitalWrite(LED_Y, HIGH);
  digitalWrite(LED_G, LOW);
  digitalWrite(BUZZER, LOW);
} else {
  digitalWrite(LED_R, LOW);
  digitalWrite(LED_Y, LOW);
  digitalWrite(LED_G, HIGH);
  digitalWrite(BUZZER, LOW);
}`
  },
  {
    tab: '📈 فلتر تنعيم القراءات',
    fname: 'moving_average.ino',
    badge: 'UPGRADE 03',
    title: 'فلتر Moving Average لمنع الرعشة!',
    desc: 'القراءة الواحدة ممكن يظهر فيها نويز لحظي يشغّل الإنذار بالغلط. بناخد متوسط 3 قراءات صحيحة عشان نطلع مسافة ناعمة ومستقرة جداً!',
    bullets: ['تجاهل أي قراءة duration == 0', 'حساب المتوسط يقتل القراءات الشاذة (Spikes)', 'ممكن تزودها لـ 5 قراءات أو Median Filter!'],
    code: `float readSmoothDistance() {
  float sum = 0;
  int valid = 0;
  for (int i = 0; i < 3; i++) {
    digitalWrite(TRIG, LOW); delayMicroseconds(2);
    digitalWrite(TRIG, HIGH); delayMicroseconds(10);
    digitalWrite(TRIG, LOW);
    unsigned long d = pulseIn(ECHO, HIGH, 30000UL);
    if (d > 0) {
      sum += d * 0.0343 / 2.0;
      valid++;
    }
    delay(30);
  }
  return (valid > 0) ? (sum / valid) : -1;
}`
  }
];
let currentUpgIdx = 0;
function initUpgrades() {
  const tabsEl = document.getElementById('upgTabs'); if (!tabsEl) return;
  function selectUpg(i) {
    currentUpgIdx = i;
    const u = UPGRADES[i];
    tabsEl.querySelectorAll('.upg-tab').forEach((t, idx) => t.classList.toggle('on', idx === i));
    document.getElementById('upgFname').textContent = u.fname;
    document.getElementById('upgBadge').textContent = u.badge;
    document.getElementById('upgTitle').textContent = u.title;
    document.getElementById('upgDesc').textContent = u.desc;
    document.getElementById('upgBullets').innerHTML = u.bullets.map(b => `<li>${b}</li>`).join('');
    document.getElementById('upgCode').textContent = u.code;
  }
  tabsEl.innerHTML = UPGRADES.map((u, i) => `<button class="upg-tab" data-ui="${i}">${u.tab}</button>`).join('');
  tabsEl.querySelectorAll('.upg-tab').forEach(b => b.addEventListener('click', () => selectUpg(parseInt(b.dataset.ui, 10))));
  selectUpg(0);
}
function copyUpgradeCode() { copyText(UPGRADES[currentUpgIdx].code, `تم نسخ كود ${UPGRADES[currentUpgIdx].fname} ✓`); }

/* ===== Slide 16: Common Bugs ===== */
const BUGS = [
  { tab: '1. عكس TRIG و ECHO', title: 'عكس سلكي TRIG و ECHO', bad: `#define TRIG 6   // متوصل بـ ECHO!\n#define ECHO 7   // متوصل بـ TRIG!`, why: 'الأردوينو هيبعت النبضة على رجل الاستقبال ويستنى الصدى على رجل الإرسال — فالنتيجة دايماً No Echo أو صفر!', good: `#define TRIG 7   // -> TRIG في الحساس\n#define ECHO 6   // -> ECHO في الحساس`, fix: 'راجع السلكتين على البوردة وتأكد إن الأرقام في #define مطابقة للبنات الحقيقية.' },
  { tab: '2. نسيان ÷ 2.0', title: 'نسيان القسمة على 2.0', bad: `distance = duration * 0.0343;`, why: 'الزمن اللي pulseIn بترجعه هو زمن الذهاب والعودة! لو الحيطة على بعد 20 سم، الكود هيقولك 40 سم!', good: `distance = duration * 0.0343 / 2.0;`, fix: 'لازم تقسم على 2.0 عشان تجيب مسافة الجسم بس (اتجاه واحد).' },
  { tab: '3. نسيان return;', title: 'نسيان return; في No Echo', bad: `if (duration == 0) {\n  digitalWrite(BUZZER, LOW);\n  Serial.println("No Echo");\n  // مفيش return هنا!\n}`, why: 'الكود هينزل يحسب 0 × 0.0343 / 2 = 0.0 cm! وبما إن 0 < 20 فالبازر هيشتغل ويزعجك مع إن مفيش جسم!', good: `if (duration == 0) {\n  digitalWrite(BUZZER, LOW);\n  Serial.println("No Echo");\n  delay(100);\n  return;\n}`, fix: 'return; بتخرج من الدورة الحالية وتبدأ loop() من جديد فوراً.' },
  { tab: '4. int بدل unsigned long', title: 'تخزين duration في متغير int', bad: `int duration = pulseIn(ECHO, HIGH, 30000UL);`, why: 'على Arduino Uno نوع int آخره 32,767 وبعدها بيقلب رقم سالب (Overflow)! لو استخدمت timeout أكبر، الحساب كله هيبوظ.', good: `unsigned long duration;\nduration = pulseIn(ECHO, HIGH, 30000UL);`, fix: 'استخدم unsigned long دايماً مع دالة pulseIn() لأنها نفسها بترجع unsigned long.' },
  { tab: '5. نسيان Timeout', title: 'نسيان 30000UL في pulseIn', bad: `duration = pulseIn(ECHO, HIGH);`, why: 'الـ Timeout الافتراضي هو 1,000,000 µs (ثانية كاملة!) — الجهاز هيبقى تقيل ويعلق كل ما تبعد عن الجسم.', good: `duration = pulseIn(ECHO, HIGH, 30000UL);`, fix: '30,000 µs (30ms) كفاية جداً لمدى الحساس وتخلي الاستجابة سريعة وناعمة.' }
];
function initBugs() {
  const tabsEl = document.getElementById('bugTabs'); if (!tabsEl) return;
  function selectBug(idx) {
    const b = BUGS[idx];
    tabsEl.querySelectorAll('.bug-tab').forEach((t, i) => t.classList.toggle('on', i === idx));
    document.getElementById('bugTitle').textContent = b.title;
    document.getElementById('bugBadCode').textContent = b.bad;
    document.getElementById('bugWhy').textContent = b.why;
    document.getElementById('bugGoodCode').textContent = b.good;
    document.getElementById('bugFixText').textContent = b.fix;
  }
  tabsEl.innerHTML = BUGS.map((b, i) => `<button class="bug-tab" data-bi="${i}">${b.tab}</button>`).join('');
  tabsEl.querySelectorAll('.bug-tab').forEach(btn => btn.addEventListener('click', () => selectBug(parseInt(btn.dataset.bi, 10))));
  selectBug(0);
}

/* ===== Slide 17: Trace the Code Exam Challenges ===== */
const TRACES = [
  { input: 'duration = 583 µs', q: 'إيه اللي هيتطبع على الـ Serial وحالة البازر؟', cls: 'red',
    ans: '<b>583 × 0.0343 ÷ 2.0 ≈ 10.00 cm</b><br>المخرجات: <span class="ic">Distance: 10.00 cm</span><br>الشرط: <b>10.00 &lt; 20 → TRUE</b> ← البازر <b>HIGH (شغال!)</b>' },
  { input: 'duration = 0 µs', q: 'لو الـ Echo مرجعش خلال 30ms — إيه اللي هيحصل؟', cls: 'amber',
    ans: 'يدخل شرط <span class="ic amber">if (duration == 0)</span>:<br>البازر <b>LOW</b>، يطبع <span class="ic amber">No Echo</span>، يستنى 100ms، ويعمل <b>return;</b> (مبيطبعش مسافة خالص!)' },
  { input: 'duration = 1166 µs', q: 'حالة الحد الفاصل! ركز أوي في المقارنة:', cls: '',
    ans: '<b>1166 × 0.0343 ÷ 2.0 = 20.00 cm</b><br>المخرجات: <span class="ic">Distance: 20.00 cm</span><br>الشرط: <b>20.00 &lt; 20 → FALSE!</b> ← البازر <b>LOW (ساكت)</b>' },
  { input: 'duration = 2332 µs', q: 'ولو نسيت تقسم على 2.0 بالغلط هتطبع كام؟', cls: '',
    ans: 'الصح: <b>40.00 cm</b> (البازر <b>LOW</b>).<br>لو نسيت ÷ 2.0: هتطبع <b>79.99 cm (~80 cm)</b> يعني ضعف المسافة الحقيقية!' }
];
function initTraces() {
  const g = document.getElementById('traceGrid'); if (!g) return;
  g.innerHTML = TRACES.map((t, i) => `
    <div class="trace-card" id="tc${i}">
      <div>
        <div class="trace-input"><span>CASE 0${i + 1}</span><span>${t.input}</span></div>
        <h3 style="font-size:24px;margin-top:14px;color:var(--ink);">${t.q}</h3>
        <div class="trace-ans ${t.cls}" id="ta${i}" style="margin-top:12px;">${t.ans}</div>
      </div>
      <button class="btn soft" style="align-self:flex-start;font-size:18px;padding:10px 20px;" onclick="revealTrace(${i}, this)">👁 اكشف الحل خطوة خطوة</button>
    </div>
  `).join('');
}
function revealTrace(i, btn) {
  const ans = document.getElementById(`ta${i}`);
  const card = document.getElementById(`tc${i}`);
  const show = !ans.classList.contains('show');
  ans.classList.toggle('show', show);
  card.classList.toggle('revealed', show);
  btn.textContent = show ? '🙈 أخفي الحل' : '👁 اكشف الحل خطوة خطوة';
}

/* ===== Slide 18: 24-Question Master Quiz (14 Exam + 10 Viva) ===== */
const QUIZ_QUESTIONS = [
  // --- EXAM (14) ---
  { cat: 'exam', q: 'ما هو تردد الموجات فوق الصوتية اللي بيطلقه حساس HC-SR04؟', opts: ['40 Hz', '4 kHz', '40 kHz', '400 kHz'], ans: 2, exp: 'الحساس بيطلق 8 نبضات بتردد 40 kHz (أعلى من حد السمع البشري 20 kHz).' },
  { cat: 'exam', q: 'ليه بنبعت نبضة HIGH على بن TRIG لمدة 10 ميكروثانية؟', opts: ['عشان نشغل البازر', 'عشان نأمر الحساس يطلق الموجات فوق الصوتية', 'عشان نمسح السيريال', 'عشان نحول ECHO لـ OUTPUT'], ans: 1, exp: 'داتا شيت HC-SR04 بتشترط نبضة HIGH مدتها 10µs على الأقل لبدء القياس.' },
  { cat: 'exam', q: 'ما الفرق بين delayMicroseconds(10) و delay(10)؟', opts: ['نفس الشيء', 'delay(10) أبطأ بـ 10 مرات', 'delay(10) أبطأ بـ 1,000 مرة!', 'delayMicroseconds بتشتغل في setup بس'], ans: 2, exp: '1 ملي ثانية = 1,000 ميكروثانية، فـ delay(10) بتساوي 10,000 µs!' },
  { cat: 'exam', q: 'إيه هي 30000UL في دالة pulseIn(ECHO, HIGH, 30000UL)؟', opts: ['سرعة الصوت', 'تردد البازر', 'أقصى وقت انتظار (Timeout) كـ unsigned long', 'زاوية الحساس'], ans: 2, exp: '30,000 µs = 30ms كحد أقصى للانتظار (حوالي 5.1 متر)، وUL تعني unsigned long.' },
  { cat: 'exam', q: 'لو شيلنا return; من جوه if (duration == 0)، إيه اللي هيحصل لما مفيش جسم؟', opts: ['الكود يقف', 'المسافة هتتحسب 0 cm والبازر هيصفر بالغلط!', 'يطبع Error', 'مفيش فرق'], ans: 1, exp: 'لأن 0 × 0.0343 / 2 = 0.0 cm وده أقل من SAFE_DISTANCE (20)، فالبازر هيشتغل غلط!' },
  { cat: 'exam', q: 'لو نسينا القسمة على 2.0 في معادلة المسافة، القراءة تطلع إيه؟', opts: ['نصف المسافة', 'ضعف المسافة الحقيقية (ذهاب + عودة)', 'صفر دايماً', 'المسافة الصح'], ans: 1, exp: 'زمن pulseIn بيشمل رحلة الصوت رايح للجسم وراجع للحساس.' },
  { cat: 'exam', q: 'أنهي معادلة تدي نفس نتيجة duration * 0.0343 / 2.0 تقريباً؟', opts: ['duration / 58.3', 'duration * 58.3', 'duration / 343', 'duration * 2.0'], ans: 0, exp: 'لأن 2 / 0.0343 = 58.3، فالقسمة على 58.3 هي نفسها الضرب في 0.0343 ÷ 2.' },
  { cat: 'exam', q: 'لو الجسم على بعد 20.0 cm بالظبط، إيه حالة البازر؟', opts: ['HIGH (يصفر)', 'LOW (ساكت)', 'No Echo', 'بيعلق'], ans: 1, exp: 'لأن الشرط distance < 20 (أصغر من فقط)، فـ 20 < 20 نتيجتها FALSE → البازر LOW.' },
  { cat: 'exam', q: 'ليه الأفضل نستخدم millis() بدل delay(100) في المشاريع الكبيرة؟', opts: ['عشان أسهل في الحفظ', 'عشان millis() مش بيجمد المعالج وبيسمح بمهام تانية', 'عشان millis() بيزود سرعة الصوت', 'عشان delay ممنوعة في Arduino'], ans: 1, exp: 'millis() بتشتغل بنظام Non-blocking فتقدر تقرأ زراير وتحدث شاشة وتتحكم في مواتير بدون تجميد.' },
  { cat: 'exam', q: 'لو وصلت Passive Buzzer بنفس الكود (digitalWrite HIGH فقط)، إيه اللي هيحصل؟', opts: ['هيصفر عادي جداً', 'مش هيطلع نغمة مستمرة (محتاج tone() لتوليد تردد)', 'هيتحرق فوراً', 'هيقيس المسافة مكانه'], ans: 1, exp: 'الـ Passive Buzzer مفيهوش oscillator داخلي، فلازم دالة tone(pin, freq) لتشغيله بنغمة.' },
  { cat: 'exam', q: 'ليه بنعرّف duration كـ unsigned long مش int؟', opts: ['عشان int مش موجود في Arduino', 'عشان القيمة موجبة وممكن توصل لـ 30,000+ فتتعدى مدى int لو كبّرت الـ timeout', 'عشان بتخزن كسور عشرية', 'عشان تشتغل مع السيريال بس'], ans: 1, exp: 'نوع unsigned long بيخزن أرقام موجبة كبيرة جداً (حتى 4.2 مليار) وده اللي بترجعه pulseIn().' },
  { cat: 'exam', q: 'ما هي المنطقة الميتة (Dead Zone) اللي الحساس مش بيقرأ فيها بدقة؟', opts: ['أقل من ~2 cm', 'بين 20 و 40 cm', 'أكثر من 10 cm فقط', 'مفيش منطقة ميتة'], ans: 0, exp: 'أقل من ~2 cm الموجة بترتد قبل ما الحساس يجهز للاستقبال، فبتحصل قراءات غير دقيقة.' },
  { cat: 'exam', q: 'إزاي نمنع البازر من الرعشة/التقطيع لما المسافة تثبت حوالين 20 cm؟', opts: ['نشيل return;', 'نستخدم Hysteresis (حد تشغيل 20 وحد إيقاف 23 مثلاً)', 'نقلل delay لـ 0', 'نلغي ECHO'], ans: 1, exp: 'الـ Hysteresis بتعمل فرق بسيط (Deadband) بين حد التشغيل والإيقاف فيبطل البازر يفتح ويقفل بسرعة.' },
  { cat: 'exam', q: 'لو مدخل Serial.begin(9600) في الكود، لازم نختار إيه في Serial Monitor؟', opts: ['115200', '4800', '9600 baud بالظبط', 'أي رقم عادي'], ans: 2, exp: 'لو اختلف الـ Baud Rate بين الكود والمونيتور، الكلام بيطلع رموز غريبة غير مفهومة.' },

  // --- VIVA / DISCUSSION WITH DOCTOR (10) ---
  { cat: 'viva', q: 'الدكتور سألك: ليه اخترت حساس HC-SR04 مش حساس IR (الأشعة تحت الحمراء)؟', opts: ['عشان أرخص وبس', 'عشان الموجات فوق الصوتية مش بتتأثر بالضوء أو لون الجسم وبتدي مسافة دقيقة بالسنتي', 'عشان بيشتغل تحت المية', 'عشان بيحتاج 12V'], ans: 1, exp: 'إجابة نموذجية: حساس IR بيتأثر بضوء الشمس واللون الأسود وبيكون قريب المدى، بينما HC-SR04 بيقيس مسافة حقيقية لحد 4m ومش بيتأثر بالضوء أو لون الجسم.' },
  { cat: 'viva', q: 'الدكتور سألك: جبت الرقم 0.0343 منين في المعادلة؟', opts: ['رقم ثابت عشوائي', 'سرعة الصوت ~343 m/s = 0.0343 cm/µs عند درجة حرارة ~20°C', 'تردد الأردوينو', 'مدة نبضة TRIG'], ans: 1, exp: 'التحويل: 343 m/s × 100 cm/m ÷ 1,000,000 µs/s = 0.0343 cm/µs. ولو الحرارة اتغيرت بتتغير سرعة الصوت قليلاً.' },
  { cat: 'viva', q: 'الدكتور سألك: لو الجو بقى حر جداً (مثلاً 40°C)، قراءة المسافة هتتأثر؟', opts: ['لأ، ملهاش علاقة', 'أيوه، سرعة الصوت بتزيد مع الحرارة فالقراءة ممكن تطلع أصغر شوية لو مثبتين 0.0343', 'البازر هيتحرق', 'المسافة هتطلع صفر'], ans: 1, exp: 'المعادلة الدقيقة: c = 331.3 + 0.606 × T (m/s). الحل الاحترافي: تضيف حساس حرارة (زي DHT11/LM35) وتعوض السرعة في الكود.' },
  { cat: 'viva', q: 'الدكتور سألك: ليه بنعمل digitalWrite(TRIG, LOW) لمدة 2µs قبل نبضة الـ 10µs؟', opts: ['عشان نطفي اللمبة', 'عشان نضمن بداية نظيفة (Clean Rising Edge) بدون أي شوشرة قديمة قبل الـ Trigger', 'عشان نقلل استهلاك الكهرباء بس', 'ملهاش أي لازمة'], ans: 1, exp: 'إجابة قوية: ده بيضمن إن الإشارة تبدأ من 0V صافي فالحساس يلقط الـ Rising Edge والـ 10µs HIGH بدقة.' },
  { cat: 'viva', q: 'الدكتور سألك: لو الجسم اللي قدام الحساس كان قماش أو إسفنج أو بزاوية مائلة، إيه اللي يحصل؟', opts: ['القراءة تبقى أدق', 'القماش بيمتص الصوت والمايل بيحيد الصدى فممكن يحصل No Echo أو قراءة غلط', 'المدى بيزيد لـ 10 متر', 'مش هيحصل فرق'], ans: 1, exp: 'الموجات فوق الصوتية بتحتاج سطح صلب ومستوي (عمودي) عشان ترتد صح لمستقبل الـ Receiver.' },
  { cat: 'viva', q: 'الدكتور سألك: لو استخدمت ESP32 بدل Arduino Uno، إيه التحذير المهم في التوصيل؟', opts: ['مفيش أي تحذير', 'بن ECHO بيطلع 5V وESP32 بيتحمل 3.3V بس، فلازم Voltage Divider لحمايته!', 'لازم نشيل VCC', 'نبدل GND بـ 5V'], ans: 1, exp: 'نقطة تميز قدام الدكتور: استخدام مقاومتين (مثلاً 1kΩ و2kΩ) على بن ECHO لتخفيض الـ 5V لـ ~3.3V.' },
  { cat: 'viva', q: 'الدكتور سألك: إيه أقصى مسافة تقريباً تقدر تقيسها لو الـ timeout = 30000µs؟', opts: ['50 cm', '1.5 m', 'حوالي 5.1 m نظرياً (وعملياً مدى الحساس 4 m)', '40 m'], ans: 2, exp: 'الحساب: 30,000 × 0.0343 ÷ 2 = 514.5 cm ≈ 5.1 m، وده بيغطي مدى HC-SR04 العملي (2–400 cm) وميعلقش الكود.' },
  { cat: 'viva', q: 'الدكتور سألك: ليه حطيت delay(100) في آخر الـ loop؟', opts: ['عشان الكود يبقى طويل', 'لمنع تداخل صدى القياس القديم مع الجديد وتنظيم سرعة القراءات (~10 مرات/ثانية)', 'عشان السيريال ميشتغلش غير بيه', 'عشان الحساس يبرد'], ans: 1, exp: 'الداتا شيت بتوصي بانتظار 60ms على الأقل بين كل دورة قياس عشان الموجة القديمة تتلاشى وميحصلش Crosstalk.' },
  { cat: 'viva', q: 'الدكتور سألك: إزاي تحسن دقة القراءة لو القيم بتطلع فيها Noise أو قفزات فجائية؟', opts: ['نقسم على 4 بدل 2', 'نستخدم Moving Average أو Median Filter لأخذ متوسط/وسيط آخر عدة قراءات', 'نرفع سرعة البازر', 'نشيل pinMode'], ans: 1, exp: 'الـ Median Filter ممتاز لإزالة القراءات الشاذة (Spikes)، والـ Moving Average بينعّم القراءة جداً.' },
  { cat: 'viva', q: 'الدكتور سألك: لو طلبت منك تحول المشروع لنظام ركن عربيات عملي، هتضيف إيه؟', opts: ['مفيش حاجة تتضاف', 'تدرّج نغمة البازر حسب القرب + شاشة LCD + لمبات LED (أخضر/أصفر/أحمر) + millis()', 'تزيل البازر', 'تكتب delay(5000)'], ans: 1, exp: 'إجابة تبين فهم هندسي: تحويل الإنذار لمتدرج + Visual feedback (LCD/LEDs) + Non-blocking code بـ millis().' }
];

const VIVA_QA = [
  { q: 'فكرة المشروع باختصار في 20 ثانية؟', a: 'مشروع نظام إنذار مسافة بـ <b>Arduino Uno</b> وحساس <b>HC-SR04</b>. الحساس بيبعت موجات فوق صوتية بتردد <b>40 kHz</b>، يحسب زمن الذهاب والعودة بالميكروثانية، ويحوله لمسافة بالسنتي. لو الجسم قرب أقل من <b>20 cm</b> بيشغّل البازر، ولو مفيش صدى بيطبع <b>No Echo</b> ويقفل البازر للأمان.' },
  { q: 'ليه اخترت HC-SR04 مش IR؟', a: 'لأن حساس <b>IR</b> بيتأثر بضوء الشمس ولون/لمعان الجسم (الأسود بيمتصه)، ومداه قصير. أما <b>HC-SR04</b> بيشتغل بالصوت فمش بيتأثر بالضوء ولا الألوان، ومداه أكبر (<b>2–400 cm</b>) ودقته ثابتة بالسنتيمتر.' },
  { q: 'الرقم 0.0343 جه منين وليه قسمنا على 2؟', a: 'سرعة الصوت في الهوا عند ~20°C هي <b>343 m/s</b> = <b>34,300 cm/s</b> = <b>0.0343 cm/µs</b>. وقسمنا على <b>2</b> لأن الزمن اللي بترجعه <b>pulseIn()</b> هو زمن رحلة الصوت <b>ذهاب وعودة</b>، وإحنا عايزين المسافة الواحدة بس.' },
  { q: 'إيه اللي يحصل لو درجة الحرارة اتغيرت (حر أو برد شديد)؟', a: 'سرعة الصوت بتعتمد على الحرارة: <b>c = 331.3 + 0.606 × T</b>. ففي الحر الصوت بيبقى أسرع قليلاً، وممكن نحسن الدقة بإضافة حساس حرارة (زي <b>DHT11</b> أو <b>LM35</b>) ونعوض السرعة ديناميكياً في الكود.' },
  { q: 'ليه عملنا TRIG = LOW لمدة 2µs وبعدين HIGH لمدة 10µs؟', a: 'عشان نضمن بداية نضيفة (<b>Clean Rising Edge</b>) من 0V، وبعدها نبضة <b>10µs HIGH</b> هي الشرط اللي في داتا شيت HC-SR04 عشان يطلق <b>8 نبضات</b> بتردد 40 kHz.' },
  { q: 'إيه فايدة 30000UL في pulseIn وليه UL؟', a: 'ده <b>Timeout</b> أقصاه <b>30,000 µs (30ms)</b> عشان الكود ميعلقش لو مفيش صدى (يعادل ~5.1 متر ذهاب وعودة). و<b>UL</b> يعني <b>unsigned long</b> عشان نضمن مطابقة نوع البيانات وعدم حدوث Overflow.' },
  { q: 'ليه حطينا return; جوه if (duration == 0)؟', a: 'لو شيلنا <b>return;</b> الكود هيكمل ويعوض <b>0 × 0.0343 / 2 = 0 cm</b>، وده أقل من <b>SAFE_DISTANCE (20)</b>، فالبازر هيصفر بالغلط لما يكون مفيش جسم أصلاً!' },
  { q: 'ليه استعملت unsigned long لـ duration و float لـ distance؟', a: 'لأن <b>duration</b> عدد صحيح موجب وممكن يكبر، فـ <b>unsigned long</b> مناسب تماماً لـ <b>pulseIn()</b>. أما <b>distance</b> ففيها كسور عشرية بعد الضرب في 0.0343 والقسمة على 2، فمحتاجين <b>float</b>.' },
  { q: 'إيه الفرق بين Active Buzzer و Passive Buzzer؟', a: 'الـ <b>Active</b> جواه دائرة توليد تردد (Oscillator) فبيصفر بمجرد <b>digitalWrite HIGH</b>. أما الـ <b>Passive</b> محتاج نغمة متغيرة بـ <b>tone(pin, freq)</b> وميزة ده إنه يقدر يطلع نغمات مختلفة حسب القرب.' },
  { q: 'إيه عيوب حساس HC-SR04 وإزاي تتغلب عليها؟', a: '<b>1)</b> منطقة ميتة أقل من 2 cm. <b>2)</b> الأسطح المائلة أو الماصة للصوت (قماش/إسفنج). <b>3)</b> قراءات شاذة (Noise). <b>الحل:</b> فلتر <b>Median / Moving Average</b> + زاوية تركيب مظبوطة + أو دمج حساس تاني زي <b>ToF VL53L0X</b>.' },
  { q: 'لو هنركب الحساس على ESP32 أو Raspberry Pi؟', a: 'دول شغالين بـ <b>3.3V logic</b>، بينما بن <b>ECHO</b> في HC-SR04 بيطلع <b>5V</b> وممكن يتلف البن. الحل نركّب <b>Voltage Divider</b> (مثلاً مقاومتين <b>1kΩ</b> و<b>2kΩ</b>) أو نستخدم نسخة <b>HC-SR04P</b> اللي بتدعم 3.3V.' },
  { q: 'إزاي تطور المشروع لو اتطلب منك نسخة أحترافية؟', a: 'استبدال <b>delay()</b> بـ <b>millis()</b> (Non-blocking)، إضافة <b>Hysteresis</b> لمنع تقطيع البازر عند 20 cm، <b>Moving Average Filter</b>، شاشة <b>LCD/OLED</b> + لمبات <b>LED</b> متدرجة، وإنذار بنغمة بتتسارع كل ما الجسم يقرب.' }
];

const Quiz = (() => {
  let category = 'all';
  let idx = 0;
  const answers = new Map(); // globalIndex -> chosen option index

  function activeIndices() {
    const out = [];
    QUIZ_QUESTIONS.forEach((item, gi) => {
      if (category === 'all' || item.cat === category) out.push(gi);
    });
    return out;
  }

  function calcStats(list) {
    let correct = 0, answeredCount = 0;
    list.forEach(gi => {
      if (answers.has(gi)) {
        answeredCount++;
        if (answers.get(gi) === QUIZ_QUESTIONS[gi].ans) correct++;
      }
    });
    return { correct, answeredCount, total: list.length };
  }

  function render() {
    const list = activeIndices();
    if (!list.length) return;
    if (idx >= list.length) idx = list.length - 1;
    if (idx < 0) idx = 0;

    const gi = list[idx];
    const q = QUIZ_QUESTIONS[gi];
    const chosen = answers.has(gi) ? answers.get(gi) : null;
    const stats = calcStats(list);

    document.querySelectorAll('.quiz-tab').forEach(t => t.classList.toggle('on', t.dataset.qcat === category));
    document.getElementById('qProgBadge').textContent = `سؤال ${idx + 1} من ${list.length}`;
    document.getElementById('qScoreBadge').textContent = `النتيجة: ${stats.correct} / ${list.length}`;

    const pill = document.getElementById('qCatPill');
    if (pill) {
      if (q.cat === 'viva') {
        pill.className = 'quiz-cat-pill viva';
        pill.textContent = '🎤 سؤال مناقشة مع الدكتور';
      } else {
        pill.className = 'quiz-cat-pill';
        pill.textContent = '📝 سؤال اختبار (نظري وعملي)';
      }
    }

    document.getElementById('qText').textContent = q.q;
    const letters = ['أ', 'ب', 'ج', 'د'];
    const optsEl = document.getElementById('qOpts');
    optsEl.innerHTML = q.opts.map((opt, i) => `<button class="quiz-opt" data-oi="${i}"><span class="opt-letter">${letters[i]}</span><span>${opt}</span></button>`).join('');
    optsEl.querySelectorAll('.quiz-opt').forEach(btn => {
      const oi = parseInt(btn.dataset.oi, 10);
      if (chosen !== null) {
        btn.disabled = true;
        if (oi === q.ans) btn.classList.add('correct');
        else if (oi === chosen) btn.classList.add('wrong');
      } else {
        btn.addEventListener('click', () => choose(gi, oi));
      }
    });

    const fb = document.getElementById('qFeedback');
    if (chosen !== null) {
      const nextLbl = idx === list.length - 1 ? 'شوف النتيجة النهائية 🏆' : 'السؤال اللي بعده ←';
      const inlineBtn = `<button class="quiz-fb-next" type="button" onclick="Quiz.next()">${nextLbl}</button>`;
      if (chosen === q.ans) {
        fb.className = 'quiz-feedback show ok';
        fb.innerHTML = `<div class="quiz-fb-text"><b>✓ إجابة ممتازة!</b> ${q.exp}</div>${inlineBtn}`;
      } else {
        fb.className = 'quiz-feedback show bad';
        fb.innerHTML = `<div class="quiz-fb-text"><b>✕ مش دقيقة!</b> ${q.exp}</div>${inlineBtn}`;
      }
    } else {
      fb.className = 'quiz-feedback';
      fb.textContent = '';
    }

    const prevBtn = document.getElementById('qPrevBtn');
    const nextBtn = document.getElementById('qNextBtn');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) {
      nextBtn.disabled = false;
      nextBtn.textContent = idx === list.length - 1 ? 'شوف النتيجة النهائية 🏆' : 'السؤال اللي بعده ←';
    }
    const scrollBox = document.querySelector('.quiz-scroll');
    if (scrollBox && chosen === null) scrollBox.scrollTop = 0;
  }

  function choose(gi, oi) {
    if (answers.has(gi)) return;
    answers.set(gi, oi);
    render();
  }

  function showSummary() {
    const list = activeIndices();
    const { correct, answeredCount, total } = calcStats(list);
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    const fb = document.getElementById('qFeedback');
    fb.className = 'quiz-feedback show ok';
    const headline =
      pct === 100 ? `🏆 ${correct}/${total} (100%) — ممتازة جداً! قفلتي الامتحان والمناقشة تماماً!` :
      pct >= 80   ? `🔥 ${correct}/${total} (${pct}%) — أداء رائع! جاهزة تماماً للامتحان ومناقشة الدكتور!` :
      pct >= 50   ? `👏 ${correct}/${total} (${pct}%) — كويس جداً! راجعي الأسئلة اللي فاتتك وجربي تاني.` :
                    `💪 ${correct}/${total} (${pct}%) — بداية حلوة! راجعي بنك أسئلة المناقشة وهتقفلّيها.`;
    const extra = answeredCount < total ? `<br><span style="font-size:17px;color:var(--muted);">جاوبتي ${answeredCount} من أصل ${total} سؤال — ارجعي بالسابق لو حابة تكملي الباقي.</span>` : '';
    fb.innerHTML = `<div class="quiz-fb-text"><b>${headline}</b>${extra}</div><button class="quiz-fb-next" type="button" onclick="Quiz.reset()">↻ إعادة الاختبار</button>`;
    const scrollBox = document.querySelector('.quiz-scroll');
    if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;
  }

  function next() {
    const list = activeIndices();
    if (idx < list.length - 1) { idx++; render(); }
    else showSummary();
  }

  function prev() {
    if (idx > 0) { idx--; render(); }
  }

  function setCategory(cat) {
    category = cat;
    idx = 0;
    render();
  }

  function reset() {
    activeIndices().forEach(gi => answers.delete(gi));
    idx = 0;
    render();
  }

  return { init: render, next, prev, setCategory, reset };
})();

/* ===== Oral Defense / Viva Modal ===== */
function buildViva() {
  const el = document.getElementById('vivaList');
  if (!el) return;
  el.innerHTML = VIVA_QA.map((item, i) => `
    <div class="viva-item">
      <div class="viva-q"><span class="vnum">Q${String(i + 1).padStart(2, '0')}</span>${item.q}</div>
      <div class="viva-a">${item.a}</div>
    </div>
  `).join('');
}
function toggleVivaModal(force) {
  const m = document.getElementById('vivaModal');
  if (!m) return;
  m.classList.toggle('on', typeof force === 'boolean' ? force : !m.classList.contains('on'));
}

/* ===== Study Notes Panel (P) & Overview Modal (M) ===== */
function updateTeachPanel() {
  const s = Deck.state(), meta = SLIDES[s.pageIndex];
  document.getElementById('tpKicker').textContent = `${meta.lvl} • SLIDE ${String(meta.id).padStart(2, '0')} / ${SLIDES.length}`;
  document.getElementById('tpTitle').textContent = meta.title;
  document.getElementById('tpSummary').innerHTML = meta.note;
  document.getElementById('tpTips').innerHTML = meta.tips.map(t => `<li>${t}</li>`).join('');
  document.getElementById('tpFullCode').textContent = FULL_COMMENTED_CODE;
}
function toggleTeachPanel(force) {
  const p = document.getElementById('teachPanel');
  const next = typeof force === 'boolean' ? force : !p.classList.contains('on');
  p.classList.toggle('on', next);
  document.getElementById('hudNotesBtn').classList.toggle('on', next);
}
function toggleOverview(force) {
  const m = document.getElementById('overviewModal');
  m.classList.toggle('on', typeof force === 'boolean' ? force : !m.classList.contains('on'));
}
function buildOverview() {
  const lvlColors = { START: '#db2777', ZERO: '#db2777', CORE: '#0284c7', PRO: '#b45309', MASTER: '#dc2626' };
  document.getElementById('ovGrid').innerHTML = SLIDES.map((s, i) => {
    const col = lvlColors[s.lvl] || 'var(--accent)';
    return `
    <button class="ov-card" style="border-top-color:${col};" onclick="Deck.goto(${i}, 0); toggleOverview(false);">
      <div class="ov-num" style="color:${col};">SLIDE ${String(s.id).padStart(2, '0')} • ${s.lvl}</div>
      <div class="ov-title">${s.title}</div>
      <div class="ov-beats">${s.beats > 1 ? `${s.beats} خطوات تفاعلية` : 'شريحة تفاعلية'}</div>
    </button>
  `;
  }).join('');
}

/* ===== Subtle Touch / Swipe Navigation ===== */
(function initSwipe() {
  let sx = 0, sy = 0, tracking = false;
  const vp = document.querySelector('.viewport');
  if (!vp) return;
  vp.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    if (e.target.closest('input, button, a, .code-body, .term-body, .quiz-scroll, #teachPanel, #overviewModal, #vivaModal')) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  vp.addEventListener('touchend', (e) => {
    if (!tracking || !e.changedTouches.length) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) Deck.next();
      else Deck.prev();
    }
  }, { passive: true });
})();
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
}

/* ===== Bootstrap ===== */
(function boot() {
  buildOverview();
  buildViva();
  setS2Signal(false);
  setSurface('hard');
  initBP();
  initTriggerSlide();
  setEchoScenario('ok', true);
  initCalcSlide();
  setSerialMode('good');
  const s9Slider = document.getElementById('s9Slider');
  if (s9Slider) { s9Slider.addEventListener('input', () => updateS9(s9Slider.value)); updateS9(15); }
  Sim.init();
  initUpgrades();
  initBugs();
  initTraces();
  Quiz.init();

  let startSlide = 0, startBeat = 0;
  const q = new URLSearchParams(location.search);
  if (q.get('slide')) {
    startSlide = Math.max(0, Math.min(SLIDES.length - 1, parseInt(q.get('slide'), 10) - 1));
    startBeat = parseInt(q.get('beat') || '0', 10) || 0;
  } else {
    try {
      const snap = JSON.parse(sessionStorage.getItem('hcsr04-pro-deck-pos') || 'null');
      if (snap && snap.pageIndex != null) { startSlide = snap.pageIndex; startBeat = snap.beat || 0; }
    } catch (e) {}
  }
  if (startSlide === 0 && !q.get('slide')) runBootIntro(); else dismissBoot();
  Deck.goto(startSlide, startBeat);
})();
