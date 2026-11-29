import { reducedMotion } from './preloaded.js';

// A soft magenta light behind the content that follows the pointer, like the light on the
// wall behind Alaa in his videos. Touch screens get a slow drift instead (CSS).
export function initCursorLight() {
  if (reducedMotion() || document.querySelector('.cursor-light')) return;
  const light = document.createElement('div');
  light.className = 'cursor-light';
  light.setAttribute('aria-hidden', 'true');
  document.body.prepend(light);

  if (!window.matchMedia('(pointer: fine)').matches) {
    light.classList.add('cursor-light--drift');
    return;
  }

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 3;
  let cx = x;
  let cy = y;
  let raf = 0;

  const step = () => {
    cx += (x - cx) * 0.12;
    cy += (y - cy) * 0.12;
    light.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(step) : 0;
  };
  window.addEventListener(
    'pointermove',
    (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(step);
    },
    { passive: true }
  );
  step();
}
