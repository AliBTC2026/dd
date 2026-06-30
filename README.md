<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ديوانية مخمل | حجوزات الديوانية</title>
  <meta name="description" content="موقع حجوزات ديوانية مخمل - جلسات فاخرة وحجز سريع عبر نموذج تفاعلي." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="noise"></div>
  <div class="cursor-glow" id="cursorGlow"></div>

  <nav class="nav glass">
    <a class="brand" href="#top" aria-label="ديوانية مخمل">
      <span class="brand-mark">م</span>
      <span>ديوانية مخمل</span>
    </a>
    <div class="nav-links">
      <a href="#sessions">الجلسات</a>
      <a href="#booking">الحجز</a>
      <a href="#contact">التواصل</a>
      <a href="admin.html" class="admin-link">لوحة الإدارة</a>
    </div>
    <a class="btn btn-small" href="#booking">احجز الآن</a>
  </nav>

  <header id="top" class="hero">
    <div class="hero-bg" style="background-image:url('assets/exterior.png')"></div>
    <div class="hero-overlay"></div>
    <div class="orb orb-one"></div>
    <div class="orb orb-two"></div>
    <section class="hero-content reveal">
      <div class="eyebrow">حجوزات يومية • جلسات خاصة • أجواء فاخرة</div>
      <h1>ديوانية مخمل</h1>
      <p class="hero-text">احجز جلستك في ديوانية مخمل بتجربة سريعة وواضحة. اختر الجلسة، حدد الموعد، وأرسل طلبك مباشرة.</p>
      <div class="hero-actions">
        <a class="btn" href="#sessions">استعرض الجلسات</a>
        <a class="btn btn-ghost" href="#booking">احجز الآن</a>
      </div>
      <div class="stats glass">
        <div><strong>3</strong><span>جلسات</span></div>
        <div><strong>24/7</strong><span>قابل للحجز</span></div>
        <div><strong>VIP</strong><span>خصوصية</span></div>
      </div>
    </section>
  </header>

  <main>
    <section class="section intro reveal">
      <div>
        <span class="section-kicker">تجربة مرتبة</span>
        <h2>كل شيء واضح من أول زيارة</h2>
      </div>
      <p>موقع صفحة واحدة بتصميم فاخر ومناسب للجوال، مع نموذج حجز ذكي يحدد الجلسة تلقائياً عند الضغط على زر الحجز.</p>
    </section>

    <section id="sessions" class="section">
      <div class="section-head reveal">
        <span class="section-kicker">الجلسات المتاحة</span>
        <h2>اختر الجلسة المناسبة لك</h2>
      </div>
      <div class="cards" id="sessionCards"></div>
    </section>

    <section id="booking" class="section booking-section">
      <div class="booking-card glass reveal">
        <div class="form-copy">
          <span class="section-kicker">نموذج الحجز</span>
          <h2>أرسل طلب الحجز</h2>
          <p>بعد الإرسال سيتم حفظ الطلب داخل لوحة الإدارة، ويمكنك التواصل عبر واتساب لتأكيد التفاصيل.</p>
        </div>
        <form id="bookingForm" class="booking-form">
          <label>الاسم<input required name="name" placeholder="اكتب اسمك" /></label>
          <label>رقم الجوال<input required name="phone" type="tel" placeholder="05xxxxxxxx" /></label>
          <label>تاريخ الحجز<input required name="date" type="date" /></label>
          <label>وقت الحجز<input required name="time" type="time" /></label>
          <label>اسم الجلسة<select required name="session" id="sessionSelect"></select></label>
          <label>عدد الأشخاص<input required name="people" type="number" min="1" placeholder="مثلاً 8" /></label>
          <label class="full">ملاحظات اختيارية<textarea name="notes" rows="4" placeholder="أي تفاصيل إضافية؟"></textarea></label>
          <button class="btn full confirm" type="submit">تأكيد الحجز</button>
        </form>
        <div class="success-message" id="successMessage">تم إرسال طلب الحجز بنجاح ✅</div>
      </div>
    </section>

    <section id="contact" class="section contact-grid">
      <div class="contact-card glass reveal">
        <span class="section-kicker">التواصل</span>
        <h2>معلومات ديوانية مخمل</h2>
        <p><strong>الجوال:</strong> <span id="contactPhone">05xxxxxxxx</span></p>
        <p><strong>ساعات العمل:</strong> <span id="workingHours">يومياً من 4 مساءً إلى 2 صباحاً</span></p>
        <div class="contact-actions">
          <a class="btn" id="whatsappBtn" href="#" target="_blank" rel="noreferrer">واتساب</a>
          <a class="btn btn-ghost" href="https://maps.app.goo.gl/NhhGSX7V8s8mft5S6" target="_blank" rel="noreferrer">Google Maps</a>
        </div>
      </div>
      <div class="map-card reveal">
        <img src="assets/exterior.png" alt="واجهة ديوانية مخمل" />
      </div>
    </section>
  </main>

  <footer>© <span id="year"></span> ديوانية مخمل — جميع الحقوق محفوظة</footer>
  <script src="script.js"></script>
</body>
</html>
