# Inkwell Reveries PWA

The site can be installed from a browser as a Progressive Web App. This is **not** an Apple App Store or Google Play listing.

When launched in standalone mode, `/#/` opens the mobile app library with live CMS stories, real covers, reading progress, and account/theme controls. Story and chapter cards use the same routes and readers as the website; Blueprints for Tomorrow keeps its interactive visual-novel player. The marketing phone on `#/app` is an illustration, not a separately installed app. In development, `?preview-installed=1#/` previews the standalone library in a browser.

- **Android:** Open the production HTTPS site in Chrome or another supporting browser and use the install prompt. If no prompt appears, use the browser menu → **Install app** / **Add to Home screen**.
- **iPhone:** Open the production HTTPS site in Safari → **Share** → **Add to Home Screen**. Safari does not offer the same install prompt as Chromium.

The app shell and previously fetched build assets can load offline. Story chapters are fetched from Supabase and are **not yet guaranteed offline**. Authentication, comments, and other account actions require a connection.

PWA files:

- `public/manifest.webmanifest` — install identity, display mode, icons.
- `public/sw.js` — network-first navigation and cached same-origin app assets; never caches API responses.
- `src/main.jsx` — registers the service worker in production only.
- `scripts/generate-app-icons.py` — regenerates PNG icons from the Inkwell quill motif using Pillow.

After changing the service worker's caching logic, increment the `CACHE` version in `public/sw.js` so old caches are retired.
