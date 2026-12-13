---
slug: "java-metodos"
title: "Métodos en Java"
description: "Organiza el código usando parámetros, return, void y static."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 8
---

## ¿Qué es un método?

Un bloque de código con un nombre que podemos invocar para realizar una tarea.

## Parámetros y retorno

```java
public class Main {
    static int sumar(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int resultado = sumar(4, 6);
        System.out.println(resultado);
    }
}
```

`int` antes de `sumar` indica el tipo devuelto. `return` entrega el resultado. Los parámetros `a` y `b` son entradas.

## Métodos void

Si un método no devuelve un valor, utiliza `void`:

```java
static void saludar(String nombre) {
    System.out.println("Hola, " + nombre);
}
```

## ¿Qué significa static?

En este ejemplo, `static` indica que el método pertenece a la clase y puede llamarse desde el método `main` sin crear un objeto.

## Errores frecuentes

- Declarar que un método devuelve `int` y olvidar devolver un valor.
- Confundir mostrar algo con `println()` y devolverlo con `return`.
- Llamar a un método de instancia desde `main` sin crear un objeto.

## Practica

Crea un método estático `esPar(int numero)` que devuelva `true` cuando el número sea par.
