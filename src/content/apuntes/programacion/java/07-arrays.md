---
slug: "java-arrays"
title: "Arrays en Java"
description: "Almacena varios valores del mismo tipo y recórrelos."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 7
---

## ¿Qué es un array?

Es una estructura que almacena una cantidad fija de elementos del mismo tipo.

```java
int[] notas = {7, 8, 5, 9};
```

Los índices comienzan en `0`. El primer elemento es `notas[0]` y la longitud se consulta con **`notas.length`**, sin paréntesis.

## Recorrer un array

```java
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 8, 5, 9};
        int suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        double media = (double) suma / notas.length;
        System.out.println("Media: " + media);
    }
}
```

El `for-each` recorre los elementos sin manejar índices manualmente.

## Cambiar un elemento

```java
int[] numeros = new int[3];
numeros[0] = 10;
numeros[1] = 20;
```

## Matrices

Un array bidimensional es un array de arrays:

```java
int[][] matriz = {{1, 2}, {3, 4}};
System.out.println(matriz[1][0]); // 3
```

## Errores frecuentes

- Acceder a `notas[4]` en un array de cuatro elementos (los índices válidos son 0–3).
- Usar `length()` en un array: la propiedad es `length`.
- Pensar que un array cambia de tamaño automáticamente.

## Practica

Declara un array con cinco números y calcula cuál es el mayor.
