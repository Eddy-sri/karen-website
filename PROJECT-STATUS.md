# PROJECT STATUS — KAREN V7.1

**Version:** 7.1 — One-Page Design Refinement & Responsive Optimization  
**Status:** RELEASE CANDIDATE  
**Production URL:** https://eddy-sri.github.io/karen-website/  
**Repository:** Eddy-sri/karen-website (`main`)

## وضعیت فعلی

- [x] حفظ معماری HTML/CSS/Vanilla JavaScript و GitHub Pages.
- [x] حفظ هویت بصری، رنگ‌ها، فونت محلی، لوگو، شماره تماس و واتساپ.
- [x] یکپارچه‌سازی مسیر اصلی مشتری در صفحه اصلی تک‌صفحه‌ای.
- [x] اصلاح هدر موبایل و تبلت باریک و منوی افشایی.
- [x] رفع overflow بدون مخفی‌کردن سراسری آن.
- [x] اصلاح پس‌زمینه و کنتراست بخش داستان.
- [x] پاک‌سازی بلوک‌های قدیمی CSS و رفع تعارض‌های شناخته‌شده.
- [x] اصلاح فرم استعلام و اعتبارسنجی شماره، ابعاد و تعداد.
- [x] اصلاح فیلدهای شرطی، خطاهای فرم و فوکوس.
- [x] اصلاح متن معرفی و شفاف‌سازی همکاری چاپخانه‌های همکار.
- [x] حفظ Portfolio خالی و مخفی؛ هیچ نمونه‌کار فرضی اضافه نشده است.
- [x] حفظ صفحه استیکر به‌عنوان پیش‌نویس `noindex,follow` و خارج از Sitemap.
- [x] حفظ عدم استفاده از Analytics و اسکریپت شخص ثالث.
- [x] تست Chromium روی 28 عرض صفحه و تست تعاملی فرم/منو.
- [x] شبیه‌سازی HTTP مسیر Project Site با پاسخ 200 برای فایل‌های کلیدی.

## وضعیت انتشار

فایل ZIP آماده تحویل است، اما این نسخه از طرف دستیار Commit، Push یا Deploy نشده است. تا زمانی که مالک فایل‌ها را در GitHub جایگزین و سایت زنده را بررسی نکند، وضعیت Production تأییدشده نیست.

## محدودیت‌های تست

- Chromium واقعی با HTML/CSS/JS و دارایی‌های محلی اجرا شد؛ اسکرین‌شات‌ها از همین اجرا هستند.
- ناوبری مستقیم مرورگر به HTTP محلی با `ERR_BLOCKED_BY_ADMINISTRATOR` مسدود شد؛ شبیه‌سازی زیرمسیر با `curl` موفق بود.
- Production، Lighthouse، Core Web Vitals، axe-core، Firefox، WebKit، Zoom واقعی 200%، صفحه‌کلید مجازی موبایل و اپ واقعی WhatsApp تست نشدند.
- Clipboard API با stub کنترل‌شده تست شد؛ fallback در نبود Clipboard API جداگانه تست نشد.

## دروازه انتشار

**Release Candidate** تا زمان بررسی خروجی زنده توسط مالک. صفحه استیکر همچنان `noindex,follow` است و تا تأیید محتوای تخصصی نباید ایندکس شود.

گزارش‌ها: `AUDIT-V7.1.md`, `RESPONSIVE-TEST-REPORT.md`, `QA-TEST-REPORT.md`, `ACCESSIBILITY-REPORT.md`.
