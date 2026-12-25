# CHANGELOG V7.1

## نسخه

`KAREN Website V7.1 — One-Page Design Refinement & Responsive Optimization`

## فایل‌های تغییرکرده

- `index.html`
- `styles.css`
- `design-system.css`
- `script.js`
- `README.md`
- `VERSION.txt`
- `CHANGELOG.md`
- `PROJECT-STATUS.md`
- `ROADMAP.md`
- `BACKLOG.md`
- `DESIGN-SYSTEM.md`
- `DEPLOY-GUIDE.md`
- `TEST-REPORT.md`
- `KNOWN-ISSUES.md`
- `CONTENT-GUIDE.md`

## فایل‌های اضافه‌شده

- `AUDIT-V7.1.md`
- `FILE-INVENTORY-V7.1.md`
- `CHANGELOG-V7.1.md`
- `RESPONSIVE-TEST-REPORT.md`
- `QA-TEST-REPORT.md`
- `ACCESSIBILITY-REPORT.md`
- `DEPLOYMENT-GUIDE.md`
- `FUTURE-BACKLOG.md`
- `CONTENT-REQUIREMENTS.md`

## فایل‌های حذف‌شده

هیچ فایل اجرایی یا دارایی تصویری حذف نشده است. فقط لایه‌های CSS منسوخ V1/V2 و بلوک V4 از داخل `styles.css` پاک‌سازی شده‌اند. `service-pages.css` حفظ شده و فقط از صفحه اصلی جدا شده است.

## اصلاحات

- UI: اصلاح Story background، رنگ عنوان‌ها، کارت‌ها، دکمه‌ها و فرم.
- UX: مسیر تک‌صفحه‌ای، active nav، منوی موبایل و فیلدهای شرطی.
- Responsive: هدر، process grid، Safe Area و 28 عرض صفحه.
- Form: موبایل strict، ابعاد strict، تعداد safe integer، error association، focus management.
- Accessibility: focus ring، کنتراست متن/کنترل، aria-expanded/current/invalid/describedby، reduced motion.
- Content: شفاف‌سازی هماهنگی چاپ با چاپخانه‌های همکار و اجرای نصب توسط کارن؛ حذف گزینه‌های تأییدنشده «تابلو و حروف» و جایگزینی با «سایر خدمات تبلیغاتی».
- Performance: حذف stylesheet غیرضروری از Home، ابعاد تصویر Story، حفظ lazy loading برای تصویر پایین صفحه.
- SEO: حفظ canonical/OG/Sitemap و gate noindex صفحه استیکر.

## تست

- Node syntax، HTML parse، CSS parse، anchors، local paths: PASS.
- Chromium responsive: 28/28 PASS.
- Form/menu interaction: PASS.
- Local HTTP Project Site path: PASS.
- Production/Lighthouse/axe/Firefox/WebKit/Zoom 200%: NOT TESTED/BLOCKED.

## Release

**RELEASE CANDIDATE** — بدون Commit/Push/Deploy از سمت دستیار.
