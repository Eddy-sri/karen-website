# Deploy KAREN V5 to the existing GitHub Pages site

This is an update to the existing V4 repository. Do not create a new repository and do not change the GitHub Pages source settings.

## A. Download and extract

1. Download `karen-website-v5.zip`.
2. Right-click it and choose **Extract All**.
3. Open the extracted `karen-website-v5` folder.
4. Select the contents inside that folder, not the parent folder itself.

## B. Upload to the existing repository

1. Open: https://github.com/Eddy-sri/karen-website
2. Confirm the branch selector shows `main`.
3. Choose **Add file → Upload files**.
4. Drag the selected V5 contents into the upload area.
5. Check that the root upload includes `index.html`, `styles.css`, `design-system.css`, `script.js`, `config.js`, and `assets/`.
6. In particular, check that `assets/fonts/` contains all four `.woff2` files and the font license.
7. If GitHub shows a conflict for a file with the same path, stop and use GitHub's replace/edit flow for that file; do not rename the file or place the whole V5 folder inside the repository.
8. Commit message: `Deploy KAREN Website V5 — typography system`.
9. Commit directly to `main`.

## C. Verify GitHub Pages

1. Open https://github.com/Eddy-sri/karen-website/settings/pages
2. Keep Source as `Deploy from a branch`.
3. Keep Branch as `main` and folder as `/(root)`.
4. Wait for the Pages deployment to finish.
5. Open https://eddy-sri.github.io/karen-website/.
6. Hard-refresh with `Ctrl + Shift + R`; if the old font remains cached, open a private/incognito window.

## D. What to check on the live site

- Persian text is still right-to-left.
- Text is visibly more consistent and readable; body copy and form controls should no longer look tiny.
- Header navigation and buttons remain readable on mobile.
- Service cards stack cleanly on narrow screens.
- Phone display is `۰۹۱۲ ۰۸۶ ۳۷۷۱`.
- Call and WhatsApp links work.
- The browser tab shows the KAREN favicon.
- Form submission opens WhatsApp with a prepared message.

## E. If the font does not load

Check that these paths exist in the repository with the exact spelling:

```text
assets/fonts/noto-sans-arabic-400.woff2
assets/fonts/noto-sans-arabic-500.woff2
assets/fonts/noto-sans-arabic-600.woff2
assets/fonts/noto-sans-arabic-700.woff2
```

Also confirm that `index.html` loads `design-system.css` after `styles.css`.
