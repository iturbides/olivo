---
title: 5. Guardar y actualizar
description: Qué copiar para poder generar la web dentro de muchos años.
template: guide
---

## Guardar

Guarda la carpeta entera, incluida `olivo/`. Con ella y con Node podrás volver a generar la web dentro de muchos años. Solo sobra `_dist/`, que se rehace cuando quieras.

## Actualizar Olivo

Si todo va bien, no hace falta. Si quieres una versión nueva:

1. Guarda una copia de tu web.
2. Borra la carpeta `olivo/` de tu web.
3. Desde la carpeta de tu web, ejecuta `npx olivo@latest` para copiar la versión más reciente.
4. Ejecuta `node olivo build` y revisa la web.

Tus textos, tus plantillas, `public/` y `site.json` no se tocan.

## Cambiar de versión de Node

Ejecuta `node olivo/pruebas/probar.js`. Genera una web de prueba y la compara con el resultado guardado. Si acaba en "Todo bien", no hay nada que actualizar.
