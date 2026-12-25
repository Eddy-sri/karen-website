# گزارش تست — کارن V7.3

تاریخ اجرا: ۴ دی ۱۴۰۵ / ۲۵ دسامبر ۲۰۲۶  
محیط: آزمایشگاه محلی. داده میدانی CrUX وجود ندارد.

## اجرا شده

### محتوا و ثابت‌ها
- صفحه اصلی و صفحه استیکر دیگر عبارت‌های حذف‌شده مثل «داستان کارن»، «کارن چطور شروع شد؟» و شعارهای فهرست brief را ندارند.
- شماره واقعی `۰۹۱۲ ۰۸۶ ۳۷۷۱`، `tel:+989120863771` و `https://wa.me/989120863771` حفظ شد.
- نمونه فرم فقط `۰۹۱۲۳۴۵۶۷۸۹` است.
- اینستاگرام به `https://www.instagram.com/shahram.farnam/` می‌رود.
- Canonical صفحه اصلی `https://karensticker.ir/` است.
- صفحه استیکر `noindex,follow` است و در Sitemap نیست.
- Portfolio و لینک منوی آن مخفی ماندند.
- LocalStorage و SessionStorage خالی ماندند.

### فرم
در Chrome، Edge، Playwright Firefox و Playwright WebKit این موارد قبول شدند:
`09123456789`، `۰۹۱۲۳۴۵۶۷۸۹`، `٠٩١٢٣٤٥٦٧٨٩`، `+989123456789`، `00989123456789`، فاصله، خط تیره، شماره واقعی کارن، و `09901234567`.

رد شدند:
تلفن ثابت `02188776655`، شماره ناقص، `08123456789`، پیش‌شماره تخصیص‌نیافته `09061234567` / `09241234567` / `09401234567` / `09951234567`، حرف داخل شماره، و مقدار خالی.

روی Docker با CSP، پیش‌نمایش شماره نمونه `۰۹۱۲ ۳۴۵ ۶۷۸۹` ساخته شد و لینک واتساپ به شماره کارن رفت. خطای تلفن ثابت فارسی بود.

### مرورگر و عرض
عرض‌های ۳۲۰، ۳۶۰، ۳۷۵، ۳۹۰، ۴۱۴، ۴۳۰، ۷۶۸، ۱۰۲۴، ۱۲۸۰، ۱۴۴۰، ۱۹۲۰ و ۲۵۶۰ برای صفحه اصلی، استیکر و ۴۰۴ در این چهار موتور بدون اسکرول افقی بودند:
- Google Chrome 157
- Microsoft Edge 159
- Playwright Firefox 132
- Playwright WebKit 18.2

منوی موبایل در عرض ۳۹۰ باز شد و با Escape بسته شد. `dir=rtl` و `lang=fa` برقرار بود. خطای کنسول در این اجرا دیده نشد.

### Docker / Nginx
- ایمیج `karen-v73:local` از `hub.hamdocker.ir/nginx:1.22.0` ساخته شد.
- `nginx -t` موفق بود.
- `/` وضعیت 200 و `Cache-Control: no-cache` داشت.
- CSS با gzip و کش ۷روزه سرو شد.
- مسیر ساختگی وضعیت 404 و صفحه ۴۰۴ را برگرداند.
- CSP بعد از تست سازگاری اضافه شد. صفحه اصلی و استیکر بدون خطای CSP باز شدند.
- HSTS گذاشته نشد.

### Lighthouse روی Docker محلی
صفحه اصلی:
- Performance 93
- Accessibility 100
- Best Practices 100
- SEO 100
- LCP آزمایشگاهی Lighthouse با شبیه‌سازی شبکه: 2.9s
- CLS: 0
- TBT: 0ms

صفحه استیکر:
- Performance 96
- Accessibility 100
- Best Practices 100
- SEO 69 چون صفحه عمداً noindex است
- LCP آزمایشگاهی Lighthouse: 2.6s
- CLS: 0
- TBT: 0ms

### Core Web Vitals آزمایشگاهی بدون شبیه‌سازی Lighthouse
اندازه‌گیری با web-vitals روی `http://127.0.0.1:8080/`:

| مرورگر | عرض | LCP | CLS | INP |
|---|---|---|---|---|
| Chrome | 390 | 136ms | 0.00011 | 64ms |
| Chrome | 1440 | 136ms | 0.00012 | 48ms |
| Edge | 390 | 156ms | 0.00011 | 48ms |
| Edge | 1440 | 148ms | 0.00012 | 48ms |
| Firefox | 390 | 142ms | NOT TESTED | NOT TESTED |
| Firefox | 1440 | 73ms | NOT TESTED | NOT TESTED |
| WebKit | 390 | NOT TESTED | NOT TESTED | NOT TESTED |
| WebKit | 1440 | NOT TESTED | NOT TESTED | NOT TESTED |

هدف brief برای LCP حداکثر ۲٫۵ ثانیه، INP حداکثر ۲۰۰ میلی‌ثانیه و CLS حداکثر ۰٫۱ است. اعداد بدون شبیه‌سازی شبکه این هدف را در Chrome و Edge پاس کردند. عدد Lighthouse صفحه اصلی با شبیه‌سازی شبکه ۲٫۹ ثانیه ماند.

## NOT TESTED

- Safari واقعی روی macOS یا iOS
- Firefox snap سیستم؛ فقط Playwright Firefox اجرا شد
- داده میدانی Core Web Vitals / CrUX
- HTTPS زنده روی `karensticker.ir`
- صدور گواهی واقعی هم‌روش
- باز شدن و ارسال واقعی واتساپ
- صفحه‌کلید مجازی دستگاه واقعی
- screen reader واقعی
- axe-core جداگانه
- Zoom واقعی ۲۰۰٪
