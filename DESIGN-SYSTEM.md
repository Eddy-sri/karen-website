# DESIGN SYSTEM — KAREN V6.1

## Brand tokens (preserved)
- Charcoal: `#191B20`
- Red: `#E32B3D`
- Cream: `#FAF8F3`
- Font: local Noto Sans Arabic family
- Direction: RTL / Persian

## Portfolio components
- Project card: image-led, 4:3 crop, title, optional service label and optional description.
- Filters: pill buttons; only shown when there are at least 4 valid projects and at least 2 service categories.
- Project detail: responsive two-column desktop / single-column mobile.
- Lightbox: dark surface, visible previous/next/close controls, keyboard and touch support.
- Before/after: overlay slider, only rendered when both local images exist.
- Empty portfolio: section and navigation are hidden until at least one approved project image loads.

## Accessibility
- Native `<dialog>` where supported.
- Buttons have Persian accessible names.
- Keyboard: Escape closes native dialog; ArrowLeft/ArrowRight change Lightbox image.
- Range slider has an accessible label.
- Focus-visible outlines use brand red.
- Images require alt text or fall back to the project title.

## Image rules
- Local-only paths under `assets/portfolio/`.
- Prefer AVIF with WebP fallback.
- Provide width/height to reserve layout space.
- Card images lazy-load; detail cover loads eagerly only after the user opens a project.
- Do not use portfolio images as proof unless the project is real and permission/privacy checks are complete.
