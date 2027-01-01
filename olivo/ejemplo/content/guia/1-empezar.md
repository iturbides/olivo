---
title: 1. Empezar
description: Crear la web de ejemplo y verla en tu ordenador.
template: guide
---

Necesitas [Node.js](https://nodejs.org) 20 o posterior.

1. Crea una carpeta vacía para tu web y abre una terminal en ella.
2. Ejecuta `npx olivo` para copiar Olivo dentro, en la carpeta `olivo/`. Si te pregunta si quieres continuar, pulsa Intro.
3. Ejecuta `node olivo init` para crear esta web de ejemplo. Si prefieres una vacía, con lo mínimo para empezar, ejecuta `node olivo init empty`.
4. Ejecuta `node olivo serve` y abre `http://localhost:8080`.

`npx` viene con Node.js y solo hace falta para ese paso. Si no lo tienes o no quieres usarlo, [descarga Olivo](https://github.com/iturbides/olivo/archive/refs/heads/main.zip) y copia su carpeta `olivo` dentro de la de tu web.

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
