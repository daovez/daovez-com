import type { APIRoute } from 'astro';
import { apuntesPublicados, slugApunte, nombresCategoria, nombreSerie } from '../lib/notes';
import { experimentos, urlExperimento, nombresEstado } from '../lib/lab';
import { todosLosRecursos, nombresTipo } from '../lib/recursos';

/** Índice estático para el buscador de inicio: título, tipo, ruta y tags. */
export const GET: APIRoute = async () => {
  const apuntes = (await apuntesPublicados()).map((a) => ({
    titulo: a.data.titulo,
    tipo: 'Apuntes',
    ruta: `/apuntes/${slugApunte(a)}`,
    tags: [nombresCategoria[a.data.categoria], ...(a.data.serie ? [nombreSerie(a.data.serie)] : []), ...a.data.tags],
  }));
  const deRecursos = (await todosLosRecursos()).map((r) => ({ titulo: r.data.titulo, tipo: 'Recursos', ruta: r.data.url, tags: [nombresCategoria[r.data.categoria], nombresTipo[r.data.tipo], r.data.descripcion] }));
  const deLab = (await experimentos()).map((e) => ({ titulo: e.data.titulo, tipo: 'Lab', ruta: urlExperimento(e), tags: [nombresEstado[e.data.estado], ...e.data.stack] }));
  return new Response(JSON.stringify([...apuntes, ...deRecursos, ...deLab]), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
