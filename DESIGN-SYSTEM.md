# DESIGN SYSTEM — KAREN V7.1.1

## هویت ثابت
- Charcoal: `#191B20`
- Brand Red: `#E32B3D`
- Warm Cream: `#FAF8F3`
- Local font: Noto Sans Arabic
- Persian / RTL

رنگ اصلی برند تغییر نکرده است. برای متن‌های کوچک روی پس‌زمینه روشن، رنگ کاربردی تیره‌تر `#C91D31` استفاده می‌شود تا کنتراست مناسب حفظ شود.

## Responsive layout
- قاب محتوای مشترک با `--container: 1180px` محدود می‌شود.
- تمام عناصر `.container` با `margin-inline: auto` در مرکز صفحه قرار می‌گیرند.
- Hero در دسکتاپ دو ستون و در موبایل یک ستون است.
- عنوان Hero در دسکتاپ با `clamp()` محدود شده تا در ستون متن قرار بگیرد.
- Services، Process، Story، FAQ و Contact ساختار واکنش‌گرا را حفظ می‌کنند.

## فایل‌ها
- `styles.css`: پایه و ساختار/ظاهر اصلی صفحه.
- `design-system.css`: توکن‌ها، تایپوگرافی، فرم، دسترس‌پذیری و refinement.
- `portfolio.css`: اجزای Portfolio که تا زمان وجود پروژه واقعی مخفی هستند.
- `service-pages.css`: صفحه جزئیات استیکر.

در V7.1.1 فقط هم‌ترازی container و اندازه Hero دسکتاپ اصلاح شد؛ هویت بصری و ساختار اصلی تغییر نکرد.
