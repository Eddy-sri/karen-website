# Image Guide — KAREN V6.1

## Portfolio images
- Store images locally under `assets/portfolio/<project-id>/`.
- Prefer AVIF + WebP fallback. Do not link to temporary/external image hosts.
- Use meaningful lowercase filenames.
- Recommended cover ratio: 4:3; recommended gallery size: 1200px long edge or higher if the source is sharp.
- Provide accurate alt text in Persian.
- Set intrinsic `width` and `height` in `portfolio.js` to reduce layout shift.
- Optional responsive variants can be provided as `srcset` / `avifSrcset` arrays of `{ src, width }`.
- Card images use lazy loading. Project detail images load when the user opens the project. Lightbox loads only the selected image.

## Before publishing
- Verify real-project status and client permission.
- Blur/remove license plates, phone numbers, exact addresses, invoices, order codes and private details.
- Do not publish identifiable people without permission.
- Never mark generated concepts, mockups or reference photos as real completed projects.

## Data source
All project content is maintained in `assets/data/portfolio.js`. The portfolio folder contains images only.

## V7.3 — Social preview for homepage

- File: `assets/og-karen-1200.jpg`
- Dimensions: 1200 × 630 px
- Format: JPEG, locally stored
- Purpose: Open Graph and Twitter preview for `https://karensticker.ir/`
- Content: real KAREN logo plus factual service text. Not a photograph of a completed project.
- The previous `assets/og-karen.jpg` remains in the project as the older 600 × 600 brand square and is no longer referenced by homepage metadata.
- Facebook sharing docs recommend at least 1200 × 630. Google Discover prefers images at least 1200 px wide; a logo-only preview is weaker than a representative image. No real project photo exists, so this brand card is the honest substitute.

## V7.0 — Social preview for sticker service

- File: `assets/og-sticker-service.jpg`
- Dimensions: 1200 × 630 px (Open Graph landscape ratio)
- Format: JPEG, locally stored
- Purpose: social preview for `/services/sticker-printing-installation/`
- Status: designed brand graphic / illustrative; not a photograph of a completed KAREN project.
- The service page references this image with an absolute `og:image` URL and Twitter image URL.
- Replace it only with an approved local image/graphic and update the absolute metadata URL and alt text together.
