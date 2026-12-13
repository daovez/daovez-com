---
slug: "java-condicionales"
title: "Condicionales: if, else y switch"
description: "Decide qué instrucciones ejecutar según una condición."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 4
---

## ¿Para qué sirven?

Permiten que el programa tome caminos diferentes según se cumpla o no una condición.

## if y else

```java
public class Main {
    public static void main(String[] args) {
        int temperatura = 27;

        if (temperatura >= 30) {
            System.out.println("Hace mucho calor");
        } else if (temperatura >= 20) {
            System.out.println("Temperatura agradable");
        } else {
            System.out.println("Hace fresco");
        }
    }
}
```

El programa comprueba las condiciones en orden y ejecuta el primer bloque que corresponda.

## switch

Es cómodo cuando comparamos un valor con varias opciones posibles:

```java
int dia = 2;
switch (dia) {
    case 1:
        System.out.println("Lunes");
        break;
    case 2:
        System.out.println("Martes");
        break;
    default:
        System.out.println("Otro día");
}
```

## Errores frecuentes

- Confundir `=` con `==`.
- Omitir `break` en el `switch` clásico y ejecutar accidentalmente el siguiente caso.
- Olvidar llaves y dificultar la lectura del código.

## Practica

Dada una nota de 0 a 10, muestra `Aprobado` si es al menos 5 y `Suspenso` en caso contrario.
