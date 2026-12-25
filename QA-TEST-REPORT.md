# QA TEST REPORT — KAREN V7.1

**Status:** RELEASE CANDIDATE  
**Browser:** Chromium headless  
**Test date:** 2026-12-25

| Test ID | عنوان | نتیجه واقعی | Status | یادداشت |
|---|---|---|---|---|
| TC-01 | بارگذاری صفحه اصلی | عنوان و DOM صفحه در Chromium بارگذاری شد | PASS | self-contained render |
| TC-02 | عرض 320px | scrollWidth=clientWidth=320 | PASS | بدون overflow |
| TC-03 | عرض 360px | scrollWidth=clientWidth=360 | PASS | بدون overflow |
| TC-04 | عرض 390px | scrollWidth=clientWidth=390 | PASS | بدون overflow |
| TC-05 | تبلت 768px | بدون overflow؛ process دو ستونه | PASS | Chromium |
| TC-06 | دسکتاپ 1440px | بدون overflow | PASS | Chromium |
| TC-07 | نمایشگر بزرگ 1920/2560 | بدون overflow | PASS | هر دو عرض بررسی شدند |
| TC-08 | باز/بسته‌شدن منوی موبایل | بازشدن، Escape و بازگشت فوکوس | PASS | 390px |
| TC-09 | لینک‌های داخلی | شناسه‌های هدف موجود و بدون anchor شکسته | PASS | static + browser |
| TC-10 | شماره تماس | `tel:+989120863771` | PASS | لینک رسمی |
| TC-11 | لینک واتساپ | `https://wa.me/989120863771` | PASS | لینک تماس |
| TC-12 | انتخاب خدمت از کارت | کارت استیکر خدمت را انتخاب کرد | PASS | browser interaction |
| TC-13 | انتقال به فرم | جزئیات فرم پس از انتخاب نمایش داده شد | PASS | progressive disclosure |
| TC-14 | پیش‌انتخاب خودکار خدمت | مقدار «استیکر» انتخاب شد | PASS | card CTA |
| TC-15 | فرم خالی/اولین خطا | اولین فیلد نامعتبر فوکوس گرفت | PASS | requestSubmit test |
| TC-16 | شماره فارسی | `۰۹۱۲ ۰۸۶ ۳۷۷۱` معتبر و استاندارد شد | PASS | browser interaction |
| TC-17 | شماره انگلیسی | `09120863771` معتبر شد | PASS | browser interaction |
| TC-18 | شماره نامعتبر | حروف و `+0098` رد شدند | PASS | پیام فارسی |
| TC-19 | ابعاد نامعتبر | exponent، hex، صفر و مقدار منفی رد شدند | PASS | parser strict |
| TC-20 | تعداد نامعتبر | exponent، اعشار و عدد خارج از safe integer رد شدند | PASS | عدد صحیح مثبت |
| TC-21 | فیلدهای شرطی | در حالت «هنوز مطمئن نیستم» فیلدهای غیرمرتبط مخفی شدند | PASS | error/customValidity پاک شد |
| TC-22 | تغییر خدمت | مقدار واردشده پاک نشد؛ فیلد مخفی از preview خارج شد | PASS | regression |
| TC-23 | پیش‌نمایش سفارش | ابعاد فارسی و مقادیر مرتبط نمایش داده شدند | PASS | preview text |
| TC-24 | کپی متن | Clipboard API با stub کنترل‌شده فراخوانی شد | PASS | fallback جداگانه تست نشد |
| TC-25 | ساخت لینک واتساپ | URL شامل شماره و متن encode شده ساخته شد | PASS | اپ واقعی باز نشد |
| TC-26 | ارسال واقعی پیام | هیچ پیام واقعی ارسال نشد | PASS | تست عمداً ارسال نکرد |
| TC-27 | FAQ | باز و بسته‌شدن `details` | PASS | native disclosure |
| TC-28 | Keyboard Navigation | Escape منو را بست و فوکوس را برگرداند | PASS | مسیر کامل screen reader نیست |
| TC-29 | Focus State | Skip link با Tab outline قابل مشاهده داشت | PASS | outline ≥3px |
| TC-30 | کنتراست | جفت‌رنگ‌های کلیدی با فرمول WCAG بررسی شدند | PASS | نمونه‌ها در Accessibility report |
| TC-31 | تصویر و فونت | فونت محلی بارگذاری شد؛ تصویر Story عرض ذاتی 560 داشت | PASS | assets محلی |
| TC-32 | Console | خطای Console/JS در اجرای self-contained ثبت نشد | PASS | این تست Production نیست |
| TC-33 | لینک و فایل خراب | مسیرهای محلی HTML/CSS بررسی؛ missing=0 | PASS | local static scan |
| TC-34 | Zoom 200% | Zoom واقعی مرورگر اجرا نشد | NOT TESTED | 320 CSS px بررسی شده |
| TC-35 | Footer و نوار تماس موبایل | Safe Area و hide-on-focus بررسی شد | PASS | browser interaction |
| TC-36 | GitHub Pages subpath | مسیر `/karen-website/` با HTTP محلی و curl | PASS | 22 مسیر 200 |
| TC-37 | Landscape | 844×390 بدون overflow | PASS | Chromium |
| TC-38 | متن فارسی طولانی | در preview به‌صورت text و قابل شکستن بررسی شد | PASS | تست XSS نیز انجام شد |
| TC-39 | عدم ذخیره دائمی اطلاعات | storage API در کد فرم وجود ندارد | PASS | static scan |
| TC-40 | Regression | تماس، واتساپ، فرم، انتخاب خدمت، Portfolio خالی و noindex حفظ شدند | PASS | دامنه تست‌شده مشخص است |

## تست‌های تکمیلی

- منوی تبلت 720px باز شد و در 741px منوی دسکتاپ بازگشت — PASS.
- خطای فیلد در `<details>` بسته، پنل را باز کرد و فوکوس را به فیلد برد — PASS.
- `+0098` رد شد؛ 0098 و +98 متعارف پذیرفته شدند — PASS.
- متن `<img ...>` در پیش‌نمایش به‌صورت متن باقی ماند و DOM جدید ایجاد نکرد — PASS.
- تغییر خدمت به «هنوز مطمئن نیستم» مقادیر را نگه داشت اما فیلدهای مخفی را از متن درخواست حذف کرد — PASS.
- `prefers-reduced-motion: reduce` باعث `scroll-behavior:auto` شد — PASS.

## موارد BLOCKED / NOT TESTED

- `page.goto(http://127.0.0.1:8770/karen-website/)` توسط محیط با `ERR_BLOCKED_BY_ADMINISTRATOR` مسدود شد.
- Production GitHub Pages، Lighthouse، Core Web Vitals، axe-core، Firefox/WebKit، Zoom 200%، صفحه‌کلید مجازی، Clipboard fallback و اپ واقعی WhatsApp تست نشدند.
