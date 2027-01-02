<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iturbides/olivo/main/logo/olivo-logo-oscuro.svg">
    <img src="https://raw.githubusercontent.com/iturbides/olivo/main/logo/olivo-logo.svg" alt="Olivo" width="300">
  </picture>
</p>

<p align="center"><strong>Generador de sitios estáticos</strong></p>

Olivo convierte archivos Markdown en una web lista para publicar. Es sencillo, no instala dependencias y está hecho para durar.

- [Ver la web de ejemplo](https://olivossg.netlify.app)
- [Leer la guía completa](https://github.com/iturbides/olivo/blob/main/olivo/GUIA.md)

## Por qué existe

Muchos generadores sacan versiones nuevas sin parar, y mantener una web al día acaba dando más trabajo que escribirla. Olivo va por otro camino:

- **Cada web lleva su propia copia.** Una web hecha hoy seguirá usando la misma versión dentro de diez años, aunque Olivo cambie.
- **No tiene dependencias.** Solo necesita Node.js. No hay `node_modules/`.
- **Solo se actualiza cuando es imprescindible.**

## Qué hace

- Páginas sueltas y colecciones, como un blog, una guía o un portfolio
- Etiquetas, paginación y borradores
- Direcciones limpias, RSS y sitemap
- Plantillas que son funciones de JavaScript
- Servidor local para ver los cambios al recargar
- Instrucciones para que una IA [cree tu web](#crear-una-web-con-una-ia) desde cero, o [convierta la que tienes](#convertir-una-web-con-una-ia), de HTML, 11ty, Jekyll o Hugo

No tiene plugins ni temas instalables, y no procesa imágenes, Sass ni JavaScript. Lo que eches en falta se puede añadir con un [injerto](#injertos).

## Instalación

Necesitas [Node.js](https://nodejs.org) 20 o posterior.

1. Crea una carpeta vacía para tu proyecto, por ejemplo `mi-web`, y abre una terminal en ella.
2. Ejecuta esto para copiar Olivo dentro, en la carpeta `olivo/`. Si te pregunta si quieres continuar, pulsa Intro:

```
npx olivo
```

3. Elige cómo empezar.

**Con una web de ejemplo**, lista para cambiar los textos y el diseño:

```
node olivo init
```

**Con una web vacía**, con lo mínimo para que funcione y sin diseño:

```
node olivo init empty
```

**A mano**, creando tú los archivos de la [estructura](#estructura-de-una-web).

En los tres casos, para ver la web:

```
node olivo serve
```

Abre http://localhost:8080. Desde este momento no necesitas conexión ni npm: Olivo va dentro de tu proyecto.

**Sin npm:** [descarga el repositorio](https://github.com/iturbides/olivo/archive/refs/heads/main.zip), descomprímelo y copia su carpeta `olivo` dentro de la de tu proyecto. Lo demás es igual.

## Crear una web con una IA

Puedes contarle a una IA, como ChatGPT o Claude, qué web quieres, y que la prepare ella. Crea una carpeta vacía, ejecuta en ella `npx olivo`, sin `init`, y dale este mensaje:

> Quiero una web nueva hecha con Olivo. Sigue las instrucciones de https://raw.githubusercontent.com/iturbides/olivo/main/olivo/IA.md, apartado «Si no hay web anterior». Empieza por hacerme las preguntas que necesites.

Si no puede abrir direcciones, guarda [ese archivo](https://raw.githubusercontent.com/iturbides/olivo/main/olivo/IA.md) y adjúntaselo. Te preguntará qué páginas, qué estilo y qué funciones quieres, y te devolverá `content/`, `templates/`, `public/` y `site.json`. Ponlos junto a la carpeta `olivo/` y ejecuta `node olivo serve`. Lo que no sepa, como un teléfono o un precio, lo marcará con la palabra `PENDIENTE`. Los pasos completos están en la [web de Olivo](https://olivossg.netlify.app/guia/1-empezar/#ia).

## Convertir una web con una IA

Si ya tienes una web en HTML, o hecha con 11ty, Jekyll o Hugo, no hace falta que la pases a mano. Olivo trae unas [instrucciones escritas para una IA](https://github.com/iturbides/olivo/blob/main/olivo/IA.md), como ChatGPT o Claude. Dale los archivos de tu web y este mensaje:

> Convierte esta web a Olivo siguiendo las instrucciones de https://raw.githubusercontent.com/iturbides/olivo/main/olivo/IA.md

Con 11ty, Jekyll y Hugo puedes darle la web ya generada, el proyecto original o, lo mejor, las dos cosas.

Te devolverá `content/`, `templates/`, `public/` y `site.json`, con las funciones añadidas, como un cambio de tema o un botón para volver arriba, separadas como [injertos](#injertos) cuando sea posible. Ponlos junto a la carpeta `olivo/`, ejecuta `node olivo serve` y compara el resultado con tu web, porque una IA puede equivocarse. La [guía](https://github.com/iturbides/olivo/blob/main/olivo/GUIA.md#convertir-una-web-con-una-ia) lo explica paso a paso.

Olivo no incluye ninguna IA ni la necesita para funcionar.

## Modo de uso

Los comandos se ejecutan desde la carpeta de tu web:

| Comando | Qué hace |
| --- | --- |
| `npx olivo` | Copia la carpeta `olivo/`. Si ya existe, no la toca |
| `node olivo init` | Crea una web de ejemplo. No pisa nada que ya exista |
| `node olivo init empty` | Crea una web vacía, con lo mínimo. Tampoco pisa nada |
| `node olivo serve` | Muestra la web en http://localhost:8080, con los borradores |
| `node olivo serve 3000` | Lo mismo, en otro puerto |
| `node olivo build` | Genera la web en `_dist/`, sin borradores |

Para escribir, deja `serve` en marcha, guarda tus cambios y recarga el navegador con F5.

### Estructura de una web

```
mi-web/
├── olivo/             Olivo, no hace falta tocarlo
├── site.json          título, dirección y entradas por página
├── content/           tus textos, en Markdown
│   └── index.md         la portada
├── templates/         las plantillas, en JavaScript
│   ├── package.json     { "type": "module" }
│   ├── page.js          páginas sueltas
│   ├── post.js          páginas de una colección, como un blog
│   ├── list.js          listado de una colección
│   ├── tag.js           listado de una etiqueta
│   └── injertos.js      enlaza los injertos
├── public/            CSS, imágenes y demás, se copia tal cual
│   └── injertos/        el CSS y el JavaScript de los injertos
└── _dist/             la web generada, la crea Olivo
```

Si la creas a mano, para empezar bastan `site.json`, `content/index.md`, `templates/package.json` y `templates/page.js`. Las otras plantillas hacen falta cuando uses colecciones o etiquetas, y `public/`, cuando tengas algo que poner. La guía trae el [contenido de cada archivo](https://github.com/iturbides/olivo/blob/main/olivo/GUIA.md#crear-los-archivos-a-mano).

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

### Injertos

A un olivo no se le puede instalar un plugin, pero sí poner un injerto: unos pocos archivos que copias en tu web. Son tuyos desde ese momento, no se actualizan solos y Olivo no depende de ellos.

**Un injerto añade una función a la web, no cambia sus plantillas y se puede quitar sin que la web deje de estar completa.** La web de ejemplo trae uno, el botón de modo claro y oscuro.

Su CSS y su JavaScript van en `public/injertos/`, y se enlazan solos en todas las páginas. Para quitar un injerto, borra sus archivos.

Hay [seis listos para descargar](https://github.com/iturbides/olivo/tree/main/injertos). En la [web de Olivo](https://olivossg.netlify.app/injertos/) están los pasos para ponerlos y para crear los tuyos.

### Publicar

Pon la dirección de tu web en `url`, dentro de `site.json`, ejecuta `node olivo build` y sube lo que hay en `_dist/` a cualquier hosting. En servicios como Netlify, el comando es `node olivo build` y la carpeta de publicación, `_dist`.

La [guía](https://github.com/iturbides/olivo/blob/main/olivo/GUIA.md) explica todo lo demás: campos, plantillas, copias de seguridad, actualizaciones y errores habituales. También la tienes sin conexión en `olivo/GUIA.md`.

## Mantenimiento

Hay versiones nuevas por fallos graves, problemas de seguridad o cambios de Node.js que rompan Olivo. Están anotadas en [CHANGELOG.md](https://github.com/iturbides/olivo/blob/main/CHANGELOG.md).

Para saber si tu copia funciona con otra versión de Node.js, ejecuta esto desde tu web. Si acaba en "Todo bien", no tienes que actualizar nada:

```
node olivo/pruebas/probar.js
```

Si encuentras un fallo, [abre un aviso](https://github.com/iturbides/olivo/issues) con el mensaje de error y tu versión de Node.js.

## Desarrollar Olivo

Esto solo hace falta para cambiar el propio Olivo, no para hacer una web. Clona el repositorio y usa la web de `olivo/ejemplo/` para probar:

```
git clone https://github.com/iturbides/olivo.git
cd olivo/olivo
npm start
```

`npm start` no instala nada, solo muestra esa web en http://localhost:8080. Los cambios en su `content/`, `templates/` y `public/` se ven al recargar. Si cambias `lib/`, para el servidor con Ctrl+C y arráncalo otra vez. `ejemplo/` es la web que crea `init`, y `vacia/`, la que crea `init empty`.

Antes de subir un cambio, ejecuta las pruebas en esa misma carpeta:

```
npm test
```

Los injertos para descargar están en la carpeta `injertos/` del repositorio. Si cambias alguno, [rehaz su zip](https://github.com/iturbides/olivo/tree/main/injertos#si-cambias-un-injerto).

## Siembra tu propio Olivo

El olivo es un árbol noble. Vive siglos, crece en suelos pobres y pide muy poco. Da aceitunas y aceite para la cocina, y sus hojas se usan desde antiguo en la medicina popular.

También es generoso: basta plantar una de sus ramas para que nazca otro árbol. Con ese mismo espíritu, te invitamos a ramificar este repositorio y sembrar tu propia versión de Olivo. Cámbiala, adáptala a tu tierra y compártela si quieres.

Para empezar, pulsa [Fork](https://github.com/iturbides/olivo/fork) en GitHub. La licencia MIT te lo permite: solo tienes que conservar el aviso de copyright.

## Licencia

[MIT](https://github.com/iturbides/olivo/blob/main/LICENSE). Olivo incluye una copia de [marked](https://github.com/markedjs/marked) 18.4.5, que convierte el Markdown, con [su propia licencia](https://github.com/iturbides/olivo/blob/main/olivo/vendor/marked-LICENSE.md).
