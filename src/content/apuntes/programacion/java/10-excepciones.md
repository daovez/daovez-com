---
slug: "java-excepciones"
title: "Excepciones y try-catch"
description: "Aprende a responder a errores de ejecución esperados."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 10
---

## ¿Qué es una excepción?

Es una situación que interrumpe el flujo normal de ejecución. Algunas excepciones pueden tratarse para mostrar un aviso o recuperar el programa.

## try y catch

```java
public class Main {
    public static void main(String[] args) {
        String entrada = "abc";
        try {
            int numero = Integer.parseInt(entrada);
            System.out.println("Número: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("Debes introducir un número válido");
        }
    }
}
```

- **`try`:** contiene las instrucciones que pueden lanzar una excepción.
- **`catch`:** trata un tipo de excepción concreto.
- **`finally`:** se ejecuta al salir de `try/catch` en circunstancias normales, incluso si hubo una excepción; no debe asumirse que se ejecutará si el proceso termina abruptamente.

## Usar finally

```java
try {
    System.out.println("Intentando una operación");
} finally {
    System.out.println("Finalizando el bloque");
}
```

## Errores frecuentes

- Capturar todas las excepciones sin saber qué falló.
- Silenciar errores con un bloque `catch` vacío.
- Confundir `throw` (lanzar una excepción) con `throws` (declarar posibles excepciones de un método).

## Practica

Prueba a convertir las cadenas `"25"` y `"veinticinco"` a `int` con `Integer.parseInt` y captura el error cuando corresponda.
