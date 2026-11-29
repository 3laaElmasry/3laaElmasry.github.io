import { Navbar, initNavbar } from './components/Navbar.js';
import { Hero, initHero } from './components/Hero.js';
import { StatsStrip, initStatsStrip } from './components/StatsStrip.js';
import { BrandsMarquee } from './components/BrandsMarquee.js';
import { Work } from './components/Work.js';
import { Services, initServices } from './components/Services.js';
import { Engineering, initEngineering } from './components/Engineering.js';
import { About, initAbout } from './components/About.js';
import { Contact, initContact } from './components/Contact.js';
import { Footer } from './components/Footer.js';
import { WhatsAppFab } from './components/WhatsAppFab.js';
import { MobileCta, initMobileCta } from './components/MobileCta.js';
import { initIntroVideo } from './components/IntroVideo.js';
import { initReveal } from './utils/reveal.js';
import { initCounters } from './utils/counter.js';
import { initSpotlight } from './utils/spotlight.js';
import { initMetricCount } from './utils/metricCount.js';
import { initBuildReveal } from './utils/buildReveal.js';
import { initScrollFx } from './utils/scrollFx.js';
import { initPhonePlay } from './utils/phonePlay.js';

export function renderApp(lang) {
  const app = document.getElementById('app');
  app.innerHTML = `
    ${Navbar(lang)}
    <main id="main">
      ${Hero(lang)}
      ${StatsStrip(lang)}
      ${BrandsMarquee(lang)}
      ${Work(lang)}
      ${Services(lang)}
      ${Engineering(lang)}
      ${About(lang)}
      ${Contact(lang)}
    </main>
    ${Footer(lang)}
    ${WhatsAppFab(lang)}
    ${MobileCta(lang)}
  `;

  initNavbar(lang);
  initHero(lang);
  initStatsStrip();
  initServices();
  initEngineering();
  initAbout();
  initContact();
  initIntroVideo();
  initReveal();
  initCounters();
  initSpotlight();
  initMetricCount();
  initBuildReveal();
  initScrollFx();
  initPhonePlay();
  initMobileCta();
}
