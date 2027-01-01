---
title: 1. Empezar
description: Crear la web de ejemplo y verla en tu ordenador.
template: guide
---

Necesitas [Node.js](https://nodejs.org) 20 o posterior y la carpeta `olivo/`, que está dentro de la [descarga de Olivo](https://github.com/iturbides/olivo/archive/refs/heads/main.zip).

1. Crea una carpeta vacía para tu web y copia dentro la carpeta `olivo`.
2. Abre una terminal en la carpeta de la web, no dentro de `olivo/`.
3. Ejecuta `node olivo init` para crear esta web de ejemplo. Si prefieres una vacía, con lo mínimo para empezar, ejecuta `node olivo init empty`.
4. Ejecuta `node olivo serve` y abre `http://localhost:8080`.

Deja `serve` en marcha mientras trabajas. Cuando cambies algo, guarda y recarga el navegador con F5. Para pararlo, pulsa Ctrl+C.

## Qué hay en la carpeta

```
mi-web/
├── site.json      el título, la dirección y poco más
├── content/       tus textos, en Markdown
├── templates/     las plantillas, en JavaScript
├── public/        CSS, imágenes y demás archivos
├── olivo/         Olivo, no hace falta tocarlo
└── _dist/         la web generada, aparece al publicar
```
