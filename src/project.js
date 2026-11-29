import './styles/main.css';
import { getLang, onLangChange, applyDocumentLang, t } from './i18n/index.js';
import { getProjects, refreshContent } from './content/store.js';
import { Navbar, initNavbar } from './components/Navbar.js';
import { CaseStudy } from './components/CaseStudy.js';
import { Footer } from './components/Footer.js';
import { WhatsAppFab } from './components/WhatsAppFab.js';
import { MobileCta, initMobileCta } from './components/MobileCta.js';
import { initReveal } from './utils/reveal.js';
import { initMetricCount } from './utils/metricCount.js';
import { initPhonePlay } from './utils/phonePlay.js';
import { initCursorLight } from './utils/cursorLight.js';
import { swapLanguage } from './utils/langSwap.js';
import { homeUrl } from './utils/routes.js';

// Entry for the project pages. /work/<id>/ carries the id on <body>; the generic
// /work/?id=<id> page (projects added from the dashboard) carries it in the query string.
const id = document.body.dataset.project || new URLSearchParams(location.search).get('id');
const findProject = () => getProjects().find((p) => p.id === id);
let settled = Boolean(findProject()); // false until the live content has answered for an unknown id

document.documentElement.classList.add('is-loaded');

function notFound(lang) {
  const message = settled ? t('caseStudy.notFound') : '…';
  return `<section class="container case__missing"><p>${message}</p>
    <a class="btn btn--secondary" href="${homeUrl('#work')}">${t('caseStudy.back')}</a></section>`;
}

function render(lang) {
  const project = findProject();
  document.title = project ? `${project.name} — ${t('caseStudy.titleSuffix')}` : document.title;
  document.getElementById('app').innerHTML = `
    ${Navbar(lang, { onHome: false, projectName: project?.name })}
    <main id="main">${project ? CaseStudy(project, lang) : notFound(lang)}</main>
    ${Footer(lang)}
    ${WhatsAppFab(lang)}
    ${MobileCta(lang, project?.name)}
  `;
  initNavbar(lang);
  initReveal();
  initMetricCount();
  initPhonePlay();
  initMobileCta('#top', '#case-cta');
}

applyDocumentLang(getLang());
render(getLang());
initCursorLight();

onLangChange((lang) =>
  swapLanguage(() => {
    applyDocumentLang(lang);
    render(lang);
  })
);

refreshContent().then((changed) => {
  const first = !settled;
  settled = true;
  if (changed || first) swapLanguage(() => render(getLang()));
});
