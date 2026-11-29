const modules = import.meta.glob('../assets/images/projects/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const imageMap = {};
for (const path in modules) {
  const filename = path.split('/').pop();
  imageMap[filename] = modules[path];
}

// A bundled file name resolves through the glob above; an uploaded image is already a full URL.
const isRemote = (value) => /^https?:\/\//.test(value || '');

export function getProjectImage(filename) {
  if (isRemote(filename)) return filename;
  return imageMap[filename] || '';
}

// The small (720px) twin of a desktop capture when one is bundled, else the full image.
export function getCardImage(filename) {
  if (!filename) return '';
  if (isRemote(filename)) return filename;
  return imageMap[filename.replace(/\.webp$/, '-720.webp')] || imageMap[filename] || '';
}

// Desktop captures have a 720px-wide twin (scripts/make-card-images.mjs) for cards.
export function getProjectSrcset(filename) {
  if (!filename || isRemote(filename)) return '';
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
