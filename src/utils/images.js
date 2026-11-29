const modules = import.meta.glob('../assets/images/projects/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const imageMap = {};
for (const path in modules) {
  const filename = path.split('/').pop();
  imageMap[filename] = modules[path];
}

export function getProjectImage(filename) {
  return imageMap[filename] || '';
}

// Desktop captures have a 720px-wide twin (scripts/make-card-images.mjs) for cards.
export function getProjectSrcset(filename) {
  const full = imageMap[filename];
  const small = imageMap[filename.replace(/\.webp$/, '-720.webp')];
  if (!full) return '';
  return small ? `${small} 720w, ${full} 1440w` : '';
}

const themeModules = import.meta.glob('../assets/images/themes/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const themeImageMap = {};
for (const path in themeModules) {
  const filename = path.split('/').pop();
  themeImageMap[filename] = themeModules[path];
}

export function getThemeImage(filename) {
  return themeImageMap[filename] || '';
}
