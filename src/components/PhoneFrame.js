import { getProjectImage } from '../utils/images.js';

// A phone with the store's full-height mobile capture inside. With `scroll`, the page scrolls
// slowly by itself while the phone is on screen (utils/phonePlay.js). With `build`, it first
// draws a wireframe and wipes it off (utils/buildReveal.js). `vtName` lets the phone morph into
// the project page's hero phone (view transitions).
const SKELETON = `
  <div class="build-skel" aria-hidden="true">
    <span class="build-skel__bar"></span>
    <span class="build-skel__hero"></span>
    <span class="build-skel__row"><i></i><i></i></span>
    <span class="build-skel__btn"></span>
  </div>`;

export function PhoneFrame({ imageFile, alt, build = false, scroll = true, vtName = '', eager = false, extraClass = '' }) {
  const src = getProjectImage(imageFile);
  const classes = ['phone', build && 'phone--build', scroll && 'phone--scroll', extraClass].filter(Boolean).join(' ');
  const vt = vtName ? ` style="--vt-name: ${vtName}"` : '';
  return `
    <div class="${classes}">
      <div class="phone__screen"${vt}>
        ${
          src
            ? `<img class="phone__img" ${eager ? `src="${src}" fetchpriority="high"` : `data-src="${src}"`} alt="${alt}" decoding="async" width="600" height="5200" />`
            : ''
        }
        <span class="phone__island" aria-hidden="true"></span>
        ${build ? SKELETON : ''}
      </div>
    </div>
  `;
}
