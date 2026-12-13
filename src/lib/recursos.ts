import { getCollection, type CollectionEntry } from 'astro:content';
import { tiposRecurso } from '../content.config';
import { categorias, nombresCategoria, urlLista } from './notes';

export type Recurso = CollectionEntry<'recursos'>;
export type TipoRecurso = (typeof tiposRecurso)[number];
export { tiposRecurso };

export const nombresTipo: Record<TipoRecurso, string> = {
  docs: 'Docs', herramienta: 'Herramienta', curso: 'Curso', video: 'Vídeo', repo: 'Repo',
};

export const dominio = (url: string) => new URL(url).hostname.replace(/^www\./, '');
export const favicon = (url: string) => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(url).hostname)}&sz=64`;

/** "programacion/java-desde-cero" → "/apuntes?cat=programacion&serie=java-desde-cero" */
export const urlApuntes = (ruta: string) => {
  const [cat, serie] = ruta.split('/');
  return urlLista(cat, serie);
};

/** Recursos ordenados alfabéticamente. */
export async function todosLosRecursos() {
  return (await getCollection('recursos')).sort((a, b) => a.data.titulo.localeCompare(b.data.titulo, 'es'));
}

/** Recursos agrupados por categoría, en el orden de las categorías de apuntes. */
export const porCategoria = (recursos: Recurso[]) =>
  categorias
    .map((categoria) => ({ categoria, nombre: nombresCategoria[categoria], recursos: recursos.filter((r) => r.data.categoria === categoria) }))
    .filter((grupo) => grupo.recursos.length > 0);
