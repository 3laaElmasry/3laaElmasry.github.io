// Full-height mobile captures (390px wide at 2x) for the phone mockups on cards and project pages.
// Output: src/assets/images/projects/<slug>-mobile-full.webp (600px wide, height capped).
//   node scripts/screenshot-mobile.mjs            -> every target
//   node scripts/screenshot-mobile.mjs ninja      -> only those slugs
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';

const OUT_DIR = path.resolve('src/assets/images/projects');
const MAX_CSS_HEIGHT = 2600; // keeps the files light; the phone scrolls through this much of the page
const OUT_WIDTH = 600;

const TARGETS = [
  { slug: 'almosaad', url: 'https://almosad-emtop.com/' },
  { slug: 'almosaad-collection', url: 'https://almosad-emtop.com/collections/best-sellers' },
  { slug: 'almosaad-product', url: 'https://almosad-emtop.com/products/emtop-ecdl205062' },
  { slug: 'alrajhi', url: 'https://alrajhiindustry.com' },
  { slug: 'ninja', url: 'https://ninjawear-store.myshopify.com/' },
  { slug: 'bahary', url: 'https://bahary.shop' },
  { slug: 'rull-home', url: 'https://www.rullclothes.com' },
  { slug: 'rull-product', url: 'https://www.rullclothes.com/products/premium-essential-tee-38' },
  { slug: 'naila', url: 'https://naila-eg.com' },
];

async function dismiss(page) {
  for (const sel of ['button:has-text("Accept")', 'button:has-text("OK")', '[aria-label="Close"]', '[aria-label="close"]', '.modal-close', 'button:has-text("×")']) {
    try {
      const el = page.locator(sel).first();
      if (await el.isVisible({ timeout: 500 })) await el.click({ timeout: 500 });
    } catch {
      /* best effort */
    }
  }
  await page.keyboard.press('Escape').catch(() => {});
}

async function capture(browser, { slug, url }) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2000);
    await dismiss(page);
    // walk down so lazy images load, then back to the top
    await page.evaluate(async (max) => {
      for (let y = 0; y < Math.min(document.body.scrollHeight, max); y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    }, MAX_CSS_HEIGHT);
    await page.waitForTimeout(1200);
    await dismiss(page);
    const buf = await page.screenshot({ fullPage: true, type: 'png' });
    const meta = await sharp(buf).metadata();
    const h = Math.min(meta.height, MAX_CSS_HEIGHT * 2);
    await sharp(buf)
      .extract({ left: 0, top: 0, width: meta.width, height: h })
      .resize({ width: OUT_WIDTH })
      .webp({ quality: 72 })
      .toFile(path.join(OUT_DIR, `${slug}-mobile-full.webp`));
    console.log(`done ${slug} (${meta.width}x${meta.height} -> capped ${h})`);
  } catch (err) {
    console.log(`FAILED ${slug}: ${err.message} (kept any previous file)`);
  }
  await ctx.close();
}

const only = process.argv.slice(2);
const browser = await chromium.launch();
for (const t of TARGETS.filter((t) => !only.length || only.includes(t.slug))) await capture(browser, t);
await browser.close();
