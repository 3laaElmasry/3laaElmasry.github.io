import { t } from '../i18n/index.js';
import { getWhatsAppUrl } from '../utils/whatsapp.js';
import { icon } from '../utils/icons.js';

// S7: a WhatsApp bar pinned to the bottom on phones, shown once the hero is gone and hidden
// again at the contact section (where the same action is already on screen).
export function MobileCta(lang, projectName) {
  return `
    <div class="mobile-cta" id="mobile-cta">
      <a class="btn btn--whatsapp mobile-cta__btn" href="${getWhatsAppUrl(lang, projectName)}" target="_blank" rel="noopener">
        ${icon('whatsapp')}<span>${t('hero.ctaPrimary')}</span>
      </a>
    </div>
  `;
}

let observer;

export function initMobileCta(startSelector = '#top', endSelector = '#contact') {
  const bar = document.getElementById('mobile-cta');
  if (!bar) return;
  const start = document.querySelector(startSelector);
  const end = document.querySelector(endSelector);
  const footer = document.querySelector('.footer');
  const state = { startVisible: true, endVisible: false, footerVisible: false };
  observer?.disconnect();
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.target === start) state.startVisible = e.isIntersecting;
      if (e.target === end) state.endVisible = e.isIntersecting;
      if (e.target === footer) state.footerVisible = e.isIntersecting;
    });
    const show = !state.startVisible && !state.endVisible && !state.footerVisible;
    bar.classList.toggle('is-visible', show);
    bar.toggleAttribute('inert', !show);
  });
  if (start) observer.observe(start);
  else state.startVisible = false;
  if (end) observer.observe(end);
  if (footer) observer.observe(footer);
}
