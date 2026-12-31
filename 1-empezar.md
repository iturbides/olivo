---
title: 1. Empezar
description: Crear la web de ejemplo y verla en tu ordenador.
template: guide
---

Necesitas [Node.js](https://nodejs.org) 20 o posterior y [Git](https://git-scm.com).

Abre una terminal donde quieras crear tu web y ejecuta:

```
git clone https://github.com/iturbides/olivo.git mi-web/olivo
cd mi-web
node olivo init
node olivo serve
```

Abre `http://localhost:8080` y verás esta misma web, ya en tu ordenador. Dentro va su propia copia de Olivo, así que a partir de ahí no necesitas conexión.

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
