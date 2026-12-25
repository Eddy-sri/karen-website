# Research & Implementation Notes — KAREN V6.1

## Product decision

The portfolio is data-driven and remains part of the existing static HTML/CSS/Vanilla JavaScript architecture. Project entries are maintained in `assets/data/portfolio.js`; no CMS, backend or database was introduced.

## Publication integrity

- Only real completed KAREN projects may be published.
- Each entry must explicitly confirm `isRealProject`, `permissionToPublish`, `privacyReviewed` and `published` as `true`.
- All portfolio image paths must be local and under `assets/portfolio/`.
- No sample, generated or reference project was inserted into the live data.
- Current published project count is zero, so the portfolio and its navigation link stay hidden.

## UX behavior

- Filters appear only when there are at least four valid projects and two distinct service types.
- Project details show only non-empty verified fields.
- Before/after comparison requires both images.
- Gallery navigation supports buttons, ArrowLeft/ArrowRight, Escape and touch swipe.
- Similar-project CTA selects the service and appends the project title to the quote form; it never submits or sends anything.

## Performance and privacy

- Images are local; no remote image hosts or temporary URLs are used.
- Card images are lazy-loaded with intrinsic dimensions and optional AVIF/WebP responsive sources.
- Missing cover images fall back to another project image; cards with no loadable image are removed.
- The static site does not collect or store project viewer data.
- Owner must obtain client consent and review sensitive details before publishing images.

## Verification limits

Static syntax, HTML/CSS parsing, local path and data-model checks passed. Chromium navigation to the local preview was blocked by the execution environment, so visual and touch behavior remain unverified in a real browser/device.
