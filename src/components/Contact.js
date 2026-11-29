import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';
import { getWhatsAppUrl } from '../utils/whatsapp.js';
import { getSite } from '../content/store.js';

export function Contact(lang) {
  const site = getSite();
  const telHref = `tel:${site.phone.replace(/\s+/g, '')}`;

  return `
    <section id="contact" class="contact">
      <div class="container">
        <div class="section-head reveal">
          <span class="section-head__eyebrow mono">${t('contact.eyebrow')}</span>
          <h2 class="contact__title" data-light-words>${t('contact.title')}</h2>
        </div>

        <div class="contact__cards reveal">
          <a class="contact-card" href="${getWhatsAppUrl(lang)}" target="_blank" rel="noopener">
            <span class="contact-card__icon contact-card__icon--whatsapp">${icon('whatsapp')}</span>
            <span class="contact-card__label mono">${t('contact.whatsapp')}</span>
            <span class="contact-card__value"><bdi dir="ltr">${site.phone}</bdi></span>
          </a>
          <a class="contact-card" href="mailto:${site.email}">
            <span class="contact-card__icon">${icon('email')}</span>
            <span class="contact-card__label mono">${t('contact.email')}</span>
            <span class="contact-card__value"><bdi dir="ltr">${site.email}</bdi></span>
          </a>
          <a class="contact-card" href="${telHref}">
            <span class="contact-card__icon">${icon('phone')}</span>
            <span class="contact-card__label mono">${t('contact.phone')}</span>
            <span class="contact-card__value"><bdi dir="ltr">${site.phone}</bdi></span>
          </a>
        </div>

      </div>
    </section>
  `;
}

// The social links live in the footer right below, so they are not repeated here.
export function initContact() {}
