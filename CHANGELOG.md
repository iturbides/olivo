# Cambios

Olivo solo cambia cuando es imprescindible, así que esta lista debería crecer despacio.

## Próxima versión

Ya está en GitHub y llegará a npm con la próxima versión. El código que genera las webs no cambia.

- `olivo/IA.md` explica también cómo [crear una web desde cero con una IA](https://olivossg.netlify.app/guia/1-empezar/#ia), y cómo usar los injertos que ya existen.
- Los injertos para descargar están en la carpeta [injertos/](https://github.com/iturbides/olivo/tree/main/injertos) del repositorio. No forman parte de `olivo/`.

## 0.4.0

El botón de modo claro y oscuro de la web de ejemplo es ahora un [injerto](https://olivossg.netlify.app/injertos/): para quitarlo basta con borrar sus dos archivos de `public/injertos/`. Los colores siguen en `public/css/estilos.css`.

Los injertos que tienen que cargarse antes que la página acaban en `.inicio.js`. De eso se encarga `templates/injertos.js`.

Las instrucciones para convertir una web con una IA explican qué es un injerto, y le piden que separe así las funciones añadidas.

El código que genera las webs no cambia, así que no hace falta actualizar las que ya tengas. Para usar injertos `.inicio.js` en una de ellas, copia `olivo/ejemplo/templates/injertos.js` de esta versión en su carpeta `templates/`.

## 0.3.0

Las webs nuevas vienen preparadas para los [injertos](https://olivossg.netlify.app/injertos/): unos pocos archivos que copias en tu web y que añaden una función, como un buscador. `node olivo init` y `node olivo init empty` crean la carpeta `public/injertos/`, y lo que pongas en ella se enlaza solo.

El código que genera las webs no cambia, así que no hace falta actualizar las que ya tengas. Para usar injertos en una de ellas, basta con [añadir un archivo y dos líneas](https://olivossg.netlify.app/injertos/#preparar).

## 0.2.0

Olivo se puede instalar desde npm: `npx olivo` copia la carpeta `olivo/` en la carpeta actual. Las webs se generan igual que con la 0.1.0, así que no hace falta actualizar las que ya tengas.

`olivo-global` ya no tiene `init`. Para empezar una web, usa `npx olivo` y `node olivo init`.

## 0.1.0

Primera versión: páginas y colecciones en Markdown, borradores, etiquetas, paginación, plantillas en JavaScript, RSS, sitemap, servidor local, y dos formas de empezar: con una web de ejemplo o con una vacía.
