---
termino: "try-catch"
definicion: "Bloque que ejecuta código que puede fallar (try) y define qué hacer si se lanza una excepción (catch)."
categoria: "programacion"
lenguaje: "Java"
relacionados: ["excepcion"]
apunte: "excepciones"
alias: ["try/catch"]
fecha: 2026-12-11
---

Dentro de `try` va el código arriesgado. Si lanza una excepción, la ejecución salta al `catch` que coincide con su tipo. Un bloque `finally` opcional se ejecuta siempre al salir.

```java
try {
    int numero = Integer.parseInt("veinticinco");
    System.out.println(numero);
} catch (NumberFormatException e) {
    System.out.println("Eso no es un número");
} finally {
    System.out.println("Fin de la conversión");
}
```

**Evita** los `catch` vacíos: ocultan el error y lo hacen difícil de encontrar.
