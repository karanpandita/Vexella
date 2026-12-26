// Real addresses on the site, such as /products/nervex-capsules.
// The private preview is one file, so there the same pages sit behind # links.
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';

export const href = (path) => {
  if (!PREVIEW) return path;
  const [page, id] = path.split('#');
  return id ? `#${id}` : `#page${page.replaceAll('/', '-')}`;
};

export const fromHash = (hash) => (hash.startsWith('#page-') ? hash.slice(5) : '-');
