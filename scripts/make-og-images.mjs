// Link-preview images (WhatsApp, Facebook, LinkedIn, X): 1200×630 JPGs in public/og/.
//   public/og/home.jpg      → the home page (portrait + name + proof numbers)
//   public/og/<id>.jpg      → each project page (store on a phone + result)
// Run after changing the portrait, the projects or the numbers:  npm run og
// The file names are new on purpose: apps cache previews per image URL, so a new URL
// is what makes them show the new design.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { projects } from '../src/data/projects.js';

const OUT = path.resolve('public/og');
mkdirSync(OUT, { recursive: true });

const dataUri = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const portrait = dataUri(path.resolve('src/assets/images/portrait/alaa-896.webp'), 'image/webp');

const FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500&family=Alexandria:wght@600&display=swap';

const base = `
  <link href="${FONTS}" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; overflow: hidden; background: #050406; color: #f6f2f8;
           font-family: Geist, sans-serif; position: relative; }
    .glow { position: absolute; border-radius: 50%; filter: blur(70px);
            background: radial-gradient(closest-side, #b417b9 0%, #720079 50%, transparent 78%); }
    .logo { font-family: 'Instrument Serif', serif; font-style: italic; font-size: 30px; color: #c4bacb; }
    .serif { font-family: 'Instrument Serif', serif; font-weight: 400; }
    .num { font-family: 'Instrument Serif', serif;
           background: linear-gradient(120deg, #e07ae4 0%, #b417b9 55%, #8a0a8f 100%);
           -webkit-background-clip: text; background-clip: text; color: transparent; }
    .muted { color: #958b9e; }
    .url { font-size: 22px; color: #e07ae4; letter-spacing: 0.02em; }
    .ar { font-family: Alexandria, sans-serif; direction: rtl; }
  </style>`;

function homeHtml() {
  return `<!doctype html><html><head>${base}
  <style>
    .glow { width: 760px; height: 760px; right: -140px; top: -40px; opacity: .8; }
    .photo { position: absolute; right: 70px; bottom: 0; height: 600px;
             -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent 100%); }
    .text { position: absolute; left: 72px; top: 64px; width: 640px; }
    h1 { font-size: 96px; line-height: .98; margin-top: 40px; }
    .role { font-size: 32px; margin-top: 18px; color: #f6f2f8; }
    .ar { font-size: 28px; margin-top: 14px; color: #c4bacb; text-align: left; }
    .stats { display: flex; gap: 40px; margin-top: 46px; }
    .stats b { display: block; font-size: 58px; line-height: 1; font-weight: 400; }
    .stats span { font-size: 17px; }
    .url { position: absolute; left: 72px; bottom: 46px; }
  </style></head><body>
    <div class="glow"></div>
    <img class="photo" src="${portrait}" />
    <div class="text">
      <div class="logo">Elmasry.</div>
      <h1 class="serif">Alaa Elmasry</h1>
      <div class="role">Shopify Developer &amp; CRO Specialist</div>
      <div class="ar">ببني متاجر Shopify بتبيع</div>
      <div class="stats">
        <div><b class="num">30+</b><span class="muted">Brands</span></div>
        <div><b class="num">5x</b><span class="muted">Sales (Rull)</span></div>
        <div><b class="num">83%</b><span class="muted">Delivery (Ninja)</span></div>
      </div>
    </div>
    <div class="url">3laaelmasry.github.io</div>
  </body></html>`;
}

function projectHtml(p, shot) {
  const result = p.metric
    ? `<div class="metric"><b class="num">${p.metric.value}</b><span>${p.metric.label.en}</span></div>`
    : `<div class="highlight">${p.highlight.en}</div>`;
  return `<!doctype html><html><head>${base}
  <style>
    .glow { width: 620px; height: 620px; right: 40px; top: 10px; opacity: .65; }
    .phone { position: absolute; right: 150px; top: 46px; width: 300px; height: 620px; padding: 10px;
             border-radius: 44px; background: linear-gradient(160deg,#2a2330,#121016 45%,#1d1822);
             box-shadow: 0 0 0 1px rgba(255,255,255,.1), 0 40px 80px -30px #000; }
    .screen { width: 100%; height: 100%; border-radius: 36px; overflow: hidden; background: #19141f; }
    .screen img { width: 100%; display: block; }
    .text { position: absolute; left: 72px; top: 64px; width: 600px; }
    .cat { font-size: 20px; margin-top: 44px; }
    h1 { font-size: 88px; line-height: 1; margin-top: 12px; }
    .metric { margin-top: 26px; display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; }
    .metric b { font-size: 72px; line-height: 1; font-weight: 400; }
    .metric span { font-size: 24px; color: #e07ae4; }
    .highlight { margin-top: 26px; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 40px; color: #e07ae4; }
    .by { font-size: 22px; margin-top: 34px; color: #c4bacb; }
    .url { position: absolute; left: 72px; bottom: 46px; }
  </style></head><body>
    <div class="glow"></div>
    <div class="phone"><div class="screen"><img src="${shot}" /></div></div>
    <div class="text">
      <div class="logo">Elmasry.</div>
      <div class="cat muted">${p.category.en}</div>
      <h1 class="serif">${p.name}</h1>
      ${result}
      <div class="by">Shopify store by Alaa Elmasry</div>
    </div>
    <div class="url">3laaelmasry.github.io/work/${p.id}</div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

async function render(html, file) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, file));
  console.log('made', file);
}

await render(homeHtml(), 'home.jpg');
for (const p of projects) {
  const file = p.screenshots.mobileFull || p.screenshots.mobile;
  const shot = dataUri(path.resolve('src/assets/images/projects', file), 'image/webp');
  await render(projectHtml(p, shot), `${p.id}.jpg`);
}
await browser.close();
