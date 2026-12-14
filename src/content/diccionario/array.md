---
termino: "Array"
definicion: "Estructura que guarda una cantidad fija de elementos del mismo tipo, a los que se accede por su índice empezando en 0."
categoria: "programacion"
lenguaje: "Java"
relacionados: ["excepcion"]
apunte: "arrays"
alias: ["arrays"]
fecha: 2026-12-07
---

El tamaño se decide al crearlo y no cambia. La longitud se consulta con `length`, sin paréntesis.

```java
int[] notas = {7, 8, 5, 9};

System.out.println(notas[0]);      // 7
System.out.println(notas.length);  // 4

for (int nota : notas) {
    System.out.println(nota);
}
```

Acceder a un índice que no existe, como `notas[4]`, lanza una `ArrayIndexOutOfBoundsException`.
