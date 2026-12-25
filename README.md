# KAREN Website — Version 7.0 (Service SEO Preview)

وب‌سایت فارسی و راست‌چین کارن برای معرفی خدمات طراحی، هماهنگی تولید و اجرای تبلیغات محیطی و فروشگاهی.

## وضعیت نسخه

V7.0 نخستین صفحه مستقل خدمات را برای «چاپ و نصب استیکر» به ساختار Static فعلی اضافه می‌کند. این نسخه بر معماری HTML، CSS و Vanilla JavaScript باقی مانده و هیچ فریم‌ورک یا مرحله build جدیدی ندارد.

**این بسته در وضعیت Preview برای تأیید مالک است.** صفحه خدمت فعلاً `noindex,follow` دارد و تا تأیید محتوای فنی و تجاری نباید ایندکس شود. صفحه در sitemap قرار نگرفته است. پس از تأیید، دستورهای `SERVICE-PAGE-APPROVAL-FA.md` اجرا شوند.

## تحقیق و تصمیم‌های SEO

- Keyword Map و بررسی رقبا: `SEO-RESEARCH-V7.0.md`
- تأیید اطلاعات فنی صفحه استیکر: `SERVICE-PAGE-APPROVAL-FA.md`
- صفحه مستقل: `services/sticker-printing-installation/index.html`
- URL نهایی موردنظر: `https://eddy-sri.github.io/karen-website/services/sticker-printing-installation/`
- صفحه خدمت از Schema.org `Service` و `BreadcrumbList` استفاده می‌کند.
- `LocalBusiness` عمداً اضافه نشده؛ آدرس واقعی و قابل انتشار کارن در اطلاعات فعلی موجود نیست.
- Open Graph صفحه از تصویر محلی `assets/og-sticker-service.jpg` استفاده می‌کند.

## معماری و انتشار

- HTML / CSS / Vanilla JavaScript
- بدون build step و بدون وابستگی npm
- GitHub repository: `Eddy-sri/karen-website`
- GitHub Pages Project Site: `https://eddy-sri.github.io/karen-website/`
- مسیرهای صفحه جدید برای زیرمسیر `/karen-website/` تنظیم شده‌اند.

## فایل‌های مهم

```text
/
├── index.html
├── 404.html
├── styles.css
├── design-system.css
├── portfolio.css
├── service-pages.css
├── script.js
├── config.js
├── sitemap.xml
├── assets/
│   ├── data/portfolio.js
│   ├── og-sticker-service.jpg
│   ├── portfolio/
│   └── fonts/
├── services/
│   └── sticker-printing-installation/
│       └── index.html
├── SEO-RESEARCH-V7.0.md
├── SERVICE-PAGE-APPROVAL-FA.md
└── مستندات انتشار و تست
```

## رفتار جدید فرم

لینک‌های صفحه استیکر به صفحه اصلی با `?service=استیکر#contact` می‌روند. اسکریپت فرم، در صورت وجود گزینه متناظر، خدمت استیکر را از روی query string از قبل انتخاب می‌کند. اطلاعات شخصی خوانده یا ذخیره نمی‌شود.

## Local SEO و داده کسب‌وکار

- محدوده فعلی هدف: تهران.
- چاپ سفارش‌ها با چاپخانه‌های همکار هماهنگ می‌شود.
- نصب و اجرا توسط کارن انجام می‌شود.
- هیچ آدرس دفتر، ساعت کاری، قیمت، نظر مشتری یا مشخصات فنی تأییدنشده ساخته نشده است.
- فایل `robots.txt` داخل مسیر Project Site به‌عنوان فایل ریشه دامنه `eddy-sri.github.io` تلقی نمی‌شود؛ جزئیات در تحقیق SEO آمده است.

## اجرای محلی

```bash
python -m http.server 8000
```

سپس صفحه اصلی و مسیر زیر را باز کنید:

```text
http://localhost:8000/services/sticker-printing-installation/
```

## انتشار

محتویات ZIP را مستقیماً در ریشه شاخه `main` مخزن `Eddy-sri/karen-website` آپلود کنید؛ پوشه والد را آپلود نکنید. انتشار این نسخه برای بررسی صفحه ممکن است، اما تا تأیید نهایی، صفحه استیکر noindex می‌ماند. پس از تأیید، meta robots و sitemap باید به‌روزرسانی شوند. راهنمای کامل در `DEPLOY-GUIDE.md` است.
