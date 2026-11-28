# Deployment — GitHub Pages

The site is deployed by the workflow `.github/workflows/pages.yml` on every push to `main` (or manually via *Actions → Deploy website to GitHub Pages → Run workflow*). It copies only the public files (`index.html`, `privacy.html`, `assets/`, `robots.txt`, `sitemap.xml`) into the Pages artifact; `tools/` and `docs/` are not published.

## One-time setup (repository owner)

1. The repository must be **public** (GitHub Pages on a free plan requires it). ✅ `Misieqqqq/nextgen-website` is public.
2. *Settings → Pages → Build and deployment → Source:* select **GitHub Actions**.
3. Merge the website branch into `main`. The workflow runs automatically.
4. *Actions* tab → confirm the "Deploy website to GitHub Pages" run is green.
5. The site is available at **https://misieqqqq.github.io/nextgen-website/**.

No secrets, tokens or paid services are required. Do not add a custom domain until the final brand name and domain are chosen; when one is added, update the absolute URLs in `index.html`, `privacy.html`, `robots.txt` and `sitemap.xml` (search for `misieqqqq.github.io`).

## Post-deployment verification

Run in a private/incognito window (no GitHub login):

```bash
curl -sI https://misieqqqq.github.io/nextgen-website/ | head -1
curl -sI https://misieqqqq.github.io/nextgen-website/privacy.html | head -1
curl -sI https://misieqqqq.github.io/nextgen-website/assets/img/og-image.jpg | head -1
```

Each should return `HTTP/2 200`. Also open the external footer links (Minecraft EULA, Usage Guidelines) and the GitHub privacy links on the privacy page.

## Minecraft AppID review form

Use `https://misieqqqq.github.io/nextgen-website/` for "Associated website or domain".

## Updating content

- Text lives in `index.html` / `privacy.html` (English) and in the `PL` dictionary in `assets/js/main.js` (Polish). Every translatable element has a `data-i18n` key; keep both languages in sync.
- Contact information is in the `#contact` section of `index.html`.
