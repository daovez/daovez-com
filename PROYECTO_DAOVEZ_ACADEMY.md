# DAOVEZ Academy — Documento base del proyecto

**Sitio:** https://daovez.com  
**Estado:** Planificación / diseño inicial  
**Modelo:** 100 % gratuito, contenido público, sin registro ni pagos.

## 1. Propósito

Crear una biblioteca de conocimiento técnico abierta, simple y profesional donde publicar apuntes, guías, ayudas prácticas, ejemplos de código y recursos gratuitos para aprender programación, inteligencia artificial, automatización y ciberseguridad.

**Mensaje principal:** «El conocimiento debería ser accesible para todos».

## 2. Identidad visual

- Estética: oscura, minimalista, profesional y moderna.
- Fondo principal: `#0A0A0C`.
- Superficie de tarjetas: `#121318`.
- Bordes discretos: `#22242C`.
- Verde esmeralda de acento: `#10B981`.
- Texto principal: `#F4F4F5`.
- Texto secundario: `#A1A1AA`.
- El verde se utiliza en CTA, enlaces activos, iconos y acentos, nunca en grandes masas de fondo.
- Diseño responsive desde móvil, con navegación sencilla y accesible.

## 3. Navegación principal

1. **Inicio:** hero, lema, buscador, categorías y apuntes recientes.
2. **Apuntes:** biblioteca organizada por áreas, temas y lecciones.
3. **Recursos:** chuletas, plantillas, PDF, enlaces útiles y repositorios.

La opción de navegación recomendada es **híbrida**: portada de tarjetas y artículos con menú lateral estilo documentación.

## 4. Categorías de apuntes

- **Programación:** Python, Java, SQL, Git, HTML y CSS.
- **Inteligencia artificial:** fundamentos, LLM, RAG y agentes.
- **Automatización:** n8n, APIs, Docker, FastAPI y flujos empresariales.
- **Ciberseguridad:** redes, Linux, seguridad web y protección de sistemas.

## 5. Página de inicio

1. Navbar compacta: logotipo DAOVEZ Academy, Inicio, Apuntes, Recursos.
2. Hero: lema, descripción y campo de búsqueda.
3. Cuadrícula de cuatro categorías con iconos.
4. Últimos apuntes publicados (título, categoría, resumen y fecha opcional).
5. CTA secundario para explorar toda la biblioteca.
6. Footer minimalista con derechos, GitHub y enlace a DAOVEZ Studio, si procede.

## 6. Plantilla para cada apunte

- Migas de pan: categoría / tema / lección.
- Título y breve introducción.
- Índice lateral en escritorio; navegación compacta en móvil.
- Contenido Markdown/MDX con encabezados y ejemplos.
- Bloques de código con resaltado de sintaxis y botón para copiar.
- Sección «Ponlo en práctica» cuando corresponda.
- Enlaces «Anterior» y «Siguiente».
- Recursos relacionados opcionales.

## 7. Stack y publicación

- Framework: **Astro**.
- Estilos: **Tailwind CSS**.
- Contenidos: **Markdown/MDX** mediante Astro Content Collections.
- Código: **GitHub**.
- Hosting: **Vercel**.
- Sin base de datos ni autenticación en la primera versión.
- Priorizar velocidad de carga, SEO, accesibilidad y facilidad de mantenimiento.

## 8. Estructura inicial sugerida

```text
daovez-academy/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Search.astro
│   │   └── CategoryCard.astro
│   ├── content/
│   │   └── apuntes/
│   │       └── python/
│   │           └── introduccion.md
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── DocsLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── apuntes/
│   │   └── recursos.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
└── package.json
```

## 9. Primera versión (MVP)

- [ ] Crear el proyecto Astro y configurar Tailwind.
- [ ] Configurar paleta, tipografía y componentes básicos.
- [ ] Construir Home responsive.
- [ ] Crear índice de apuntes y páginas de categorías.
- [ ] Crear plantilla de lección.
- [ ] Publicar al menos un apunte por categoría.
- [ ] Añadir buscador sencillo basado en contenido estático.
- [ ] Crear página de recursos.
- [ ] Verificar accesibilidad, SEO, móvil y rendimiento.
- [ ] Desplegar en Vercel y vincular daovez.com.

## 10. Fuera del alcance inicial

No incluir por ahora: pagos, cuentas de usuario, cursos con progreso privado, panel de administración, comentarios ni sistemas complejos de vídeo.

---

**Principio rector:** publicar apuntes debe ser tan fácil como crear un archivo Markdown y subirlo al repositorio.
