import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const apuntes = defineCollection({
  loader: glob({ base: './src/content/apuntes', pattern: '**/*.md' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1), description: z.string().min(1),
    category: z.enum(['programacion', 'inteligencia-artificial', 'automatizacion', 'ciberseguridad']),
    technology: z.string().min(1), tags: z.array(z.string().min(1)).default([]),
    publishedAt: z.coerce.date(), updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    level: z.enum(['principiante', 'intermedio', 'avanzado']).optional(),
    order: z.number().int().positive().optional(),
  }).refine(data => !data.updatedAt || data.updatedAt >= data.publishedAt, {
    message: 'updatedAt no puede ser anterior a publishedAt', path: ['updatedAt'],
  }),
});
export const collections = { apuntes };
