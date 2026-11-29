import { t } from '../i18n/index.js';
import { icon } from '../utils/icons.js';
import { homeUrl, projectUrl } from '../utils/routes.js';
import { getProjectImage } from '../utils/images.js';
import { projects } from '../data/projects.js';
import { BrowserFrame } from './BrowserFrame.js';
import { PhoneFrame } from './PhoneFrame.js';
import { ProjectMetric } from './ProjectMetric.js';
import { ProjectCta } from './ProjectCta.js';

// S1 — a full page per project: the result first, then challenge → what I built → result.
function storySteps(project, lang) {
  const steps = [
    project.challenge && { title: t('modal.challenge'), text: project.challenge[lang] },
    { title: t('modal.whatIBuilt'), text: project.whatIBuilt[lang] },
    project.result && { title: t('modal.result'), text: project.result[lang] },
  ].filter(Boolean);
  return steps
    .map(
      (step, i) => `
      <li class="case__step reveal">
        <span class="case__step-num mono" aria-hidden="true">0${i + 1}</span>
        <h2 class="case__step-title">${step.title}</h2>
        <p class="case__step-text">${step.text}</p>
      </li>`
    )
    .join('');
}

// More pages of the store, on phones (they scroll themselves too).
function moreShots(project) {
  const extra = project.screenshots.mobileGallery || [];
  if (!extra.length) return '';
  return `
    <section class="container case__more" aria-labelledby="case-more-title">
      <h2 class="case__more-title" id="case-more-title">${t('caseStudy.moreShots')}</h2>
      <div class="case__more-phones">
        ${extra.map((file) => PhoneFrame({ imageFile: file, alt: project.name })).join('')}
      </div>
    </section>`;
}

function nextProject(project, lang) {
  const i = projects.findIndex((p) => p.id === project.id);
  const next = projects[(i + 1) % projects.length];
  const shot = getProjectImage(next.screenshots.desktop.replace(/\.webp$/, '-720.webp')) || getProjectImage(next.screenshots.desktop);
  return `
    <nav class="container case__next" aria-label="${t('caseStudy.next')}">
      <a class="case__next-link" href="${projectUrl(next.id)}">
        <span class="case__next-label mono">${t('caseStudy.next')}</span>
        <span class="case__next-name">${next.name} ${icon('arrowRight')}</span>
        <span class="case__next-meta">${next.metric ? `${next.metric.value} ${next.metric.label[lang]}` : next.highlight[lang]}</span>
        ${shot ? `<img class="case__next-shot" src="${shot}" alt="" loading="lazy" decoding="async" width="720" height="450" />` : ''}
      </a>
    </nav>`;
}

export function CaseStudy(project, lang) {
  return `
    <article class="case" data-project-id="${project.id}">
      <div class="container case__intro" id="top">
        <div class="case__phone">
          ${PhoneFrame({
            imageFile: project.screenshots.mobileFull || project.screenshots.mobile,
            alt: `${project.name} — ${t('work.mobileLabel')}`,
            vtName: `shot-${project.id}`,
            eager: true,
          })}
        </div>
        <header class="case__head">
        <a class="case__back" href="${homeUrl('#work')}">${icon('arrowRight')} ${t('caseStudy.back')}</a>
        <p class="case__category mono">${project.category[lang]}</p>
        <h1 class="case__title">${project.name}</h1>
        ${ProjectMetric(project, lang, 'case__metric')}
        <p class="case__lead">${project.oneLiner[lang]}</p>
        <div class="chip-row">${project.tags[lang].map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
        <div class="case__actions">
          <a class="btn btn--primary" href="${project.url}" target="_blank" rel="noopener">
            ${t('work.visitStore')} ${icon('arrowUpRight')}
          </a>
        </div>
      </header>
      </div>



      <section class="container case__story">
        <ol class="case__steps">${storySteps(project, lang)}</ol>
      </section>

      <div class="container case__desktop-wrap reveal">
        <figure class="case__desktop">
          ${BrowserFrame({
            domain: project.domain,
            imageFile: project.screenshots.desktop,
            alt: `${project.name} — ${t('work.desktopLabel')}`,
            sizes: '(min-width: 1200px) 640px, 92vw',
          })}
          <figcaption class="case__desktop-label mono">${t('work.desktopLabel')}</figcaption>
        </figure>
      </div>

      ${moreShots(project)}

      <section class="container case__cta reveal" id="case-cta">
        ${ProjectCta(project, lang, 'project-cta--large')}
      </section>

      ${nextProject(project, lang)}
    </article>
  `;
}
