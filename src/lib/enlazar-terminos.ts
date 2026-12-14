/**
 * Enlaza en un HTML ya renderizado la primera aparición de cada término del diccionario.
 * Se ejecuta en el build: el HTML final ya lleva los enlaces y no hace falta JavaScript.
 * No toca el texto dentro de enlaces, código, títulos ni otros elementos de SKIP.
 */
export interface TerminoEnlazable {
  id: string;
  url: string;
  definicion: string;
  /** Formas que se buscan en el texto: el término y sus alias. */
  formas: string[];
}

const SKIP = new Set(['a', 'code', 'pre', 'kbd', 'samp', 'script', 'style', 'textarea', 'button', 'svg', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const escaparHtml = (texto: string) => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escaparRegex = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function enlazarTerminos(html: string, terminos: TerminoEnlazable[]): string {
  const pendientes = terminos
    .filter((t) => t.formas.length > 0)
    .map((t) => {
      // Las formas largas primero, para que "try-catch" gane a "try".
      const formas = [...new Set(t.formas.map((f) => escaparHtml(f.trim())).filter(Boolean))].sort((a, b) => b.length - a.length);
      return { ...t, regex: new RegExp(`(?<![\\p{L}\\p{N}_-])(?:${formas.map(escaparRegex).join('|')})(?![\\p{L}\\p{N}_-])`, 'giu') };
    });
  if (pendientes.length === 0) return html;

  let dentroDeSkip = 0;
  const trozos = html.split(/(<!--[\s\S]*?-->|<[^>]*>)/);

  return trozos
    .map((trozo, i) => {
      // Los índices impares son etiquetas o comentarios.
      if (i % 2 === 1) {
        const etiqueta = /^<(\/?)([a-zA-Z][\w-]*)/.exec(trozo);
        if (etiqueta && SKIP.has(etiqueta[2].toLowerCase()) && !trozo.endsWith('/>')) dentroDeSkip += etiqueta[1] ? -1 : 1;
        if (dentroDeSkip < 0) dentroDeSkip = 0;
        return trozo;
      }
      if (dentroDeSkip > 0 || pendientes.length === 0 || !trozo.trim()) return trozo;

      let salida = '';
      let posicion = 0;
      for (;;) {
        // La coincidencia más temprana entre los términos aún sin enlazar.
        let mejor: { indice: number; texto: string; termino: (typeof pendientes)[number] } | undefined;
        for (const termino of pendientes) {
          termino.regex.lastIndex = posicion;
          const m = termino.regex.exec(trozo);
          if (m && (!mejor || m.index < mejor.indice || (m.index === mejor.indice && m[0].length > mejor.texto.length))) {
            mejor = { indice: m.index, texto: m[0], termino };
          }
        }
        if (!mejor) break;
        const { indice, texto, termino } = mejor;
        const idTip = `def-${termino.id}`;
        salida +=
          trozo.slice(posicion, indice) +
          `<span class="termino"><a href="${termino.url}" aria-describedby="${idTip}">${texto}</a>` +
          `<span class="termino-tip" role="tooltip" id="${idTip}">${escaparHtml(termino.definicion)}</span></span>`;
        posicion = indice + texto.length;
        pendientes.splice(pendientes.indexOf(termino), 1);
      }
      return salida + trozo.slice(posicion);
    })
    .join('');
}
