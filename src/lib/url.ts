/** Root-relative path, prefixed when the site is deployed under a base (GitHub Pages). */
export function url(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '/') return base || '/';
  return `${base}${path}`;
}
