import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

export const categorias = ['programacion', 'ia', 'automatizacion', 'ciberseguridad'] as const;

const apuntes = defineCollection({
  // src/content/apuntes/<categoria>/<serie>/NN-slug.md
  loader: glob({ base: './src/content/apuntes', pattern: '**/*.md' }),
  schema: z.object({
    titulo: z.string().min(1),
    categoria: z.enum(categorias),
    serie: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    orden: z.number().int().positive().optional(),
    tags: z.array(z.string().min(1)).default([]),
    fecha: z.coerce.date(),
    // Opcionales: descripción para buscadores y apuntes sin publicar.
    descripcion: z.string().optional(),
    borrador: z.boolean().default(false),
  }),
});

export const estadosLab = ['idea', 'en-curso', 'parado', 'hecho'] as const;

const lab = defineCollection({
  // src/content/lab/<slug>.md — el cuerpo es el diario: "## 12 dic 2026" + texto.
  loader: glob({ base: './src/content/lab', pattern: '**/*.md' }),
  schema: z.object({
    titulo: z.string().min(1),
    descripcion: z.string().optional(),
    estado: z.enum(estadosLab).default('idea'),
    stack: z.array(z.string().min(1)).default([]),
    siguiente: z.string().optional(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    // Si falta, se usa la fecha de modificación del archivo.
    actualizado: z.coerce.date().optional(),
  }),
});

export const tiposRecurso = ['docs', 'herramienta', 'curso', 'video', 'repo'] as const;

const recursos = defineCollection({
  // Un único JSON: para añadir un recurso basta con editar src/data/recursos.json.
  loader: file('src/data/recursos.json'),
  schema: z.object({
    titulo: z.string().min(1),
    url: z.url(),
    categoria: z.enum(categorias),
    tipo: z.enum(tiposRecurso),
    descripcion: z.string().min(1),
    fijado: z.boolean().default(false),
    // Carpeta de apuntes relacionada, p. ej. "programacion/java-desde-cero".
    apuntes: z.string().regex(/^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/).optional(),
  }),
});

export const collections = { apuntes, lab, recursos };
