# PROJECT STATUS — KAREN V7.0

**Version:** 7.0 — Technical SEO Foundation / Sticker Service Page Preview  
**Build type:** Static website  
**Base:** V6.1  
**Production URL:** https://eddy-sri.github.io/karen-website/

## Current status

- [x] بررسی سورس واقعی V6.1 و ساختار فعلی SEO.
- [x] بررسی نمونه صفحات رقبا و SERP برای عبارات استیکر، مش و پلکسی.
- [x] ایجاد Keyword Map با intent و مقصد صفحه.
- [x] ایجاد صفحه مستقل چاپ و نصب استیکر.
- [x] حفظ فارسی، RTL، فونت، لوگو، رنگ و معماری Static.
- [x] canonical و Open Graph absolute و تصویر اجتماعی محلی.
- [x] Schema.org Service و BreadcrumbList.
- [x] لینک داخلی از کارت استیکر صفحه اصلی.
- [x] پیش‌انتخاب استیکر در فرم از طریق URL query.
- [x] مستند تأیید فنی و محتوایی مالک.

## Indexing gate

صفحه `/services/sticker-printing-installation/` عمداً دارای `noindex,follow` است و در sitemap نیست. پس از تأیید مالک باید:
1. noindex برداشته شود.
2. URL به sitemap افزوده شود.
3. Search Console URL inspection اجرا شود.
4. وضعیت ایندکس و canonical منتخب بررسی شود.

## Scope intentionally not built

- صفحه مستقل مش.
- صفحه مستقل پلکسی.
- مقاله تفاوت استیکر و مش.
- صفحات محله‌ای تهران.
- LocalBusiness Schema با آدرس ساختگی.

## Business truth

چاپ با چاپخانه‌های همکار هماهنگ می‌شود؛ نصب و اجرا توسط کارن انجام می‌شود. هیچ مالکیت چاپخانه، دستگاه یا کارگاه ادعا نشده است.

## Not claimed as tested

تست واقعی مرورگر، viewport، Lighthouse، HTTP status روی production و Search Console **NOT TESTED/BLOCKED** هستند. گزارش دقیق در `TEST-REPORT.md` قرار دارد.
