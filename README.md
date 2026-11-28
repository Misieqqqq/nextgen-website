# NextGen — project website

Official public website for **NextGen**, an independent Minecraft: Java Edition launcher and client in pre-release development.

> NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.

- Static HTML5 / CSS3 / minimal vanilla JavaScript — no backend, no database, no build step, no dependencies.
- No analytics, tracking, cookies, ads or third-party requests (system fonts only).
- English (default) and Polish, switchable at runtime (`?lang=pl` also works).
- Hosted on GitHub Pages: <https://misieqqqq.github.io/nextgen-website/>

## Structure

```
index.html            Home page (overview, features, security, status, FAQ, contact)
privacy.html          Privacy information for the website
assets/css/style.css  "Mineral Glass" design system
assets/js/main.js     Language switcher (EN/PL), mobile menu, active-section highlight
assets/img/           Optimised background (WebP + JPEG fallback, 3 sizes), favicons, OG image
robots.txt, sitemap.xml
tools/                Source and scripts for the original artwork (not deployed)
docs/                 Deployment guide, test report, screenshots (not deployed)
.github/workflows/pages.yml  GitHub Pages deployment
```

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Artwork

All imagery is original and generated procedurally by `tools/landscape.py` (a voxel-style lakeside sunset). No Minecraft screenshots, textures, logos or official artwork are used. To regenerate:

```bash
python3 tools/landscape.py && node tools/render.js && python3 tools/optimize.py && rm -rf tools/build
```

(`render.js` needs Playwright + Chromium, `optimize.py` needs Pillow.) The background can later be replaced with original in-game screenshots captured by the team, as permitted by the Minecraft Usage Guidelines — keep the same file names and sizes in `assets/img/bg-*.{webp,jpg}`.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for deployment.
