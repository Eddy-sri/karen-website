# TEST REPORT — KAREN V7.1 Release Candidate

## نتیجه کلی

- Chromium rendering و interaction tests: PASS در محیط self-contained `page.set_content` با کد واقعی و دارایی‌های محلی.
- Responsive widths: 28/28 PASS، بدون اسکرول افقی و بدون هم‌پوشانی هدر.
- Static HTML/CSS/JS/path checks: PASS.
- Local HTTP Project Site subpath simulation: PASS؛ 22 مسیر کلیدی HTTP 200.
- Live Production / Lighthouse / axe / Firefox / WebKit: NOT TESTED یا BLOCKED.

## Static checks

| مورد | وضعیت | مدرک |
|---|---|---|
| JavaScript syntax: `script.js` | PASS | `node --check` exit 0 |
| JavaScript syntax: `config.js` | PASS | `node --check` exit 0 |
| JavaScript syntax: `assets/data/portfolio.js` | PASS | `node --check` exit 0 |
| HTML parse diagnostics | PASS | parser error log خالی |
| Duplicate IDs | PASS | `[]` |
| Broken internal anchors | PASS | `[]` |
| CSS syntax | PASS | tinycss2؛ 0 parse errors در فایل‌های CSS |
| Local asset references | PASS | مسیر گم‌شده در HTML/CSS صفحه اصلی پیدا نشد |
| External script tags | PASS | هیچ اسکریپت خارجی در صفحه اصلی نیست |
| Persistent storage APIs | PASS | localStorage/sessionStorage/cookie/IndexedDB در کد فرم وجود ندارد |
| Canonical / OG / Sitemap | PASS | مسیرهای absolute حفظ شده‌اند |
| Service page indexing gate | PASS | noindex,follow و خارج از Sitemap |

## Browser tests

جزئیات شناسه‌دار در `QA-TEST-REPORT.md` و گزارش عرض‌ها در `RESPONSIVE-TEST-REPORT.md` است.

- Console errors: 0 در اجرای self-contained Chromium.
- Failed requests: 0 در همان اجرا.
- Local font check: PASS.
- Reduced Motion: PASS.
- Copy: Clipboard API با stub کنترل‌شده PASS؛ fallback جداگانه NOT TESTED.
- WhatsApp: URL صحیح ساخته شد؛ اپ واقعی باز نشد و هیچ پیام واقعی ارسال نشد.

## Project Site subpath simulation

پروژه در پوشه‌ای به نام `karen-website` زیر یک ریشه HTTP محلی قرار گرفت. `curl` برای این مسیرها HTTP 200 دریافت کرد:

- `/karen-website/`
- `/karen-website/styles.css`
- `/karen-website/design-system.css`
- `/karen-website/portfolio.css`
- `/karen-website/service-pages.css`
- `/karen-website/script.js`
- `/karen-website/config.js`
- `/karen-website/assets/fonts/noto-sans-arabic-400.woff2`
- `/karen-website/assets/fonts/noto-sans-arabic-500.woff2`
- `/karen-website/assets/fonts/noto-sans-arabic-600.woff2`
- `/karen-website/assets/fonts/noto-sans-arabic-700.woff2`
- `/karen-website/assets/optimized-karen-mark.webp`
- `/karen-website/assets/optimized-karen-brand.webp`
- `/karen-website/assets/favicon.svg`
- `/karen-website/assets/apple-touch-icon.png`
- `/karen-website/assets/og-karen.jpg`
- `/karen-website/services/sticker-printing-installation/`
- `/karen-website/services/sticker-printing-installation/index.html`
- `/karen-website/services/sticker-printing-installation/../../styles.css`
- `/karen-website/services/sticker-printing-installation/../../service-pages.css`
- `/karen-website/sitemap.xml`
- `/karen-website/404.html`

تلاش برای ناوبری مستقیم Chromium به HTTP محلی با `ERR_BLOCKED_BY_ADMINISTRATOR` مسدود شد. بنابراین شبیه‌سازی HTTP با curl و رندر/تعامل مرورگر با `set_content` انجام شده‌اند؛ این‌ها اثبات انتشار Production نیستند.

## تست‌های انجام‌نشده

- GitHub Pages Production status و DNS واقعی.
- Lighthouse / Core Web Vitals میدانی.
- axe-core و screen reader واقعی.
- Firefox و WebKit.
- Zoom واقعی 200% و Large Text Settings.
- صفحه‌کلید مجازی واقعی موبایل.
- Clipboard fallback در نبود Clipboard API.
- بازشدن اپ واقعی WhatsApp و ارسال دستی توسط کاربر.
- Search Console و ایندکس واقعی گوگل.

**Release assessment: RELEASE CANDIDATE** تا زمان انتشار و بررسی دستی مالک.
