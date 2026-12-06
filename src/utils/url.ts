/**
 * Resolves root-relative paths against Vite's configured BASE_URL
 * so links and images work identically on localhost (/) and GitHub Pages (/oryxsaf-site/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const clean = path.replace(/^\/+/, '');
  return `${normalizedBase}${clean}`;
}
