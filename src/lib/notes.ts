import { getCollection, type CollectionEntry } from 'astro:content';
import { categorias } from '../content.config';

export type Apunte = CollectionEntry<'apuntes'>;
export type Categoria = (typeof categorias)[number];
export { categorias };

export const nombresCategoria: Record<Categoria, string> = {
  programacion: 'Programación',
  ia: 'Inteligencia artificial',
  automatizacion: 'Automatización',
  ciberseguridad: 'Ciberseguridad',
};

/** "java-desde-cero" → "Java desde cero" */
export const nombreSerie = (serie: string) => serie.charAt(0).toUpperCase() + serie.slice(1).replace(/-/g, ' ');

/** "programacion/java-desde-cero/01-que-es-java" → "programacion/java-desde-cero/que-es-java" */
export const slugApunte = (apunte: Apunte) => apunte.id.replace(/(^|\/)\d+-(?=[^/]*$)/, '$1');

/** Número del apunte: el campo orden o, si falta, el prefijo NN del archivo. */
export const ordenApunte = (apunte: Apunte) => apunte.data.orden ?? Number(apunte.id.match(/(?:^|\/)(\d+)-[^/]*$/)?.[1] ?? 0);

export const numero = (n: number) => (n > 0 ? String(n).padStart(2, '0') : '—');

const porSerieYOrden = (a: Apunte, b: Apunte) =>
  categorias.indexOf(a.data.categoria) - categorias.indexOf(b.data.categoria) ||
  (a.data.serie ?? '').localeCompare(b.data.serie ?? '', 'es') ||
  ordenApunte(a) - ordenApunte(b) ||
  a.data.titulo.localeCompare(b.data.titulo, 'es');

/** Apuntes publicados, ordenados por categoría, serie y orden. */
export async function apuntesPublicados() {
  const apuntes = await getCollection('apuntes', ({ data }) => !data.borrador);
  return apuntes.sort(porSerieYOrden);
}

/** Árbol categoría → series, con contadores. */
export function arbol(apuntes: Apunte[]) {
  return categorias.map((categoria) => {
    const deCategoria = apuntes.filter((a) => a.data.categoria === categoria);
    const series = [...new Set(deCategoria.map((a) => a.data.serie).filter((s): s is string => Boolean(s)))].map((serie) => ({
      serie,
      nombre: nombreSerie(serie),
      total: deCategoria.filter((a) => a.data.serie === serie).length,
    }));
    return { categoria, nombre: nombresCategoria[categoria], total: deCategoria.length, series };
  });
}

export const urlLista = (cat?: string, serie?: string) => {
  const params = new URLSearchParams();
  if (cat) params.set('cat', cat);
  if (serie) params.set('serie', serie);
  const query = params.toString();
  return query ? `/apuntes?${query}` : '/apuntes';
};

/** Árbol completo para el explorador: categorías → series → apuntes (más los apuntes sin serie). */
export function arbolCarpetas(apuntes: Apunte[]) {
  return arbol(apuntes).map((c) => {
    const deCategoria = apuntes.filter((a) => a.data.categoria === c.categoria);
    return {
      ...c,
      series: c.series.map((s) => ({ ...s, apuntes: deCategoria.filter((a) => a.data.serie === s.serie) })),
      sueltos: deCategoria.filter((a) => !a.data.serie),
    };
  });
}
