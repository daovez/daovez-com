---
termino: "Excepción"
definicion: "Situación que interrumpe el flujo normal de un programa mientras se ejecuta, como dividir entre cero o convertir un texto que no es un número."
categoria: "programacion"
lenguaje: "Java"
relacionados: ["try-catch", "clase"]
apunte: "excepciones"
alias: ["excepciones"]
fecha: 2026-12-10
---

En Java, una excepción es un **objeto** que se crea cuando algo sale mal. Si nadie la trata, el programa se detiene y muestra el error con su traza.

```java
int[] numeros = {1, 2, 3};
System.out.println(numeros[5]); // ArrayIndexOutOfBoundsException
```

Algunas excepciones habituales:

- `NumberFormatException`: el texto no se puede convertir a número.
- `ArrayIndexOutOfBoundsException`: el índice está fuera del array.
- `NullPointerException`: se usa una referencia que vale `null`.

Se lanzan con `throw` y se capturan con un bloque `try-catch`.
