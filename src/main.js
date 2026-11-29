import './styles/main.css';
import { getLang, onLangChange, applyDocumentLang } from './i18n/index.js';
import { renderApp } from './app.js';
import { runPreloader } from './components/Preloader.js';
import { initCursorLight } from './utils/cursorLight.js';
import { swapLanguage } from './utils/langSwap.js';

applyDocumentLang(getLang());
renderApp(getLang());
runPreloader(getLang());
initCursorLight();

onLangChange((lang) =>
  swapLanguage(() => {
    applyDocumentLang(lang);
    renderApp(lang);
  })
);
