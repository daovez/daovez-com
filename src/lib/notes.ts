import { getCollection, type CollectionEntry } from 'astro:content';
export function recommendedOrder(a: CollectionEntry<'apuntes'>, b: CollectionEntry<'apuntes'>) {
  return (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || a.data.title.localeCompare(b.data.title, 'es');
}
export const labels: Record<string, string> = {
  programacion: 'Programación', 'inteligencia-artificial': 'Inteligencia artificial',
  automatizacion: 'Automatización', ciberseguridad: 'Ciberseguridad',
};
export const formatDate = (date: Date) => new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
export async function publicNotes() {
  const notes = await getCollection('apuntes');
  const slugs = new Set<string>();
  for (const note of notes) {
    if (slugs.has(note.data.slug)) throw new Error(`Slug de apunte duplicado: ${note.data.slug}`);
    slugs.add(note.data.slug);
  }
  return notes.filter(note => !note.data.draft).sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.data.slug.localeCompare(b.data.slug, 'es'));
}
