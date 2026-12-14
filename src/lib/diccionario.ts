import { getCollection, type CollectionEntry } from 'astro:content';
import { nombresCategoria, slugApunte, type Apunte } from './notes';
import { normalizar } from './texto';

export type Termino = CollectionEntry<'diccionario'>;

/** Letras del índice, con la Ñ en su sitio. "#" agrupa los términos que empiezan por número o símbolo. */
export const alfabeto = [...'ABCDEFGHIJKLMN', 'Ñ', ...'OPQRSTUVWXYZ', '#'];

/** "Excepción" → "E", "Ñandú" → "Ñ", ".NET" → "#" */
export function letraDe(termino: string) {
  const primera = termino.trim().charAt(0).toLocaleUpperCase('es');
  if (primera === 'Ñ') return 'Ñ';
  const base = normalizar(primera).toLocaleUpperCase('es');
  return /^[A-Z]$/.test(base) ? base : '#';
}

export const urlTermino = (t: Termino) => `/diccionario/${t.id}`;

/** Lo que se muestra a la derecha de cada término: el lenguaje o, si no hay, la categoría. */
export const etiquetaTermino = (t: Termino) => t.data.lenguaje ?? nombresCategoria[t.data.categoria];

const alfabetico = (a: Termino, b: Termino) => a.data.termino.localeCompare(b.data.termino, 'es', { sensitivity: 'base' });

/** Todos los términos, en orden alfabético. */
export async function terminos() {
  return (await getCollection('diccionario')).sort(alfabetico);
}

/** Los n términos añadidos más recientemente. */
export async function terminosRecientes(n: number) {
  return (await getCollection('diccionario')).sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime() || alfabetico(a, b)).slice(0, n);
}

/** Términos agrupados por letra, solo las letras con algún término. */
export function porLetra(lista: Termino[]) {
  return alfabeto
    .map((letra) => ({ letra, terminos: lista.filter((t) => letraDe(t.data.termino) === letra) }))
    .filter((g) => g.terminos.length > 0);
}

/** Resuelve los slugs de "relacionados". Un slug que no existe rompe el build con un mensaje claro. */
export function resolverRelacionados(termino: Termino, todos: Termino[]) {
  return termino.data.relacionados.map((slug) => {
    const encontrado = todos.find((t) => t.id === slug);
    if (!encontrado) throw new Error(`[diccionario] "${termino.id}" tiene en relacionados "${slug}", pero no existe src/content/diccionario/${slug}.md`);
    return encontrado;
  });
}

/** Resuelve el campo "apunte": slug completo o su último tramo. Si no existe o es ambiguo, rompe el build. */
export function resolverApunte(termino: Termino, apuntes: Apunte[]) {
  const buscado = termino.data.apunte;
  if (!buscado) return undefined;
  const exacto = apuntes.find((a) => slugApunte(a) === buscado);
  if (exacto) return exacto;
  const porFinal = apuntes.filter((a) => slugApunte(a).endsWith(`/${buscado}`));
  if (porFinal.length === 1) return porFinal[0];
  const motivo = porFinal.length > 1 ? `es ambiguo (${porFinal.map(slugApunte).join(', ')}); usa el slug completo` : 'no coincide con ningún apunte publicado';
  throw new Error(`[diccionario] El apunte "${buscado}" de "${termino.id}" ${motivo}.`);
}
