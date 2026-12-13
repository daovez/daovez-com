# DAOVEZ Academy

Biblioteca técnica gratuita con Astro, Tailwind CSS 4 y Markdown. Sin base de datos ni CMS.

## Desarrollo

```bash
npm install
npm run dev
npm run check
npm run build
```

## Publicar un apunte desde GitHub

1. Copia `src/content/apuntes/programacion/python/python-leer-archivos.md`, la plantilla en borrador.
2. Coloca el nuevo archivo en una carpeta de categoría y tecnología.
3. Elige un `slug` único y permanente. Usa minúsculas, números y guiones.
4. Completa los metadatos, escribe el artículo y cambia `draft` a `false` cuando esté listo.
5. Haz commit y push a la rama conectada a Vercel. Con la integración Git existente, el siguiente despliegue incorporará el artículo. No se ha modificado la configuración de Vercel.

```yaml
---
slug: "mi-apunte"
title: "Título del apunte"
description: "Resumen breve para la biblioteca y los buscadores."
category: "programacion"
technology: "Python"
tags: ["archivos", "automatización"]
publishedAt: 2026-11-04
# updatedAt: 2026-11-05
draft: true
---
```

`slug`, `title`, `description`, `category`, `technology` y `publishedAt` son obligatorios. `tags` es una lista opcional (vacía por defecto), `draft` es opcional (false por defecto) y `updatedAt` es opcional. Usa fechas ISO `AAAA-MM-DD`; la actualización no puede preceder a la publicación. La fecha no programa publicaciones: para mantener un artículo oculto utiliza `draft: true`.

La URL será `/apuntes/mi-apunte`. Las subcarpetas no forman parte de la URL: puedes mover el Markdown sin cambiar su `slug`. Los slugs duplicados hacen fallar la compilación para evitar colisiones.

Organización recomendada (crea las carpetas cuando las necesites):

```text
src/content/apuntes/
  programacion/{python,java,sql}/
  inteligencia-artificial/{fundamentos,llm,agentes}/
  automatizacion/{n8n,apis,docker}/
  ciberseguridad/{redes,linux,seguridad-web}/
```

Las categorías admitidas son `programacion`, `inteligencia-artificial`, `automatizacion` y `ciberseguridad`. Mantén nombres coherentes en `technology` (por ejemplo, siempre `Python`). Las tecnologías del filtro se obtienen de los artículos publicados.

La biblioteca muestra las cuatro categorías con su número de publicaciones. Al elegir una categoría, el selector ofrece sus tecnologías disponibles. La búsqueda y los filtros se guardan en la URL para poder compartir la consulta. Si cambias de categoría y la tecnología seleccionada no pertenece a ella, se restablece el filtro de tecnología. Sin JavaScript, todos los artículos publicados siguen siendo accesibles.

## Escribir y editar

### Java desde cero

Los diez apuntes iniciales están en `src/content/apuntes/programacion/java/`. Se muestran en `/apuntes/tecnologias/java`, enlazada desde la biblioteca, con orden de lectura recomendado y acceso libre a cada artículo. El filtro Java de `/apuntes` se obtiene automáticamente del contenido publicado.

Para añadir otro apunte Java, copia uno de esos Markdown, asigna un `slug` único y conserva `category: "programacion"` y `technology: "Java"`. Usa `level: "principiante"` (también se admiten `intermedio` y `avanzado`) y `order: 11`, por ejemplo. Ambos campos son opcionales para mantener la compatibilidad con otros apuntes. `order` debe ser un entero positivo; en la vista Java, los apuntes sin orden aparecen al final. La biblioteca general mantiene el orden por fecha.

Las URLs son `/apuntes/java-que-es`, `/apuntes/java-variables-y-tipos`, `/apuntes/java-operadores`, `/apuntes/java-condicionales`, `/apuntes/java-bucles`, `/apuntes/java-strings`, `/apuntes/java-arrays`, `/apuntes/java-metodos`, `/apuntes/java-clases-y-objetos` y `/apuntes/java-excepciones`. Los prefijos numéricos de los archivos no forman parte de las URLs. Mantén los slugs al mover o renombrar archivos. Para editar o retirar un artículo, sigue las mismas instrucciones que para el resto de la biblioteca.

Cada apunte es independiente. Usa H2 (`##`) para secciones y H3 (`###`) para subsecciones; el título principal procede de los metadatos. A partir de cuatro encabezados H2/H3 se muestra un índice desplegable.

Los bloques con lenguaje, como tres acentos graves seguidos de `python`, tienen resaltado de sintaxis y botón para copiar. Las imágenes pueden guardarse en `public/images/apuntes/` y referenciarse con `![Descripción accesible](/images/apuntes/imagen.png)`. Exporta los diagramas como SVG o PNG e insértalos igual; no es necesario un motor adicional.

Edita el Markdown y añade `updatedAt` cuando corresponda. Conserva `publishedAt` y `slug` para mantener la fecha original y el enlace. La biblioteca ordena por publicación, de más reciente a más antiguo. La búsqueda ignora mayúsculas y acentos y combina categoría y tecnología.

## Retirar un apunte

Cambia `draft` a `true` para ocultarlo sin perder el contenido, o elimina el archivo. Haz commit y push. Los borradores no se listan, no aparecen como relacionados y no generan páginas públicas, tampoco en desarrollo. Después del despliegue, la URL retirada devolverá 404. Si cambias el slug de un artículo ya publicado, su enlace anterior dejará de existir; conserva el slug siempre que sea posible.

## Comprobaciones

Antes de publicar, ejecuta `npm run check` y `npm run build`. Para revisar la salida estática usa `npm run preview`. Verifica búsqueda, filtros combinados, enlaces, código copiable y vista móvil. Mantén la plantilla en borrador si quieres que la biblioteca siga vacía.
