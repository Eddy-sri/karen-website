# KAREN static site for Hamravesh Darkube / Hamgit.
# Official sources checked 2026-12-25:
# - Git-repo apps require a Dockerfile: https://docs.hamravesh.com/products/darkube/create/git-repo/intro/
# - Static front-end example serves files with nginx: https://docs.hamravesh.com/products/darkube/create/popular/react-app/
# - Service port 80 for nginx: same React guide
# - Hamravesh registry used in official Dockerfiles: hub.hamdocker.ir
#   https://docs.hamravesh.com/products/darkube/darkube/first-app/
#
# Live nginx one-click page on 2026-12-25 did not list a static-site Dockerfile.
# Search indexes still show an older recipe using hub.hamdocker.ir/nginx:1.22.0
# and a project/ folder. This file keeps site files at repo root so ZIP upload
# stays simple, and copies them into the nginx html directory documented in
# Darkube Custom Config examples: /usr/share/nginx/html
#
# If Darkube cannot pull this image, replace the FROM line with the nginx image
# name shown in the Hamravesh console or current official docs. Do not guess.

FROM hub.hamdocker.ir/nginx:1.22.0

COPY nginx-configs/default.conf /etc/nginx/conf.d/default.conf

COPY index.html 404.html robots.txt sitemap.xml config.js script.js styles.css design-system.css portfolio.css service-pages.css /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY services /usr/share/nginx/html/services

EXPOSE 80
