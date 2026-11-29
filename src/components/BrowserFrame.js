import { getProjectImage, getProjectSrcset } from '../utils/images.js';

// The skeleton the "store builds itself" reveal draws before the screenshot (utils/buildReveal.js).
const SKELETON = `
  <div class="build-skel" aria-hidden="true">
    <span class="build-skel__bar"></span>
    <span class="build-skel__hero"></span>
    <span class="build-skel__row"><i></i><i></i><i></i></span>
    <span class="build-skel__btn"></span>
  </div>`;

export function BrowserFrame({
  domain,
  imageFile,
  alt,
  tall = false,
  build = false,
  vtName = '',
  sizes = '(min-width: 768px) 560px, 92vw',
  eager = false,
}) {
  const src = getProjectImage(imageFile);
  const srcset = tall ? '' : getProjectSrcset(imageFile);
  const width = tall ? 390 : 1440;
  const height = tall ? 844 : 900;
  const classes = ['browser-frame', tall && 'browser-frame--tall', build && 'browser-frame--build']
    .filter(Boolean)
    .join(' ');
  // a shared name lets the browser morph this screenshot into the project page's hero (and back)
  const vt = vtName ? ` style="--vt-name: ${vtName}"` : '';
  return `
    <div class="${classes}">
      <div class="browser-frame__bar">
        <span class="browser-frame__dots" aria-hidden="true">
          <span class="browser-frame__dot browser-frame__dot--red"></span>
          <span class="browser-frame__dot browser-frame__dot--yellow"></span>
          <span class="browser-frame__dot browser-frame__dot--green"></span>
        </span>
        <span class="browser-frame__domain mono">${domain}</span>
      </div>
      <div class="browser-frame__viewport"${vt}>
        ${
          src
            ? `<img src="${src}"${srcset ? ` srcset="${srcset}" sizes="${sizes}"` : ''} alt="${alt}" ${
                eager ? 'fetchpriority="high"' : 'loading="lazy"'
              } decoding="async" width="${width}" height="${height}" class="browser-frame__img" />`
            : `<div class="browser-frame__placeholder mono">${domain}</div>`
        }
        ${build ? SKELETON : ''}
      </div>
    </div>
  `;
}
