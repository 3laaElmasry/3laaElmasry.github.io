import { getSite } from '../content/store.js';

// Every link carries the prefilled message; a project CTA adds which project the visitor came from.
export function getWhatsAppUrl(lang, projectName) {
  const site = getSite();
  let message = site.whatsappMessage[lang] || site.whatsappMessage.en;
  if (projectName) message += (site.whatsappProjectSuffix[lang] || site.whatsappProjectSuffix.en).replace('{name}', projectName);
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
