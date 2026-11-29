import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';
import { services } from '../data/services.js';
import { getThemeImage } from '../utils/images.js';
import { initCarousel } from '../utils/carousel.js';
import { CarouselNav } from './CarouselNav.js';
import { DesignToTheme } from './DesignToTheme.js';
import { processSteps } from '../data/process.js';

// How the work runs, folded into Services (it used to be its own section).
function processStrip() {
  return `
    <div class="process-strip reveal">
      <h3 class="process-strip__title">${t('process.title')}</h3>
      <ol class="process-strip__list">
        ${processSteps
          .map(
            (step) => `
          <li class="process-strip__step">
            <span class="process-strip__num mono" aria-hidden="true">${step.number}</span>
            <span class="process-strip__name">${t(`process.steps.${step.id}.title`)}</span>
            <span class="process-strip__desc">${t(`process.steps.${step.id}.description`)}</span>
          </li>`
          )
          .join('')}
      </ol>
    </div>`;
}

export function Services(lang) {
  return `
    <section id="services" class="services">
      <div class="container">
        <div class="carousel-head reveal">
          <div class="section-head services__section-head">
            <span class="section-head__eyebrow mono">${t('services.eyebrow')}</span>
            <h2 class="section-head__title">${t('services.title')}</h2>
            <p class="section-head__subtitle">${t('services.subtitle')}</p>
          </div>
          ${CarouselNav('services-track', t('services.prev'), t('services.next'))}
        </div>
        <div class="carousel-track services__carousel" id="services-track" tabindex="0" role="region" aria-label="${t('services.title')}">
          ${services
            .map(
              (service) => `
            <article class="service-card">
              <div class="service-card__media">
                ${
                  service.themeImage
                    ? `<img src="${getThemeImage(service.themeImage)}" alt="${t('services.themeImageAlt')}" loading="lazy" class="service-card__theme-img" />`
                    : DesignToTheme(t('services.designToThemeAlt'))
                }
              </div>
              <div class="service-card__body">
                <div class="service-card__icon" aria-hidden="true">${icon(service.icon)}</div>
                <h3 class="service-card__title">${t(`services.items.${service.id}.title`)}</h3>
                <p class="service-card__description">${t(`services.items.${service.id}.description`)}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
        ${processStrip()}
      </div>
    </section>
  `;
}

export function initServices() {
  initCarousel('services-track');
}
