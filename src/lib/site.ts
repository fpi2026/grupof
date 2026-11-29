import { getEntry } from 'astro:content';

/** Read one block of copy from src/content/site.json by its id. */
export async function site<T = any>(id: string): Promise<T> {
  const entry = await getEntry('site', id);
  if (!entry) throw new Error(`site.json has no entry with id "${id}"`);
  return entry.data as T;
}

/** "29 nov 2026", formato de fecha para el sitio en español. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('es-SV', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
