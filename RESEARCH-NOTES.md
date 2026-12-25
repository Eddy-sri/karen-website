# Research Notes — KAREN V5 Typography & UI

This note records the standards used to refine the existing V4 website. It is not a claim of formal WCAG certification or a substitute for testing on real devices.

## 1. Typeface selection

The project bundles Noto Sans Arabic locally in WOFF2 format. The Noto documentation describes Noto as a multilingual font collection and identifies Noto Sans Arabic as a sans-serif family for Arabic-script content. The font is distributed under the SIL Open Font License 1.1, which permits bundling with software subject to the license terms. The license file is included in `assets/fonts/`.

References:
- Noto font usage guidance: https://notofonts.github.io/noto-docs/website/use/
- Noto Arabic project and license: https://github.com/notofonts/arabic

## 2. Text hierarchy

The V4 stylesheet mixed small text sizes (often 9–13px) with oversized headings (up to 82px), and used several separate mobile overrides. V5 consolidates the hierarchy into named CSS tokens and a single stylesheet loaded after the V4 visual layer.

The 13px caption floor, 15px secondary text, 16px body text and fluid heading sizes are project design choices for this Persian service website; WCAG does not prescribe a universal font-size scale.

## 3. Accessibility baseline

The design targets WCAG 2.2 AA principles:

- Normal text contrast should be at least 4.5:1; large text at least 3:1.
- Text should remain resizable to 200% without loss of content or functionality.
- WCAG 2.2 AA sets 24×24 CSS pixels as the minimum pointer target size in most cases. This project uses 44–48px targets for primary controls where layout permits, for easier touch use.
- Reduced-motion preferences are respected.

References:
- WCAG 2.2, Contrast Minimum: https://www.w3.org/TR/WCAG22/#contrast-minimum
- WCAG 2.2, Resize Text: https://www.w3.org/TR/WCAG22/#resize-text
- WCAG 2.2, Target Size Minimum: https://www.w3.org/TR/WCAG22/#target-size-minimum

## 4. Contrast checks for key V5 combinations

Calculated using the WCAG relative-luminance contrast formula:

| Foreground | Background | Ratio | Intended use |
|---|---|---:|---|
| `#5e626b` | `#faf8f3` | 5.76:1 | Supporting copy on light surfaces |
| `#c91d31` | `#faf8f3` | 5.34:1 | Small accent text on light surfaces |
| `#ffffff` | `#c91d31` | 5.67:1 | Primary CTA background |
| `#ffffff` | `#a91528` | 6.54:1 | Darker CTA gradient stop |
| `#ff7683` | `#191b20` | 6.70:1 | Accent text on dark surfaces |
| `#ffffff` | `#147a4c` | 5.36:1 | WhatsApp action button |

These are token-pair calculations, not a complete page-wide audit. Images, overlays, focus states and all rendered combinations still require manual and automated testing.

## 5. Implementation notes

- `design-system.css` is intentionally separate from `styles.css`; it is loaded after the legacy V4 visual layer so the new scale wins in the cascade.
- Fonts are self-hosted to avoid requiring a third-party font CDN at runtime.
- The existing V4 content, number, WhatsApp flow, logo assets and static hosting architecture are preserved.
- The form prepares a WhatsApp message. It does not persist requests to a database.
