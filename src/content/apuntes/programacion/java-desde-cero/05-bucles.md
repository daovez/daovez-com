---
titulo: "Bucles: for, while y do-while"
categoria: "programacion"
serie: "java-desde-cero"
orden: 5
tags: ["Java", "Fundamentos"]
fecha: 2026-11-04
descripcion: "Repite instrucciones sin escribirlas muchas veces."
---

## ¿Qué es un bucle?

Una estructura que repite un bloque de instrucciones mientras se cumpla una condición o durante cierto número de iteraciones.

## for: repeticiones conocidas

```java
for (int i = 1; i <= 5; i++) {
    System.out.println("Vuelta " + i);
}
```

## while: repetir mientras se cumpla algo

```java
int contador = 1;
while (contador <= 3) {
    System.out.println(contador);
    contador++;
}
```

## do-while: ejecutar al menos una vez

```java
int numero = 1;
do {
    System.out.println(numero);
    numero++;
} while (numero <= 3);
```

## Programa completo

```java
public class Main {
    public static void main(String[] args) {
        int suma = 0;
        for (int i = 1; i <= 5; i++) {
            suma += i;
        }
        System.out.println("Suma: " + suma);
    }
}
```

## Errores frecuentes

- No actualizar la variable de control en `while`, creando un bucle infinito.
- Usar `i < 5` cuando se quería incluir el 5 (`i <= 5`).
- Confundir los límites del bucle.

## Practica

Usa un `for` para mostrar los números pares del 2 al 20.
