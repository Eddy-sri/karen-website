# TEST REPORT — KAREN V7.0 Preview

**Scope:** Technical SEO research, first service page (sticker print coordination + installation), GitHub Pages subpath simulation.

## Static test results

| Test | Status | Evidence |
|---|---|---|
| Node syntax script.js | **PASSED** | node --check exit 0 |
| Node syntax config.js | **PASSED** | node --check exit 0 |
| Node syntax assets/data/portfolio.js | **PASSED** | node --check exit 0 |
| HTML structure index.html | **PASSED** | title=کارن / طراحی، هماهنگی تولید و نصب در تهران; h1=1; duplicate IDs=[]; missing anchors=[] |
| HTML structure services/sticker-printing-installation/index.html | **PASSED** | title=چاپ و نصب استیکر در تهران / اجرای ویترین و شیشه / کارن; h1=1; duplicate IDs=[]; missing anchors=[] |
| HTML structure 404.html | **PASSED** | title=صفحه پیدا نشد / کارن; h1=1; duplicate IDs=[]; missing anchors=[] |
| CSS parse styles.css | **PASSED** | 404 top-level nodes; 0 parse errors |
| CSS parse design-system.css | **PASSED** | 185 top-level nodes; 0 parse errors |
| CSS parse portfolio.css | **PASSED** | 72 top-level nodes; 0 parse errors |
| CSS parse service-pages.css | **PASSED** | 112 top-level nodes; 0 parse errors |
| JSON-LD parse | **PASSED** | ['Service', 'BreadcrumbList'] |
| Service metadata/canonical/OG gate | **PASSED** | canonical=https://eddy-sri.github.io/karen-website/services/sticker-printing-installation/; robots=noindex,follow,max-image-preview:large; description chars=147 |
| Sitemap XML and noindex exclusion | **PASSED** | ['https://eddy-sri.github.io/karen-website/'] |
| Local HTML paths index.html | **PASSED** | [] |
| Local HTML paths services/sticker-printing-installation/index.html | **PASSED** | [] |
| CSS asset/font URLs | **PASSED** | [] |
| Service CTA URL and query preselect | **PASSED** | https://eddy-sri.github.io/karen-website/?service=%D8%A7%D8%B3%D8%AA%DB%8C%DA%A9%D8%B1#contact; parsed service=استیکر |
| No fabricated LocalBusiness schema | **PASSED** | No public physical address was supplied; Service and Organization are used. |
| Local OG image | **PASSED** | (1200, 630); 61330 bytes |
| Responsive breakpoints | **PASSED** | 700px and 900px breakpoints present |
| No new storage/backend behavior | **PASSED** | Existing client-only form architecture retained |

## Tests not completed

- **Production HTTP status:** NOT TESTED. Network DNS resolution to `eddy-sri.github.io` was unavailable in the build environment.
- **Live Google crawl/indexing:** NOT TESTED. Search Console access was not provided.
- **Browser visual/interaction tests:** NOT TESTED. No usable browser runtime was available in this build.
- **Lighthouse / Core Web Vitals:** NOT TESTED.
- **Google Rich Results Test / Schema Markup Validator:** NOT TESTED online; JSON-LD syntax was parsed locally only.
- **Actual social platform preview fetch:** NOT TESTED. OG image exists locally and metadata is absolute, but external fetch must be checked after deployment.

## GitHub Pages Project Site path simulation

The full project was copied into a directory named `karen-website` and served from its parent to simulate the `/karen-website/` base path. Local HTTP requests returned **200** for:

- `/karen-website/`
- `/karen-website/services/sticker-printing-installation/`
- `/karen-website/service-pages.css`
- `/karen-website/assets/og-sticker-service.jpg`
- `/karen-website/assets/fonts/noto-sans-arabic-400.woff2`

This validates static route and asset path resolution in the local simulation; it does not prove the deployed GitHub Pages server is currently serving the new commit.

## SEO publication gate

The service page has `noindex,follow` and is intentionally absent from `sitemap.xml`. This is deliberate until the business owner confirms material types, surface compatibility, design/file preparation, removal of old stickers, site visit/measurement, service coverage and installation constraints. After approval, remove `noindex`, add the absolute canonical URL to the sitemap, deploy, and inspect the URL in Search Console.

## Release assessment

**Static package checks: PASSED.**  
**Production/browser/search performance: NOT TESTED.**  
**Page indexing: intentionally blocked pending owner approval.**
