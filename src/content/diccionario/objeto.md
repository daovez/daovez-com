---
termino: "Objeto"
definicion: "Instancia concreta de una clase, con sus propios valores en los atributos."
categoria: "programacion"
lenguaje: "Java"
relacionados: ["clase"]
apunte: "clases-y-objetos"
alias: ["objetos"]
fecha: 2026-12-09
---

Si `Persona` es la clase, cada persona concreta que creas con `new` es un objeto distinto, aunque comparta la misma estructura.

```java
Persona ana = new Persona("Ana");
Persona luis = new Persona("Luis");

ana.saludar();  // Hola, soy Ana
luis.saludar(); // Hola, soy Luis
```

La variable no guarda el objeto en sí, sino una **referencia** a él.
