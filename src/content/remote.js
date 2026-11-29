import { SUPABASE_URL, SUPABASE_KEY } from '../config/supabase.js';

async function fetchTable(query) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!response.ok) throw new Error(`Supabase ${response.status} on ${query}`);
  return response.json();
}

const EMPTY_PAIR = { en: '', ar: '' };

// Database rows use snake_case; the components expect the same shape as src/data/*.js.
// Missing optional fields stay undefined so a project without a number or a
// challenge (Al Mosaad, Bahary) renders exactly like the bundled one.
export function rowToProject(row) {
  return {
    id: row.id,
    featured: row.featured,
    url: row.url,
    domain: row.domain,
    name: row.name,
    screenshots: row.screenshots || {},
    category: row.category || EMPTY_PAIR,
    metric: row.metric || undefined,
    highlight: row.highlight || undefined,
    tags: row.tags || { en: [], ar: [] },
    oneLiner: row.one_liner || EMPTY_PAIR,
    challenge: row.challenge || undefined,
    whatIBuilt: row.what_i_built || EMPTY_PAIR,
    result: row.result || undefined,
  };
}

export async function fetchRemoteContent() {
  const [projects, skillGroups, socials, settings] = await Promise.all([
    fetchTable('projects?select=*&published=eq.true&order=sort_order'),
    fetchTable('skill_groups?select=*&order=sort_order'),
    fetchTable('socials?select=*&visible=eq.true&order=sort_order'),
    fetchTable('site_settings?select=*&key=eq.contact'),
  ]);

  // An empty table means the database has not been set up yet, not that the
  // owner deleted everything, so the bundled content stays in place.
  if (!projects.length || !settings.length) return null;

  return {
    projects: projects.map(rowToProject),
    skillGroups: skillGroups.map(({ id, label, items }) => ({ id, label, items })),
    socials: socials.map(({ id, label, url, icon, visible }) => ({ id, label, url, icon, visible })),
    contact: settings[0].value,
  };
}
