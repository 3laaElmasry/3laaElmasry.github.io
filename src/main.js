import './styles/main.css';
import { getLang, onLangChange, applyDocumentLang } from './i18n/index.js';
import { renderApp } from './app.js';
import { runPreloader } from './components/Preloader.js';
import { initCursorLight } from './utils/cursorLight.js';
import { swapLanguage } from './utils/langSwap.js';
import { onPreloaded } from './utils/preloaded.js';
import { refreshContent } from './content/store.js';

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

// Pull the live content from Supabase. Only when it differs from what is on screen does the
// page re-render, and only after the preloader has handed the hero over, so its fly-in is not cut.
refreshContent().then((changed) => {
  if (changed) onPreloaded(() => swapLanguage(() => renderApp(getLang())));
});
