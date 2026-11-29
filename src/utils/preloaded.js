// Runs fn once the preloader has handed the hero over (immediately if it already has).
export function onPreloaded(fn) {
  if (document.documentElement.classList.contains('is-loaded')) {
    fn();
    return;
  }
  window.addEventListener('preloader:done', fn, { once: true });
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
