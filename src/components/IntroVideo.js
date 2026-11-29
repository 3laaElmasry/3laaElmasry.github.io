import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';

// S2: one of Alaa's own reels, so visitors meet him before they message him.
// Renders nothing until a clip is placed in src/assets/video/ (intro.mp4 + intro-poster.jpg).
const videos = import.meta.glob('../assets/video/intro.{mp4,webm}', { eager: true, import: 'default' });
const posters = import.meta.glob('../assets/video/intro-poster.{jpg,webp}', { eager: true, import: 'default' });

const videoSrc = Object.values(videos)[0];
const posterSrc = Object.values(posters)[0];

export function IntroVideo() {
  if (!videoSrc) return '';
  return `
    <div class="intro-video reveal">
      <div class="intro-video__text">
        <h3 class="intro-video__title">${t('intro.title')}</h3>
        <p class="intro-video__subtitle">${t('intro.subtitle')}</p>
      </div>
      <button type="button" class="intro-video__frame" data-intro-video="${videoSrc}" aria-label="${t('intro.play')}">
        ${posterSrc ? `<img src="${posterSrc}" alt="" loading="lazy" decoding="async" width="540" height="960" />` : ''}
        <span class="intro-video__play" aria-hidden="true">${icon('play')}</span>
      </button>
    </div>
  `;
}

// The video file is only requested when the visitor presses play.
export function initIntroVideo() {
  document.querySelectorAll('[data-intro-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = document.createElement('video');
      video.src = btn.dataset.introVideo;
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.className = 'intro-video__player';
      video.setAttribute('aria-label', t('intro.title'));
      btn.replaceWith(video);
      video.focus();
    });
  });
}
