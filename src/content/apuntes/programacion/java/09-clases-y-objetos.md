---
slug: "java-clases-y-objetos"
title: "Clases y objetos"
description: "Primeros pasos en programación orientada a objetos."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 9
---

## Clase y objeto

Una **clase** describe qué datos y comportamientos tendrá un tipo de entidad. Un **objeto** es una instancia concreta de esa clase.

Ejemplo: `Persona` es la clase; una persona concreta con un nombre y una edad es un objeto.

## Ejemplo completo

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

public class Main {
    public static void main(String[] args) {
        Persona persona = new Persona("Ana");
        persona.saludar();
    }
}
```

Guarda todo el ejemplo en `Main.java`.

## Partes del código

- **Atributo:** `nombre` guarda el estado del objeto.
- **Constructor:** `Persona(String nombre)` inicializa el objeto.
- **`this`:** referencia al objeto actual.
- **Método:** `saludar()` define una acción.
- **`new`:** crea una instancia.

## Errores frecuentes

- Pensar que declarar una clase ya crea objetos.
- Añadir un tipo de retorno al constructor: los constructores no llevan `void` ni otro tipo.
- Intentar acceder directamente a un atributo declarado `private` desde otra clase.

## Practica

Crea una clase `Libro` con un título, un constructor y un método que muestre el título.
