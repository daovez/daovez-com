---
termino: "Clase"
definicion: "Plantilla que describe qué datos (atributos) y qué acciones (métodos) tendrán los objetos de un mismo tipo."
categoria: "programacion"
lenguaje: "Java"
relacionados: ["objeto"]
apunte: "clases-y-objetos"
alias: ["clases"]
fecha: 2026-12-08
---

Una clase no hace nada por sí sola: es el molde. Con ella se crean **objetos** usando `new`.

```java
class Persona {
    private String nombre;

    public Persona(String nombre) {
        this.nombre = nombre;
    }

    public void saludar() {
        System.out.println("Hola, soy " + nombre);
    }
}
```

Partes habituales: **atributos** (el estado), **constructor** (inicializa el objeto) y **métodos** (las acciones).
