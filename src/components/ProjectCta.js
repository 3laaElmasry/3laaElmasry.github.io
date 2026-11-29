import { t } from '../i18n/index.js';
import { getWhatsAppUrl } from '../utils/whatsapp.js';
import { icon } from '../utils/icons.js';

// "Want results like this?" right where the visitor has just seen the number.
export function ProjectCta(project, lang, extraClass = '') {
  return `
    <a class="project-cta ${extraClass}" href="${getWhatsAppUrl(lang, project.name)}" target="_blank" rel="noopener">
      <span class="project-cta__icon" aria-hidden="true">${icon('whatsapp')}</span>
      <span class="project-cta__text">
        <span class="project-cta__line">${t('work.ctaLine')}</span>
        <span class="project-cta__action">${t('work.ctaAction')}</span>
      </span>
    </a>
  `;
}
