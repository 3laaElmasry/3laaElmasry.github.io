import { t } from '../i18n/index.js';
import { stats } from '../data/stats.js';

// One slim band of four numbers under the hero. All four fit on one row at every width,
// so it is a plain row, not a carousel (owner, 2026-11-29: it took too much of the screen).
export function StatsStrip() {
  return `
    <section class="stats" aria-label="${t('stats.sectionLabel')}">
      <div class="container">
        <div class="stats__grid">
          ${stats
            .map(
              (stat) => `
            <div class="stats__item">
              <div class="stats__value" data-counter="${stat.value}" data-suffix="${stat.suffix}">0</div>
              <p class="stats__label">${t(stat.labelKey)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function initStatsStrip() {}
