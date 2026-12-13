import { statSync } from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';
import { estadosLab } from '../content.config';

export type Experimento = CollectionEntry<'lab'>;
export type EstadoLab = (typeof estadosLab)[number];
export { estadosLab };

export const nombresEstado: Record<EstadoLab, string> = { idea: 'Idea', 'en-curso': 'En curso', parado: 'Parado', hecho: 'Hecho' };

/** Fecha de actualización: el campo `actualizado` o, si falta, la fecha de modificación del archivo. */
export function actualizado(e: Experimento): Date {
  if (e.data.actualizado) return e.data.actualizado;
  try { return e.filePath ? statSync(e.filePath).mtime : new Date(0); } catch { return new Date(0); }
}

export const urlExperimento = (e: Experimento) => `/lab/${e.id}`;

/** Experimentos del lab, del actualizado más recientemente al más antiguo. */
export async function experimentos() {
  return (await getCollection('lab')).sort((a, b) => actualizado(b).getTime() - actualizado(a).getTime());
}

export const formatoFecha = (fecha: Date) =>
  new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(fecha).replace('.', '');
