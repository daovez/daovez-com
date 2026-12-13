---
slug: "java-operadores"
title: "Operadores en Java"
description: "Realiza cálculos y combina condiciones."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 3
---

## Operadores aritméticos

| Operador | Uso |
| --- | --- |
| `+` | Suma |
| `-` | Resta |
| `*` | Multiplicación |
| `/` | División |
| `%` | Resto de división |

```java
int a = 10;
int b = 3;
System.out.println(a / b); // 3: división entera
System.out.println(a % b); // 1
```

Si ambos operandos son enteros, una división como `10 / 3` produce un entero. Para conservar decimales puedes usar `10.0 / 3`.

## Comparaciones

`==`, `!=`, `<`, `>`, `<=` y `>=` comparan valores y generan un resultado `boolean`.

## Operadores lógicos

- `&&`: ambas condiciones deben ser verdaderas.
- `||`: basta con una verdadera.
- `!`: niega una condición.

## Ejemplo completo

```java
public class Main {
    public static void main(String[] args) {
        int edad = 20;
        boolean tieneEntrada = true;
        boolean puedePasar = edad >= 18 && tieneEntrada;
        System.out.println(puedePasar);
    }
}
```

## Errores frecuentes

- Confundir `=` (asignación) con `==` (comparación).
- Esperar decimales al dividir dos `int`.
- Confundir `&&` y `||`.

## Practica

Crea dos números y muestra su suma, su resto y si el primero es mayor que el segundo.
