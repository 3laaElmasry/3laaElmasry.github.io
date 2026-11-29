import './styles/main.css';
import { getLang, onLangChange, applyDocumentLang, t } from './i18n/index.js';
import { projects } from './data/projects.js';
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

// Entry for the project pages (work/<id>/index.html). No preloader here.
const id = document.body.dataset.project;
const project = projects.find((p) => p.id === id) || projects[0];

document.documentElement.classList.add('is-loaded');

function render(lang) {
  document.title = `${project.name} — ${t('caseStudy.titleSuffix')}`;
  document.getElementById('app').innerHTML = `
    ${Navbar(lang, { onHome: false, projectName: project.name })}
    <main id="main">${CaseStudy(project, lang)}</main>
    ${Footer(lang)}
    ${WhatsAppFab(lang)}
    ${MobileCta(lang, project.name)}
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
