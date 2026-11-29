import { t } from '../i18n/index.js';
import { getWhatsAppUrl } from '../utils/whatsapp.js';
import { icon } from '../utils/icons.js';
import { qs, qsa } from '../utils/dom.js';
import { getProjects } from '../content/store.js';
import { onPreloaded, reducedMotion } from '../utils/preloaded.js';

// Cutout of Alaa's own photo (IMG_0620); the preloader flies the same image into this spot.
import portrait480 from '../assets/images/portrait/alaa-480.webp';
import portrait896 from '../assets/images/portrait/alaa-896.webp';
import portraitPng from '../assets/images/portrait/alaa-480.png';

const QUICK_CHIPS = [
  { projectId: 'rull', key: 'quickChips.rull' },
  { projectId: 'ninja', key: 'quickChips.delivery' },
  { projectId: 'naila', key: 'quickChips.speed' },
];

// The number inside a badge ("30+ Brands") gets its own span so it can count up.
function badgeText(text) {
  return text.replace(/\d+/, (n) => `<span class="hero__badge-num" data-badge-count="${n}">${n}</span>`);
}

let badgesCounted = false;

function countBadges() {
  if (badgesCounted || reducedMotion()) return;
  badgesCounted = true;
  qsa('[data-badge-count]').forEach((el, i) => {
    const to = Number(el.dataset.badgeCount);
    const start = performance.now() + 350 + i * 150;
    const tick = (now) => {
      const p = Math.min(Math.max((now - start) / 1000, 0), 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  });
}

// Each word gets its own span so the headline can rise in word by word on load.
function splitWords(text) {
  return text
    .split(' ')
    .map((word, index) => `<span class="hero__word" aria-hidden="true" style="--i:${index}">${word}</span>`)
    .join(' ');
}

export function Hero(lang) {
  return `
    <section class="hero" id="top">
      <div class="container hero__grid">
        <div class="hero__portrait-wrap">
          <div class="hero__glow" aria-hidden="true"></div>
          <picture>
            <source type="image/webp" srcset="${portrait480} 480w, ${portrait896} 896w" sizes="(min-width: 900px) 400px, 76vw" />
            <img
              src="${portraitPng}"
              alt="${t('hero.heroAlt')}"
              width="896"
              height="1302"
              fetchpriority="high"
              class="hero__portrait"
            />
          </picture>
          <div class="hero__badge hero__badge--brands">${badgeText(t('hero.badgeBrands'))}</div>
          <div class="hero__badge hero__badge--satisfaction">${badgeText(t('hero.badgeSatisfaction'))}</div>
        </div>
        <div class="hero__content">
          <div class="availability-pill reveal" data-reveal-delay="80">
            <span class="availability-pill__dot" aria-hidden="true"></span>
            ${t('hero.availability')}
          </div>
          <h1 class="hero__headline" aria-label="${t('hero.headline')}">${splitWords(t('hero.headline'))}</h1>
          <p class="hero__sub reveal" data-reveal-delay="200">${t('hero.sub')}</p>
          <div class="hero__ctas reveal" data-reveal-delay="260">
            <a class="btn btn--primary" href="${getWhatsAppUrl(lang)}" target="_blank" rel="noopener">
              ${t('hero.ctaPrimary')}
            </a>
            <a class="btn btn--secondary" href="#work">
              ${t('hero.ctaSecondary')} ${icon('arrowRight')}
            </a>
          </div>
          <div class="chip-row hero__chips reveal" data-reveal-delay="320">
            ${QUICK_CHIPS.filter((chip) => getProjects().some((p) => p.id === chip.projectId)).map(
              (chip) =>
                `<button type="button" class="chip chip--quick" data-scroll-project="${chip.projectId}">${t(chip.key)}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initHero() {
  onPreloaded(countBadges);
  qsa('[data-scroll-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.scrollProject;
      const target = qs(`[data-project-id="${id}"]`);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.add('project-card--highlight');
      setTimeout(() => target.classList.remove('project-card--highlight'), 1800);
    });
  });
}
