import { t } from '../i18n/index.js';
import { site } from '../data/site.js';
import { qs } from '../utils/dom.js';

import portrait896 from '../assets/images/portrait/alaa-896.webp';

// The bar takes this long to fill; keep it in sync with --preload-duration in preloader.css.
const FILL_MS = 1500;
const FLIGHT_MS = 950;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Preloader(lang) {
  return `
    <div class="preloader" id="preloader" role="status">
      <span class="visually-hidden">${t('preloader.label')}</span>
      <div class="preloader__stage" aria-hidden="true">
        <div class="preloader__glow"></div>
        <img class="preloader__portrait" src="${portrait896}" alt="" width="896" height="1302" decoding="async" />
      </div>
      <p class="preloader__name" aria-hidden="true">${site.name[lang]}</p>
      <div class="preloader__bar" aria-hidden="true"><span class="preloader__fill"></span></div>
    </div>
  `;
}

const SEEN_KEY = 'alaa-preloader-seen';

function finish(root, preloader) {
  root.classList.remove('is-preloading');
  root.classList.add('is-loaded');
  preloader?.remove();
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event('preloader:done'));
}

function seenThisVisit() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

// Moves the preloader portrait onto the hero portrait (same image, same aspect ratio),
// so it reads as one photo dropping into its place.
async function fly(img, target) {
  const from = img.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const scale = to.width / from.width;
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const flight = img.animate(
    [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
    { duration: FLIGHT_MS, easing: 'cubic-bezier(0.7, 0, 0.18, 1)', fill: 'forwards' }
  );
  await flight.finished;
}

export async function runPreloader(lang) {
  const root = document.documentElement;
  // once per visit: coming back from a project page should not replay it
  if (seenThisVisit()) {
    finish(root, null);
    return;
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  document.body.insertAdjacentHTML('beforeend', Preloader(lang));
  const preloader = qs('#preloader');
  const img = qs('.preloader__portrait', preloader);

  try {
    await img.decode();
  } catch {
    /* show it anyway */
  }

  if (reducedMotion()) {
    await sleep(400);
    finish(root, preloader);
    return;
  }

  preloader.classList.add('is-running');
  await sleep(FILL_MS + 150);

  const target = qs('.hero__portrait');
  preloader.classList.add('is-leaving');
  if (target) {
    try {
      await fly(img, target);
    } catch {
      /* animation API unavailable: fall through to the fade */
    }
  } else {
    await sleep(500);
  }
  finish(root, preloader);
}
