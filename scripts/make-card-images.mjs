// Makes the small screenshot variants the cards use (720px wide), so the home page
// doesn't download the full 1440px captures. Re-run after screenshot-projects.mjs.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('src/assets/images/projects');
const files = readdirSync(DIR).filter((f) => /-desktop\.webp$/.test(f));

for (const file of files) {
  const out = path.join(DIR, file.replace(/\.webp$/, '-720.webp'));
  await sharp(path.join(DIR, file)).resize({ width: 720 }).webp({ quality: 74 }).toFile(out);
  console.log('made', path.basename(out));
}
