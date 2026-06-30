<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>لوحة إدارة ديوانية مخمل</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body class="admin-body">
  <div class="noise"></div>
  <main class="admin-shell">
    <section id="loginPanel" class="login-card glass">
      <span class="section-kicker">Admin Panel</span>
      <h1>لوحة إدارة ديوانية مخمل</h1>
      <p>بيانات الدخول التجريبية: <strong>admin</strong> / <strong>123456</strong></p>
      <form id="loginForm" class="booking-form one-col">
        <label>اسم المستخدم<input name="username" required /></label>
        <label>كلمة المرور<input name="password" type="password" required /></label>
        <button class="btn" type="submit">دخول</button>
      </form>
    </section>

    <section id="dashboard" class="dashboard hidden">
      <div class="dash-head">
        <div><span class="section-kicker">Management</span><h1>إدارة ديوانية مخمل</h1></div>
        <div class="dash-actions"><a class="btn btn-ghost" href="index.html">عرض الموقع</a><button class="btn btn-danger" id="logoutBtn">خروج</button></div>
      </div>

      <div class="dash-grid">
        <section class="glass panel">
          <h2>إدارة الجلسات</h2>
          <form id="sessionForm" class="booking-form one-col">
            <input type="hidden" name="id" />
            <label>اسم الجلسة<input name="name" required /></label>
            <label>السعر<input name="price" required placeholder="مثلاً 250 ريال" /></label>
            <label>الوصف<textarea name="description" rows="3"></textarea></label>
            <label>عدد الأشخاص<input name="people" required placeholder="8 - 12" /></label>
            <label>المدة<input name="duration" required placeholder="4 ساعات" /></label>
            <label>الخدمات<input name="services" required placeholder="قهوة، شاي، شاشة، واي فاي" /></label>
            <label>رابط الصورة<input name="image" placeholder="اتركه فارغاً لاستخدام الصورة الافتراضية" /></label>
            <label>الحالة<select name="available"><option value="true">متاحة</option><option value="false">غير متاحة</option></select></label>
            <button class="btn" type="submit">حفظ الجلسة</button>
          </form>
          <div id="adminSessions" class="admin-list"></div>
        </section>

        <section class="glass panel wide">
          <h2>إدارة الحجوزات</h2>
          <div class="table-wrap"><table><thead><tr><th>الاسم</th><th>الجوال</th><th>التاريخ</th><th>الوقت</th><th>الجلسة</th><th>الأشخاص</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody id="bookingRows"></tbody></table></div>
        </section>

        <section class="glass panel">
          <h2>الإعدادات</h2>
          <form id="settingsForm" class="booking-form one-col">
            <label>اسم الديوانية<input name="name" required /></label>
            <label>رقم التواصل<input name="phone" required /></label>
            <label>رابط الواتساب<input name="whatsapp" required /></label>
            <label>رابط الموقع<input name="map" required /></label>
            <label>ساعات العمل<input name="hours" required /></label>
            <button class="btn" type="submit">حفظ الإعدادات</button>
          </form>
        </section>
      </div>
    </section>
  </main>
  <script src="admin.js"></script>
</body>
</html>
