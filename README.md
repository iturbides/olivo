<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iturbides/olivo/main/logo/olivo-logo-oscuro.svg">
    <img src="https://raw.githubusercontent.com/iturbides/olivo/main/logo/olivo-logo.svg" alt="Olivo" width="300">
  </picture>
</p>

<p align="center"><strong>Generador de sitios estáticos</strong></p>

Olivo convierte archivos Markdown en una web lista para publicar. Es sencillo, no instala dependencias y está hecho para durar.

- [Ver la web de ejemplo](https://olivossg.netlify.app)
- [Leer la guía completa](https://github.com/iturbides/olivo/blob/main/GUIA.md)

## Por qué existe

Muchos generadores sacan versiones nuevas sin parar, y mantener una web al día acaba dando más trabajo que escribirla. Olivo va por otro camino:

- **Cada web lleva su propia copia.** Una web hecha hoy seguirá usando la misma versión dentro de diez años, aunque Olivo cambie.
- **No descarga nada.** Solo necesita Node.js. No hay `node_modules/`.
- **Solo se actualiza cuando es imprescindible.**

## Qué hace

- Páginas sueltas y colecciones, como un blog, una guía o un portfolio
- Etiquetas, paginación y borradores
- Direcciones limpias, RSS y sitemap
- Plantillas que son funciones de JavaScript
- Servidor local para ver los cambios al recargar

No tiene plugins ni temas instalables, y no procesa imágenes, Sass ni JavaScript.

## Instalación

Necesitas [Node.js](https://nodejs.org) 20 o posterior.

1. [Descarga Olivo en un ZIP](https://github.com/iturbides/olivo/archive/refs/heads/main.zip) y descomprímelo.
2. Crea una carpeta para tu web, por ejemplo `mi-web`.
3. Mueve dentro la carpeta descomprimida, `olivo-main`, y cámbiale el nombre a `olivo`.
4. Abre una terminal en `mi-web`, no dentro de `olivo/`, y ejecuta:

```
node olivo init
node olivo serve
```

Abre http://localhost:8080 y verás la web de ejemplo, que también explica cómo usar Olivo.

Olivo todavía no está en npm, así que de momento `npm install olivo` y `npx olivo` no funcionan.

## Modo de uso

Los comandos se ejecutan desde la carpeta de tu web:

| Comando | Qué hace |
| --- | --- |
| `node olivo init` | Crea la web de ejemplo. No pisa nada que ya exista |
| `node olivo serve` | Muestra la web en http://localhost:8080, con los borradores |
| `node olivo serve 3000` | Lo mismo, en otro puerto |
| `node olivo build` | Genera la web en `_dist/`, sin borradores |

Para escribir, deja `serve` en marcha, guarda tus cambios y recarga el navegador con F5.

### Estructura de una web

```
mi-web/
├── site.json      título, dirección y entradas por página
├── content/       tus textos, en Markdown
├── templates/     las plantillas, en JavaScript
├── public/        CSS, imágenes y demás, se copia tal cual
├── olivo/         Olivo, no hace falta tocarlo
└── _dist/         la web generada
```

### Una entrada

Este archivo, `content/blog/receta-de-pan.md`, se publica en `/blog/receta-de-pan/`:

```
---
title: Receta de pan
date: 2026-12-31
tags: cocina, pan
---

Mezcla la **harina** con el agua.
```

### Una plantilla

```js
export default ({ title, content }) => `
  <h1>${title}</h1>
  ${content}
`;
```

### Publicar

Pon la dirección de tu web en `url`, dentro de `site.json`, ejecuta `node olivo build` y sube lo que hay en `_dist/` a cualquier hosting. En servicios como Netlify, el comando es `node olivo build` y la carpeta de publicación, `_dist`.

La [guía](https://github.com/iturbides/olivo/blob/main/GUIA.md) explica todo lo demás: campos, plantillas, copias de seguridad, actualizaciones y errores habituales. También la tienes sin conexión en `olivo/GUIA.md`.

## Mantenimiento

Hay versiones nuevas por fallos graves, problemas de seguridad o cambios de Node.js que rompan Olivo. Están anotadas en [CHANGELOG.md](https://github.com/iturbides/olivo/blob/main/CHANGELOG.md).

Para saber si tu copia funciona con otra versión de Node.js, ejecuta esto desde tu web. Si acaba en "Todo bien", no tienes que actualizar nada:

```
node olivo/pruebas/probar.js
```

Si encuentras un fallo, [abre un aviso](https://github.com/iturbides/olivo/issues) con el mensaje de error y tu versión de Node.js.

## Desarrollar Olivo

Esto solo hace falta para cambiar el propio Olivo, no para hacer una web. Clona el repositorio y usa la web de `ejemplo/` para probar:

```
git clone https://github.com/iturbides/olivo.git
cd olivo/ejemplo
node ../olivo-global.js serve
```

Los cambios en `content/`, `templates/` y `public/` se ven al recargar. Si cambias `lib/`, para el servidor con Ctrl+C y arráncalo otra vez. Lo que cambies en `ejemplo/` es lo que recibirá quien ejecute `init`.

Antes de subir un cambio, ejecuta las pruebas desde la raíz del repositorio:

```
node pruebas/probar.js
```

## Licencia

[MIT](https://github.com/iturbides/olivo/blob/main/LICENSE). Olivo incluye una copia de [marked](https://github.com/markedjs/marked) 18.4.5, que convierte el Markdown, con [su propia licencia](https://github.com/iturbides/olivo/blob/main/vendor/marked-LICENSE.md).
