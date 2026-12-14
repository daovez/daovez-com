---
# ─────────────────────────────────────────────────────────────────────────────
# PLANTILLA PARA UN TÉRMINO NUEVO (este archivo no se publica: empieza por "_")
#
# 1. Copia este archivo en esta misma carpeta y renómbralo con el slug del término:
#    minúsculas, sin tildes y con guiones. Ej.: "programacion-orientada-a-objetos.md".
#    Ese nombre es su URL: /diccionario/programacion-orientada-a-objetos
# 2. Rellena los campos de abajo y borra los opcionales que no uses.
# 3. Escribe la explicación larga y los ejemplos debajo de la segunda línea "---".
# ─────────────────────────────────────────────────────────────────────────────

# Obligatorio. Tal como quieres que se vea (con tildes y mayúsculas).
termino: "Nombre del término"

# Obligatorio. 1–2 frases (máx. 280 caracteres). Sale en la lista y en el tooltip de los apuntes.
definicion: "Qué es, explicado en una o dos frases."

# Obligatorio. Una de: programacion | ia | automatizacion | ciberseguridad
categoria: "programacion"

# Opcional. Si lo pones, se muestra en lugar de la categoría a la derecha de la lista.
lenguaje: "Java"

# Opcional. Slugs (nombres de archivo sin .md) de otros términos. Si alguno no existe, el build avisa.
relacionados: ["clase", "objeto"]

# Opcional. Apunte relacionado: el final de su URL ("excepciones")
# o la ruta completa ("programacion/java-desde-cero/excepciones").
apunte: "excepciones"

# Opcional. Otras formas en que aparece en los apuntes (plurales, en inglés…).
# Sirven para que se enlace automáticamente en los apuntes.
alias: ["plural del término"]

# Obligatorio. Fecha en que lo añades (AAAA-MM-DD). Ordena el bloque "Diccionario" de inicio.
fecha: 2026-12-14
---

Explicación larga en Markdown. Puedes usar **negritas**, listas y bloques de código:

```java
// Ejemplo de código: indica el lenguaje tras las tres comillas para resaltarlo.
System.out.println("Hola");
```
