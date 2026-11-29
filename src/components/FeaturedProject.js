import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';
import { projectUrl } from '../utils/routes.js';
import { PhoneFrame } from './PhoneFrame.js';
import { ProjectMetric } from './ProjectMetric.js';
import { ProjectCta } from './ProjectCta.js';

// Featured project: three phones fanned out (home in front, two more pages of the store behind).
function phoneFan(project) {
  const [start, end] = project.screenshots.mobileGallery || [];
  const side = (file, pos) =>
    file ? PhoneFrame({ imageFile: file, alt: '', scroll: false, extraClass: `phone--side phone--${pos}` }) : '';
  return `
    <div class="phone-fan">
      ${side(start, 'start')}
      ${PhoneFrame({
        imageFile: project.screenshots.mobileFull || project.screenshots.mobile,
        alt: `${project.name} — ${t('work.mobileLabel')}`,
        build: true,
        vtName: `shot-${project.id}`,
      })}
      ${side(end, 'end')}
    </div>`;
}

export function FeaturedProject(project, lang) {
  return `
    <article class="featured-project reveal" data-project-id="${project.id}">
      <a class="featured-project__media" href="${projectUrl(project.id)}" tabindex="-1" aria-hidden="true">
        ${phoneFan(project)}
      </a>
      <div class="featured-project__body">
        <p class="featured-project__category mono">${project.category[lang]}</p>
        <h3 class="featured-project__title">${project.name}</h3>
        ${ProjectMetric(project, lang, 'featured-project__metric')}
        <p class="featured-project__oneliner">${project.oneLiner[lang]}</p>
        <div class="chip-row featured-project__tags">
          ${project.tags[lang].map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="featured-project__actions">
          <a class="btn btn--primary" href="${project.url}" target="_blank" rel="noopener">
            ${t('work.visitStore')} ${icon('arrowUpRight')}
          </a>
          <a class="btn btn--secondary" href="${projectUrl(project.id)}">
            ${t('work.viewStory')} ${icon('arrowRight')}
          </a>
        </div>
        ${ProjectCta(project, lang, 'project-cta--featured')}
      </div>
    </article>
  `;
}
