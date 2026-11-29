import { reducedMotion } from './preloaded.js';

// A12: switching EN/AR cross-fades the page instead of snapping (View Transitions where
// supported; elsewhere it simply re-renders). Keeps the scroll position either way.
export function swapLanguage(render) {
  const y = window.scrollY;
  const apply = () => {
    render();
    window.scrollTo(0, y);
  };
  if (!document.startViewTransition || reducedMotion()) {
    apply();
    return;
  }
  document.documentElement.classList.add('is-lang-swap');
  const transition = document.startViewTransition(apply);
  transition.finished.finally(() => document.documentElement.classList.remove('is-lang-swap'));
}
