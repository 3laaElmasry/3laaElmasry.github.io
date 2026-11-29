// Result number shown on a card / page. data-metric lets utils/metricCount.js count it up.
export function ProjectMetric(project, lang, cls) {
  if (!project.metric) {
    return `<div class="${cls} ${cls}--highlight">${project.highlight[lang]}</div>`;
  }
  return `<div class="${cls}"><span class="${cls}-value" data-metric>${project.metric.value}</span> ${project.metric.label[lang]}</div>`;
}
