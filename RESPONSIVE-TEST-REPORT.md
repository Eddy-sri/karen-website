# RESPONSIVE TEST REPORT — KAREN V7.1

**Browser:** Chromium headless  
**Method:** رندر واقعی HTML/CSS/JavaScript نسخه و دارایی‌های محلی در صفحه مرورگر  
**Criteria:** `documentElement.scrollWidth == clientWidth` و overlap هدر صفر

## نتایج

| Viewport width | Client width | Scroll width | Header overlap | Status |
|---:|---:|---:|---:|---|
| 320 | 320 | 320 | 0 | PASS |
| 360 | 360 | 360 | 0 | PASS |
| 375 | 375 | 375 | 0 | PASS |
| 390 | 390 | 390 | 0 | PASS |
| 393 | 393 | 393 | 0 | PASS |
| 412 | 412 | 412 | 0 | PASS |
| 430 | 430 | 430 | 0 | PASS |
| 480 | 480 | 480 | 0 | PASS |
| 500 | 500 | 500 | 0 | PASS |
| 520 | 520 | 520 | 0 | PASS |
| 521 | 521 | 521 | 0 | PASS |
| 540 | 540 | 540 | 0 | PASS |
| 600 | 600 | 600 | 0 | PASS |
| 700 | 700 | 700 | 0 | PASS |
| 701 | 701 | 701 | 0 | PASS |
| 720 | 720 | 720 | 0 | PASS |
| 740 | 740 | 740 | 0 | PASS |
| 741 | 741 | 741 | 0 | PASS |
| 768 | 768 | 768 | 0 | PASS |
| 820 | 820 | 820 | 0 | PASS |
| 912 | 912 | 912 | 0 | PASS |
| 1024 | 1024 | 1024 | 0 | PASS |
| 1280 | 1280 | 1280 | 0 | PASS |
| 1366 | 1366 | 1366 | 0 | PASS |
| 1440 | 1440 | 1440 | 0 | PASS |
| 1536 | 1536 | 1536 | 0 | PASS |
| 1920 | 1920 | 1920 | 0 | PASS |
| 2560 | 2560 | 2560 | 0 | PASS |

**نتیجه: 28 از 28 PASS.**

## رفتار هدر

- ≤520px: CTA هدر مخفی؛ منوی موبایل و نوار تماس ثابت فعال.
- 521–700px: منوی موبایل؛ CTA هدر در صورت وجود فضای کافی.
- 701–740px: منوی افشایی برای تبلت باریک.
- ≥741px: منوی دسکتاپ.
- نوار تماس ثابت در زمان فوکوس فرم پنهان می‌شود و Safe Area را رعایت می‌کند.

## حالت‌های اضافی

- Landscape: viewport برابر 844×390؛ بدون overflow — PASS.
- Process grid در تبلت: دو ستون — PASS.
- Process grid در موبایل باریک: یک ستون — PASS.
- Reduced Motion: `scroll-behavior:auto` — PASS.
- Zoom واقعی 200%: NOT TESTED؛ viewport 320 CSS px بررسی شده است.
- Large Text settings و صفحه‌کلید مجازی واقعی: NOT TESTED.

## محدودیت

این نتایج مربوط به Chromium در محیط تست هستند. ناوبری مستقیم مرورگر به HTTP محلی توسط سیاست محیط مسدود شد؛ تست responsive با HTML/CSS/JS واقعی در صفحه self-contained انجام شده است. این گزارش جایگزین تست روی دستگاه واقعی یا Production نیست.
