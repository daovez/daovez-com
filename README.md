# DAOVEZ Academy

Web personal con Astro: apuntes, recursos y lab. Contenido en Markdown y JSON, sin base de datos ni CMS.

## Desarrollo

```bash
npm install
npm run dev
npm run check
npm run build
```

## Contenido

| Qué | Dónde | Cómo |
|---|---|---|
| Apuntes | `src/content/apuntes/<categoria>/<serie>/NN-slug.md` | Frontmatter: `titulo`, `categoria`, `serie`, `orden`, `tags`, `fecha` (y opcionales `descripcion`, `borrador`). |
| Recursos | `src/data/recursos.json` | Un objeto por recurso: `id`, `titulo`, `url`, `categoria`, `tipo`, `descripcion`, `fijado?`, `apuntes?`. |
| Lab | `src/content/lab/<slug>.md` | `npm run lab -- "Nombre del experimento"` crea el archivo. El cuerpo es el diario: `## 12 dic 2026` + texto. |

Categorías: `programacion`, `ia`, `automatizacion`, `ciberseguridad`.

## Estructura

- `src/layouts/BaseLayout.astro`: único layout (head, fuentes, Header, contenedor y barra lateral opcional).
- `src/components/ui/`: piezas reutilizables (`Icon`, `SearchInput`, `Chip`, `Card`).
- `src/components/FolderTree.astro`: explorador de carpetas de apuntes.
- `src/styles/tokens.css`: colores, degradado, radios y tipografía.

Al hacer push a la rama conectada a Vercel se despliega automáticamente.
