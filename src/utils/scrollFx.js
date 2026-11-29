import { reducedMotion } from './preloaded.js';

// Two scroll-linked effects sharing one passive listener:
//  - the journey rail in About draws as you scroll, lighting each step it reaches (A4)
//  - the closing contact line lights up word by word (A5)
let cleanup;

const clamp = (v) => Math.min(Math.max(v, 0), 1);

// 0 when the element's top is at `from` (share of the viewport), 1 when it reaches `to`
function progress(el, from, to) {
  const top = el.getBoundingClientRect().top;
  const vh = window.innerHeight;
  return clamp((vh * from - top) / (vh * (from - to)));
}

function splitWords(el) {
  if (el.dataset.lightReady) return [...el.querySelectorAll('.lw')];
  el.dataset.lightReady = '1';
  const text = el.textContent.trim();
  el.innerHTML =
    `<span class="visually-hidden">${text}</span>` +
    text
      .split(/\s+/)
      .map((w) => `<span class="lw" aria-hidden="true">${w}</span>`)
      .join(' ');
  return [...el.querySelectorAll('.lw')];
}

function timelineFx(wrap) {
  const rail = wrap.querySelector('.timeline-rail');
  const track = wrap.querySelector('.timeline');
  const cards = [...wrap.querySelectorAll('.timeline-card')];
  if (!rail || !track || !cards.length) return null;
  let lastUser = 0;
  let lit = -1;
  const touched = () => (lastUser = performance.now());
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((e) => track.addEventListener(e, touched, { passive: true }));

  return () => {
    const p = progress(wrap, 0.85, 0.3);
    rail.style.setProperty('--p', p.toFixed(3));
    const now = Math.floor(p * (cards.length - 1) + 0.001);
    if (now === lit) return;
    lit = now;
    cards.forEach((card, i) => card.classList.toggle('is-lit', i <= now));
    rail.querySelectorAll('.timeline-rail__dot').forEach((dot, i) => dot.classList.toggle('is-lit', i <= now));
    // keep the step that just lit in view, unless the visitor is swiping the row themselves
    if (performance.now() - lastUser > 2500) {
      const card = cards[now];
      const tr = track.getBoundingClientRect();
      const cr = card.getBoundingClientRect();
      if (cr.left < tr.left || cr.right > tr.right) {
        track.scrollBy({ left: cr.left - tr.left - (tr.width - cr.width) / 2, behavior: 'smooth' });
      }
    }
  };
}

function lightFx(el) {
  const words = splitWords(el);
  let shown = -1;
  return () => {
    const n = Math.round(progress(el, 0.92, 0.45) * words.length);
    if (n === shown) return;
    shown = n;
    words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
  };
}

export function initScrollFx(root = document) {
  cleanup?.();
  const fx = [];
  const reduce = reducedMotion();
  root.querySelectorAll('[data-light-words]').forEach((el) => {
    if (reduce) el.classList.add('is-static');
    else fx.push(lightFx(el));
  });
  root.querySelectorAll('[data-timeline-fx]').forEach((wrap) => {
    if (reduce) {
      wrap.querySelector('.timeline-rail')?.style.setProperty('--p', 1);
      wrap.querySelectorAll('.timeline-card, .timeline-rail__dot').forEach((c) => c.classList.add('is-lit'));
    } else {
      const f = timelineFx(wrap);
      if (f) fx.push(f);
    }
  });
  if (!fx.length) return;

  let ticking = false;
  const run = () => {
    ticking = false;
    fx.forEach((f) => f());
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  run();
  cleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
