const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
export function matchesNote(note: { search?: string; category?: string; technology?: string }, query: string, category: string, technology: string) {
  return normalize(note.search ?? '').includes(normalize(query.trim())) && (!category || note.category === category) && (!technology || note.technology === technology);
}
