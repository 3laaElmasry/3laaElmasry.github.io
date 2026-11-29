import { t } from '../i18n/index.js';

export function Timeline() {
  const items = t('about.timeline.items');
  return items
    .map(
      (item, index) => `
        <div class="timeline-card">
          <span class="timeline-card__marker mono" aria-hidden="true">${index + 1}</span>
          <span class="timeline-card__year mono">${item.year}</span>
          <p class="timeline-card__text">${item.text}</p>
        </div>
      `
    )
    .join('');
}

// The line that draws across the journey as you scroll (utils/scrollFx.js sets --p).
export function TimelineRail() {
  const n = t('about.timeline.items').length;
  const dots = Array.from(
    { length: n },
    (_, i) => `<span class="timeline-rail__dot" style="--at:${n > 1 ? i / (n - 1) : 0}"></span>`
  ).join('');
  return `<div class="timeline-rail" aria-hidden="true"><span class="timeline-rail__fill"></span>${dots}</div>`;
}
