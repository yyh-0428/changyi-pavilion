// Shared deployment paths. Do not infer a repository name from the folder on disk.
export const DEFAULT_BASE = '/changyi-pavilion/';
export function normalizeBase(value = DEFAULT_BASE) {
  if (value === '' || value === '/') return '/';
  if (value === './' || value === '.') return './';
  if (typeof value !== 'string' || !/^\/(?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]*$/.test(value)) throw new Error(`Invalid Pages base path: ${value}`);
  if (value.split('/').some(s => s === '.' || s === '..')) throw new Error('Dot segments are not allowed in Pages paths');
  return value.endsWith('/') ? value : `${value}/`;
}
export function baseFromEntry(entry) {
  const match = /^(.*\/)assets\/[^/?#]+\.js$/.exec(entry);
  if (match) return normalizeBase(match[1]);
  if (/^assets\/[^/?#]+\.js$/.test(entry)) return './';
  throw new Error(`Cannot determine site base from module entry: ${entry}`);
}
