---
slug: "java-que-es"
title: "¿Qué es Java?"
description: "JDK, JVM, compilación y tu primer programa."
category: "programacion"
technology: "Java"
tags: ["Java", "Fundamentos"]
level: "principiante"
publishedAt: 2026-11-04
draft: false
order: 1
---

## En pocas palabras

Java es un lenguaje de programación con el que podemos crear aplicaciones. Es habitual escribir el código en archivos `.java`, compilarlo a *bytecode* (`.class`) y ejecutarlo con una máquina virtual Java (JVM).

## JDK, JVM y compilación

- **JDK (Java Development Kit):** herramientas para desarrollar, incluido el compilador `javac`.
- **JVM (Java Virtual Machine):** ejecuta el bytecode de Java.
- **Bytecode:** código intermedio generado por la compilación.

El recorrido básico es: `Main.java` → `javac Main.java` → `Main.class` → `java Main`.

## Primer programa

Guarda este código en `Main.java`:

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola, DAOVEZ Academy");
    }
}
```

La clase pública se llama `Main`, así que el archivo debe llamarse `Main.java`. El método `main` es el punto de entrada del programa.

## Ejecutarlo desde una terminal

Necesitas tener instalado un JDK y disponer de `javac` y `java` en la terminal:

```bash
javac Main.java
java Main
```

Verás: `Hola, DAOVEZ Academy`.

## Errores frecuentes

- Guardar el archivo con un nombre distinto al de la clase pública.
- Olvidar el punto y coma al final de la llamada a `println`.
- Confundir el compilador `javac` con el comando `java`, que ejecuta el programa.

## Practica

Cambia el mensaje para que muestre tu nombre y una frase sobre lo que quieres aprender.
