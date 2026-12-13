---
slug: "java-variables-y-tipos"
title: "Variables y tipos de datos"
description: "Guarda números, texto y valores verdaderos o falsos."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 2
---

## ¿Qué es una variable?

Es un nombre al que asociamos un valor. En Java, al declararla, indicamos su tipo.

```java
int edad = 25;
double altura = 1.75;
boolean estudiante = true;
char inicial = 'D';
String nombre = "David";
```

## Tipos básicos

| Tipo | Qué guarda | Ejemplo |
| --- | --- | --- |
| `int` | Enteros | `42` |
| `double` | Decimales | `3.14` |
| `boolean` | Verdadero o falso | `true` |
| `char` | Un carácter | `'A'` |
| `String` | Texto | `"Hola"` |

`String` es una clase, no un tipo primitivo. Para textos usamos comillas dobles; para un solo carácter, comillas simples.

## Programa completo

```java
public class Main {
    public static void main(String[] args) {
        String nombre = "Ana";
        int edad = 22;
        boolean leGustaJava = true;

        System.out.println(nombre + " tiene " + edad + " años.");
        System.out.println("¿Le gusta Java? " + leGustaJava);
    }
}
```

## Constantes

Cuando el valor no debe cambiar, utiliza `final`:

```java
final double IVA = 0.21;
```

## Errores frecuentes

- Escribir `String` con minúscula (`string`).
- Poner `"A"` cuando necesitas un `char`: debe ser `'A'`.
- Intentar guardar texto en un `int` sin convertirlo.

## Practica

Declara tu nombre, edad y un dato `boolean`. Imprime los tres en una sola frase.
