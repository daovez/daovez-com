// Crea un experimento nuevo en el lab: npm run lab -- "Nombre del experimento"
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const nombre = process.argv.slice(2).join(' ').trim();
if (!nombre) {
  console.error('Uso: npm run lab -- "Nombre del experimento"');
  process.exit(1);
}

const slug = nombre
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
if (!slug) {
  console.error('El nombre no produce un slug válido.');
  process.exit(1);
}

const carpeta = join('src', 'content', 'lab');
const ruta = join(carpeta, `${slug}.md`);
if (existsSync(ruta)) {
  console.error(`Ya existe: ${ruta}`);
  process.exit(1);
}

const hoy = new Date();
const iso = [hoy.getFullYear(), String(hoy.getMonth() + 1).padStart(2, '0'), String(hoy.getDate()).padStart(2, '0')].join('-');
const legible = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' }).format(hoy).replace('.', '');

const contenido = `---
titulo: ${JSON.stringify(nombre)}
estado: idea
actualizado: ${iso}
---

## ${legible}

`;

mkdirSync(carpeta, { recursive: true });
writeFileSync(ruta, contenido, 'utf8');
console.log(`Creado ${ruta}`);
