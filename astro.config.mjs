import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Tema de resaltado sobrio: grises y los colores de la marca (violeta, magenta, ámbar).
const temaApuntes = {
  name: 'apuntes',
  type: 'dark',
  colors: { 'editor.background': '#0a0a0b', 'editor.foreground': '#e4e4e7' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#71717a', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new'], settings: { foreground: '#c084fc' } },
    { scope: ['string', 'string.quoted'], settings: { foreground: '#f0abfc' } },
    { scope: ['constant.numeric', 'constant.language'], settings: { foreground: '#fbbf24' } },
    { scope: ['entity.name.function', 'support.function', 'meta.method-call'], settings: { foreground: '#f4f4f5' } },
    { scope: ['entity.name.type', 'support.class', 'entity.name.class', 'storage.type.java'], settings: { foreground: '#a1a1aa' } },
  ],
};

const java = (antiguo, nuevo) => [`/apuntes/java-${antiguo}`, `/apuntes/programacion/java-desde-cero/${nuevo}`];

export default defineConfig({
  site: 'https://daovez.com',
  markdown: { shikiConfig: { theme: temaApuntes } },
  // Las URLs antiguas de los apuntes siguen funcionando.
  redirects: Object.fromEntries([
    java('que-es', 'que-es-java'),
    ...['variables-y-tipos', 'operadores', 'condicionales', 'bucles', 'strings', 'arrays', 'metodos', 'clases-y-objetos', 'excepciones'].map((s) => java(s, s)),
    ['/apuntes/tecnologias/java', '/apuntes?cat=programacion&serie=java-desde-cero'],
  ]),
  vite: { plugins: [tailwindcss()] },
});
