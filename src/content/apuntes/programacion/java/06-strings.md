---
slug: "java-strings"
title: "Strings y métodos útiles"
description: "Trabaja con texto usando length, charAt, equals y substring."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 6
---

## ¿Qué es String?

Un `String` representa una cadena de caracteres. En Java es un objeto y ofrece métodos para consultar y transformar texto.

```java
String mensaje = "Hola Java";
```

## Métodos habituales

| Método | Utilidad |
| --- | --- |
| `length()` | Longitud de la cadena |
| `charAt(i)` | Carácter en la posición `i` |
| `equals(otro)` | Compara el contenido |
| `toUpperCase()` | Pasa a mayúsculas |
| `substring(inicio, fin)` | Obtiene una parte (fin excluido) |
| `contains(texto)` | Comprueba si contiene un texto |

Los índices empiezan en **0**.

## Ejemplo completo

```java
public class Main {
    public static void main(String[] args) {
        String lenguaje = "Java";
        System.out.println(lenguaje.length());       // 4
        System.out.println(lenguaje.charAt(0));       // J
        System.out.println(lenguaje.substring(1, 3)); // av
        System.out.println(lenguaje.equals("Java"));  // true
    }
}
```

## Errores frecuentes

- Comparar el contenido de dos `String` con `==` en vez de `equals()`.
- Pedir una posición fuera de la longitud de la cadena.
- Pensar que el índice final de `substring` está incluido.

## Practica

Dado `String palabra = "Academy"`, muestra su longitud, su primera letra y las tres primeras letras.
