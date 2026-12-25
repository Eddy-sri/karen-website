# KAREN Design System — V5

## Design intent

A Persian-first, RTL, mobile-first system for a small independent signage, print coordination and installation business. The system prioritizes legibility, direct contact and clear service information over decorative marketing language.

## Typography

Font family: locally hosted **Noto Sans Arabic** with Tahoma/Arial fallbacks. Local hosting avoids a required third-party font request. The font files are licensed under SIL Open Font License 1.1; see `assets/fonts/Noto-Font-License.txt`.

| Role | Desktop | Mobile | Weight | Line height |
|---|---:|---:|---:|---:|
| Hero H1 | fluid 38–72px | fluid 36–50px | 700 | 1.28–1.32 |
| Section H2 | fluid 32–52px | fluid 30–38px | 700 | 1.34–1.42 |
| H3 / card title | 20–24px | 17–20px | 700 | 1.45–1.55 |
| Body | 16px | 16px | 400 | 1.95 |
| Lead paragraph | 18px | 16px | 400 | 2.0 |
| Secondary paragraph | 15px | 15px | 400 | 1.85–2.0 |
| Navigation | 15px | 15px | 500 | 1.5 |
| Button | 15px | 15px | 700 | 1.5 |
| Form label | 15px | 15px | 600 | 1.7 |
| Form control | 16px | 16px | 400 | 1.6 |
| Caption / metadata | 13px | 13px | 400–600 | 1.6–1.9 |

### Persian typography rules

- Do not apply negative letter spacing to Persian headings or paragraphs.
- Keep paragraphs near 60–70 characters per line where layout allows.
- Use line-height around 1.9 for Persian body copy to preserve diacritics and descenders.
- Keep small informational text at 13px or above; do not shrink body copy to fit cards.
- Use tabular numerals and an isolated LTR direction for phone numbers.
- Do not rely on font size alone to communicate hierarchy; use weight, spacing and contrast too.

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#191b20` | Main dark surface and headings |
| `--color-ink-soft` | `#252830` | Secondary dark surface |
| `--color-paper` | `#faf8f3` | Main page background |
| `--color-paper-deep` | `#f0ede6` | Alternate sections |
| `--color-brand` | `#e32b3d` | Primary accent and CTA |
| `--color-brand-dark` | `#c91d31` | Hover and active states |
| `--color-text` | `#20232a` | Main text |
| `--color-text-muted` | `#5e626b` | Supporting text on light surfaces |
| `--color-dark-muted` | `#c7c9ce` | Supporting text on dark surfaces |

## Spacing and layout

- Main content max width: 1180px.
- Page gutter: fluid 20–40px, 20px on narrow mobile.
- Section vertical spacing: fluid 64–104px, around 64px on mobile.
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px.
- Card radius: 10px, 16px and 22px tiers; avoid adding more radius values without need.
- Keep service cards consistent; switch to a single-column stack on narrow mobile widths.

## Controls and accessibility

- Primary buttons: minimum 48px height.
- Navigation and text action targets: minimum 44px height where layout permits.
- Form controls: minimum 52px height and 16px font size to prevent mobile browser zoom.
- Visible keyboard focus: 3px outline with offset.
- Maintain clear contrast between body text and its background; avoid using low-contrast gray for essential instructions.
- Respect `prefers-reduced-motion`.
- Allow browser zoom and text resizing; do not disable user scaling.
- Target WCAG 2.2 AA as the acceptance baseline. This is a design target, not a formal accessibility certification.

## Responsive behavior

- Wide desktop: 1001px and above.
- Tablet / compact laptop: 701–1000px.
- Mobile: 700px and below.
- Narrow mobile: 430px and below.
- Layout, card orientation and heading sizes change at breakpoints; mobile is not simply a scaled-down desktop.

## Files

- Tokens and final overrides: `design-system.css`.
- Page structure: `index.html`.
- Base visual identity: `styles.css`.
- Content configuration: `config.js`.
