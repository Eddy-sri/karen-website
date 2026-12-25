# راهنمای انتشار KAREN V7.0 Preview روی GitHub Pages

## انتشار بسته برای بازبینی

1. فایل ZIP نسخه V7.0 را دانلود و Extract All کنید.
2. وارد پوشه استخراج‌شده شوید.
3. تمام محتویات داخل آن را انتخاب کنید؛ خود پوشه والد را انتخاب نکنید.
4. مخزن `Eddy-sri/karen-website` را در GitHub باز کنید.
5. شاخه `main` را باز کنید و از **Add file → Upload files** استفاده کنید.
6. فایل‌ها را در ریشه مخزن قرار دهید و نسخه‌های جدید را جایگزین کنید.
7. Commit با پیام `Deploy KAREN V7.0 — Sticker Service SEO Preview` ثبت کنید.
8. در **Settings → Pages** بررسی کنید Source روی `Deploy from a branch`، Branch روی `main` و Folder روی `/(root)` باشد.
9. پس از انتشار، این دو URL را باز کنید:
   - `https://eddy-sri.github.io/karen-website/`
   - `https://eddy-sri.github.io/karen-website/services/sticker-printing-installation/`

## وضعیت ایندکس پیش از تأیید

صفحه استیکر در این بسته `noindex,follow` دارد و عمداً در `sitemap.xml` قرار نگرفته است. این کار برای بازبینی متن و ادعاهای فنی است. انتشار فایل‌ها برای بازبینی ممکن است؛ اما صفحه تا تأیید مالک نباید وارد نتایج جستجو شود.

## پس از تأیید مالک

1. فایل `services/sticker-printing-installation/index.html` را باز کنید.
2. متای زیر را پیدا کنید:

   `<meta name="robots" content="noindex,follow,max-image-preview:large">`

3. آن را به این مقدار تغییر دهید:

   `<meta name="robots" content="index,follow,max-image-preview:large">`

4. URL زیر را به `sitemap.xml` اضافه کنید:

   `https://eddy-sri.github.io/karen-website/services/sticker-printing-installation/`

5. Commit جدید ثبت کنید.
6. در Google Search Console، property از نوع URL-prefix برای `https://eddy-sri.github.io/karen-website/` را تأیید کنید.
7. Sitemap را با URL زیر ارسال کنید:

   `https://eddy-sri.github.io/karen-website/sitemap.xml`

8. از URL Inspection برای صفحه استیکر استفاده کنید و پس از قابل‌دسترسی‌شدن صفحه، درخواست ایندکس بدهید.

ارسال sitemap یا درخواست ایندکس، تضمین نمی‌کند که گوگل صفحه را فوراً یا حتماً ایندکس کند.

## robots.txt در GitHub Project Pages

فایل robots.txt استاندارد در ریشه origin قرار می‌گیرد. برای سایت پروژه‌ای با آدرس `https://eddy-sri.github.io/karen-website/`، فایل `robots.txt` داخل repository در مسیر `/karen-website/robots.txt` قرار می‌گیرد و جایگزین `https://eddy-sri.github.io/robots.txt` نیست. بنابراین این بسته robots.txt گمراه‌کننده‌ای اضافه نمی‌کند. اگر دامنه اختصاصی متصل شد، وضعیت robots.txt دوباره بررسی شود.

## تست پس از انتشار

- صفحه اصلی و صفحه استیکر در دسکتاپ و موبایل باز شوند.
- روی CTA صفحه استیکر کلیک شود؛ فرم باید در صفحه اصلی با «استیکر» از قبل انتخاب‌شده باز شود.
- شماره تماس و واتساپ بررسی شوند.
- View Source برای canonical، meta robots، OG و JSON-LD بررسی شود.
- آدرس صفحه باید 200 و یک مسیر ناموجود باید 404 واقعی برگرداند.
- Rich Results Test / Schema Markup Validator و social preview debugger اجرا شوند.
- Lighthouse روی موبایل و دسکتاپ اجرا شود.

## بازگشت به نسخه قبل

در GitHub از تب Commits، Commit پیشین را Revert کنید یا فایل‌های نسخه قبلی V6.1 را دوباره در ریشه آپلود و Commit کنید. پیش از بازگشت، Commit فعلی را نگه دارید.
