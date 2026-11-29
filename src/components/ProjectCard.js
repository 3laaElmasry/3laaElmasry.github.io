import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';
import { projectUrl } from '../utils/routes.js';
import { PhoneFrame } from './PhoneFrame.js';
import { ProjectMetric } from './ProjectMetric.js';
import { ProjectCta } from './ProjectCta.js';

// One project per row: the store on a phone (how its customers actually shop it) beside the story.
export function ProjectCard(project, lang) {
  return `
    <article class="project-card reveal" data-project-id="${project.id}">
      <a class="project-card__media" href="${projectUrl(project.id)}" tabindex="-1" aria-hidden="true">
        ${PhoneFrame({
          imageFile: project.screenshots.mobileFull || project.screenshots.mobile,
          alt: '',
          build: true,
          vtName: `shot-${project.id}`,
        })}
      </a>
      <div class="project-card__body">
        <p class="project-card__category mono">${project.category[lang]}</p>
        <h3 class="project-card__title">${project.name}</h3>
        ${ProjectMetric(project, lang, 'project-card__metric')}
        <p class="project-card__oneliner">${project.oneLiner[lang]}</p>
        <div class="chip-row project-card__tags">
          ${project.tags[lang].map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="project-card__actions">
          <a class="project-card__link" href="${project.url}" target="_blank" rel="noopener">
            ${t('work.visitStore')} ${icon('arrowUpRight')}
          </a>
          <a class="project-card__link project-card__link--story" href="${projectUrl(project.id)}">
            ${t('work.viewStory')} ${icon('arrowRight')}
          </a>
        </div>
        ${ProjectCta(project, lang)}
      </div>
    </article>
  `;
}
