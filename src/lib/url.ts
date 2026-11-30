export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (!base) return path;
  if (path === '/') return `${base}/`;
  if (path.startsWith(`${base}/`) || path === base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
