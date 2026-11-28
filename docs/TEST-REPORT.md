# Test report — 2026-11-28

Environment: local static server, Chromium (Playwright), axe-core 4.10.2.

| Check | Result |
|---|---|
| axe-core (WCAG 2.0/2.1/2.2 A+AA + best practices) — `/`, `/?lang=pl`, `/privacy.html`, `/privacy.html?lang=pl`, desktop 1440×900 + iPhone 13 | **0 violations** (39–41 passes per page) |
| Colour contrast over the background image (axe cannot evaluate; computed manually for the worst case — glass card over the brightest pixel of the sun) | Primary text 8.6:1, body 6.8:1, secondary 4.66:1, emerald accent 5.8:1, "planned" amber 5.9:1 — all ≥ 4.5:1 |
| Keyboard | Tab order: skip link → wordmark → 5 nav links → EN/PL → hero buttons → FAQ items → contact → footer. Visible emerald focus ring on every element. Esc closes the mobile menu and returns focus to the toggle. FAQ uses native `<details>` (Enter/Space). |
| Reduced motion | `prefers-reduced-motion: reduce` → animations/transitions disabled, smooth scroll off |
| Reduced transparency / no `backdrop-filter` | `@supports not (backdrop-filter)` and `prefers-reduced-transparency` → near-opaque obsidian surfaces |
| Forced colours (Windows High Contrast) | Borders and markers switch to system colours |
| Language switch | EN default; PL via button or `?lang=pl`; updates `<html lang>`, title, meta description, ARIA labels; choice kept in `localStorage` |
| JavaScript console errors | None |
| External network requests while loading both pages | **None** (no fonts, analytics or CDNs) |
| Internal links / assets | All resolve |
| External links | EULA, Usage Guidelines, GitHub privacy docs: canonical URLs, could not be fetched from the build sandbox (network policy) — verify once after deployment. GitHub Issues link: 200 |
| Page weight (first load, desktop) | ~11 KB background (WebP) + ~20 KB CSS + ~14 KB JS + ~20 KB HTML, uncompressed |
