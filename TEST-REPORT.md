# TEST REPORT — KAREN V7.2.1

جزئیات کامل در گزارش تست پروژه است. خلاصه اندازه‌گیری واقعی:

- Docker نصب شد، ایمیج ساخته شد و کانتینر `index.html`، صفحه استیکر، CSS/JS/دارایی‌ها و ۴۰۴ را سرو کرد
- عرض‌های ۳۲۰ تا ۲۵۶۰ برای صفحه اصلی، استیکر و ۴۰۴ در Chrome، Edge، Firefox و WebKit: بدون اسکرول افقی
- فرم در همان عرض‌ها در Chrome، Edge، Firefox 132 و WebKit اجرا شد
- اینستاگرام به `https://www.instagram.com/shahram.farnam/` وصل است
- Canonical و مبدأ فایل‌ها `https://karensticker.ir` است
- صفحه استیکر `noindex` ماند
- LCP/CLS/INP آزمایشگاهی با web-vitals در Chrome و Edge اندازه‌گیری شد؛ داده میدانی CrUX وجود ندارد
- Safari واقعی روی این لینوکس اجرا نشد
