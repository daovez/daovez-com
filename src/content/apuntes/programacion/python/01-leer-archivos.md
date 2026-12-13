---
titulo: "Leer archivos de texto con Python"
categoria: "programacion"
serie: "python"
orden: 1
tags: ["archivos", "UTF-8", "pathlib"]
fecha: 2026-11-04
descripcion: "Cómo abrir y leer un archivo de texto con UTF-8 y gestionar los errores más habituales."
borrador: true
---

Este apunte es una plantilla en borrador. Cambia los metadatos y el contenido antes de publicarlo.

## Qué necesitas

Python 3 y un archivo llamado `notas.txt` en el directorio desde el que ejecutas el programa.

## Leer el contenido

`Path.read_text()` abre el archivo, lee su contenido y cierra el archivo automáticamente.

```python
from pathlib import Path

ruta = Path("notas.txt")
contenido = ruta.read_text(encoding="utf-8")
print(contenido)
```

### Elegir la codificación

Indicar `encoding="utf-8"` evita depender de la codificación predeterminada del sistema. El archivo debe estar guardado con esa codificación.

## Gestionar errores

```python
from pathlib import Path

try:
    contenido = Path("notas.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    print("No existe el archivo notas.txt")
except UnicodeDecodeError:
    print("Revisa la codificación del archivo")
else:
    print(contenido)
```

## Referencia

Consulta la [documentación de pathlib](https://docs.python.org/3/library/pathlib.html).
