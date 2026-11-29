import { reducedMotion } from './preloaded.js';

// Phone screenshots are tall files, so they are only requested when the phone comes within
// ~400px of the screen (data-src → src), and they only auto-scroll while on screen.
let loader;
let player;

export function initPhonePlay(root = document) {
  loader?.disconnect();
  loader = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const img = e.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        loader.unobserve(img);
      }),
    { rootMargin: '400px 0px' }
  );
  root.querySelectorAll('.phone__img[data-src]').forEach((img) => loader.observe(img));

  const phones = root.querySelectorAll('.phone--scroll');
  if (!phones.length || reducedMotion()) return;
  player?.disconnect();
  player = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-playing', e.isIntersecting)),
    { threshold: 0.35 }
  );
  phones.forEach((p) => player.observe(p));
}
