// Prefix a site path with the configured base (GitHub Pages serves under /<repo>/).
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

export function statusClass(status: string): string {
  return 'status-' + status.toLowerCase().replace(/[^a-z]+/g, '-');
}

export const REPO_URL = 'https://github.com/CoCo-Homebrew-Era/CoCo-Homebrew-Era.github.io';

export function makerSlug(name: string): string {
  return name.toLowerCase().replace(/\(.*?\)/g, '').replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
