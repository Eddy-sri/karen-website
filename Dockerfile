# KAREN static site for Hamravesh Darkube / Hamgit.
# Official sources checked 2026-12-25:
# - Git-repo apps require a Dockerfile: https://docs.hamravesh.com/products/darkube/create/git-repo/intro/
# - Static front-end example serves files with nginx: https://docs.hamravesh.com/products/darkube/create/popular/react-app/
# - Service port 80 for nginx: same React guide
# - Hamravesh registry used in official Dockerfiles: hub.hamdocker.ir
#   https://docs.hamravesh.com/products/darkube/darkube/first-app/
#
# nginx.org on 2026-12-25 lists 1.30.x as the current stable line and 1.31.x as mainline.
# nginx 1.22 is no longer a supported upstream line.
# Registry check on 2026-12-25:
# - hub.hamdocker.ir/nginx:1.22.0 exists
# - hub.hamdocker.ir/nginx:1.30.9 returned "no such manifest"
# - hub.hamdocker.ir/nginx:1.31.11 could not be verified (registry timeout)
# This file therefore keeps the verified Hamravesh image name. Do not guess a newer tag.
# If Darkube cannot pull this image, replace the FROM line with the nginx image
# name shown in the Hamravesh console or current official docs.

FROM hub.hamdocker.ir/nginx:1.22.0

COPY nginx-configs/default.conf /etc/nginx/conf.d/default.conf

COPY index.html 404.html robots.txt sitemap.xml config.js script.js styles.css design-system.css portfolio.css service-pages.css /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY services /usr/share/nginx/html/services

EXPOSE 80
