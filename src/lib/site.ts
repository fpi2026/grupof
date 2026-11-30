import { getEntry } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const URL_KEYS = new Set(['href', 'src', 'image', 'poster', 'video', 'images']);

/** Prefix root-relative paths (`/foo`) with Astro's configured `base` (`/grupof`). */
export function withBase(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  return path === '/' ? `${base || ''}/` : `${base}${path}`;
}

function prefixUrls(value: unknown, key?: string): unknown {
  if (typeof value === 'string') {
    return key && URL_KEYS.has(key) ? withBase(value) : value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => prefixUrls(item, key));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = prefixUrls(v, k);
    }
    return out;
  }
  return value;
}

/** Read one block of copy from src/content/site.json by its id. */
export async function site<T = any>(id: string): Promise<T> {
  const entry = await getEntry('site', id);
  if (!entry) throw new Error(`site.json has no entry with id "${id}"`);
  return prefixUrls(entry.data) as T;
}

/** "29 nov 2026", formato de fecha para el sitio en español. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('es-SV', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
