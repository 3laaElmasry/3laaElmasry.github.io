import { reducedMotion } from './preloaded.js';

// Counts the numbers inside a result ("×5", "1000+", "39% → 83%") up from zero when the
// card scrolls in. A second number counts on from the first, after the arrow draws.
const DURATION = 1100;

function prepare(el) {
  if (el.dataset.metricReady) return null;
  el.dataset.metricReady = '1';
  const text = el.textContent;
  const parts = text.split(/(\d+|→)/);
  // screen readers get the plain text once; the animated pieces are hidden from them
  el.innerHTML = `<span class="visually-hidden">${text}</span>` + parts
    .map((part) => {
      if (/^\d+$/.test(part)) return `<span class="mc-num" aria-hidden="true" data-to="${part}">${part}</span>`;
      if (part === '→') return `<span class="mc-arrow" aria-hidden="true">→</span>`;
      return part ? `<span aria-hidden="true">${part}</span>` : '';
    })
    .join('');
  return el;
}

function tween(span, from, to, delay) {
  return new Promise((resolve) => {
    const start = performance.now() + delay;
    function tick(now) {
      const p = Math.min(Math.max((now - start) / DURATION, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      span.textContent = Math.round(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(tick);
      else resolve();
    }
    span.textContent = from;
    requestAnimationFrame(tick);
  });
}

async function play(el) {
  const nums = [...el.querySelectorAll('.mc-num')];
  const arrow = el.querySelector('.mc-arrow');
  let prev = 0;
  for (let i = 0; i < nums.length; i += 1) {
    const to = Number(nums[i].dataset.to);
    const from = i === 0 ? (to <= 10 ? 1 : 0) : prev;
    if (i > 0 && arrow) arrow.classList.add('is-drawn');
    await tween(nums[i], from, to, i > 0 ? 250 : 0);
    prev = to;
  }
  arrow?.classList.add('is-drawn');
}

let observer;

export function initMetricCount(root = document) {
  const els = [...root.querySelectorAll('[data-metric]')].map(prepare).filter(Boolean);
  if (!els.length) return;
  if (reducedMotion()) {
    els.forEach((el) => el.querySelector('.mc-arrow')?.classList.add('is-drawn'));
    return;
  }
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        play(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  els.forEach((el) => {
    el.querySelectorAll('.mc-num').forEach((n) => (n.textContent = '0'));
    observer.observe(el);
  });
}
