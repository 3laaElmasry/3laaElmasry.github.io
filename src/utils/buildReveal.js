import { reducedMotion } from './preloaded.js';

// "The store builds itself": when a project screenshot scrolls in, a wireframe of the
// page draws first, then the real screenshot is wiped in from the top (CSS in build-reveal.css).
let observer;

async function build(frame) {
  const img = frame.querySelector('.browser-frame__img, .phone__img');
  if (img?.dataset.src) {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  }
  if (img && !img.complete) {
    try {
      await img.decode();
    } catch {
      /* reveal anyway */
    }
  }
  frame.classList.add('is-built');
}

export function initBuildReveal(root = document) {
  const frames = root.querySelectorAll('.browser-frame--build:not(.is-built), .phone--build:not(.is-built)');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    frames.forEach((f) => f.classList.add('is-built'));
    return;
  }
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        build(entry.target);
      });
    },
    { threshold: 0.3 }
  );
  frames.forEach((f) => observer.observe(f));
}
