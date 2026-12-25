# SEO CHECKLIST — KAREN V7.0

## Page-level SEO
- [x] Unique Persian title and meta description for sticker service.
- [x] Self-referencing absolute canonical URL.
- [x] Absolute Open Graph and Twitter URLs.
- [x] Local 1200×630 service OG image.
- [x] One descriptive H1 and structured heading hierarchy.
- [x] Persian language and RTL direction.
- [x] Breadcrumb navigation and BreadcrumbList JSON-LD.
- [x] Schema.org Service with actual provider role and Tehran service area.
- [x] Internal link from homepage sticker card.
- [x] Service CTA carries selected service to quote form.
- [x] No fake portfolio, price, review or address.
- [ ] Owner fact-check and content approval.
- [ ] Remove temporary noindex after approval.
- [ ] Add page URL to sitemap after approval.
- [ ] Inspect URL and canonical in Search Console.

## Site-level Technical SEO
- [x] Homepage canonical remains Project Pages URL.
- [x] Sitemap remains absolute and contains only the homepage while service page is noindex.
- [x] No robots.txt placed in project subdirectory as if it controlled origin root.
- [x] Relative assets and styles on nested route use `../../` and resolve to project root.
- [x] Existing 404 page retained.
- [ ] Verify production 200 for homepage and service page after deploy.
- [ ] Verify actual 404 response for missing path.
- [ ] Verify production canonical/OG and social preview fetch.
- [ ] Search Console property verification and sitemap submission.

## Local SEO
- [x] Tehran identified as current service market.
- [x] Phone number matches confirmed business contact.
- [x] Organization entity retained on homepage.
- [x] Service schema areaServed = Tehran.
- [ ] Confirm service-area versus storefront business model.
- [ ] Confirm real public address only if customers are served there.
- [ ] Create/verify Google Business Profile with accurate service area and address visibility.
- [ ] Keep NAP consistent on genuine business profiles.
- [ ] No fabricated review markup or LocalBusiness address.

## Structured Data
- [x] `Service` on sticker page.
- [x] `BreadcrumbList` on sticker page.
- [x] `Organization` on homepage retained.
- [ ] `LocalBusiness` only if a real, eligible physical address is verified and displayed consistently.
- [ ] Validate deployed page using Rich Results Test and Schema Markup Validator.

## Performance & UX
- [x] Local font files retained.
- [x] No third-party image host introduced.
- [x] CSS responsive breakpoints included for service page.
- [ ] Browser viewport tests 320–1920px.
- [ ] Lighthouse and Core Web Vitals.
- [ ] Confirm page-specific OG image display in social debuggers.
