// Rasterise the generated SVG landscape (and the social card) with the
// pre-installed Chromium. Run: node tools/render.js && python3 tools/optimize.py
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const root = path.resolve(__dirname, '..');
  const out = path.join(__dirname, 'build');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2400, height: 1350 } });
  await page.goto('file://' + path.join(__dirname, 'landscape.svg'));
  await page.screenshot({ path: path.join(out, 'landscape.png') });

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto('file://' + path.join(__dirname, 'og-card.html'));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, 'og-image.png') });

  // PNG favicons from the SVG master
  for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
    await page.setViewportSize({ width: size, height: size });
    await page.goto('file://' + path.join(root, 'assets/img/favicon.svg'));
    await page.waitForTimeout(100);
    await page.screenshot({ path: path.join(root, 'assets/img', name) });
  }
  await browser.close();
})();
