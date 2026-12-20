// Render Coconala listing images (1220x1240 PNG) from sales/coconala_images/images.html
// Run: node tools/build_menu.js samples/izakaya-demo.json && node tools/render_listing_images.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = path.join(__dirname, '..', 'sales', 'coconala_images');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(dir, 'images.html'));
  await p.waitForLoadState('networkidle');
  for (let i = 1; i <= 5; i++) {
    await p.locator('#img' + i).screenshot({ path: path.join(dir, `listing_${i}.png`) });
  }
  await b.close();
  console.log('rendered 5 images to', dir);
})();
