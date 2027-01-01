# Cambios

Olivo solo cambia cuando es imprescindible, así que esta lista debería crecer despacio.

## 0.3.0

Las webs nuevas vienen preparadas para los [injertos](https://olivossg.netlify.app/injertos/): unos pocos archivos que copias en tu web y que añaden una función, como un buscador. `node olivo init` y `node olivo init empty` crean la carpeta `public/injertos/`, y lo que pongas en ella se enlaza solo.

El código que genera las webs no cambia, así que no hace falta actualizar las que ya tengas. Para usar injertos en una de ellas, basta con [añadir un archivo y dos líneas](https://olivossg.netlify.app/injertos/#preparar).

## 0.2.0

Olivo se puede instalar desde npm: `npx olivo` copia la carpeta `olivo/` en la carpeta actual. Las webs se generan igual que con la 0.1.0, así que no hace falta actualizar las que ya tengas.

`olivo-global` ya no tiene `init`. Para empezar una web, usa `npx olivo` y `node olivo init`.

## 0.1.0

Primera versión: páginas y colecciones en Markdown, borradores, etiquetas, paginación, plantillas en JavaScript, RSS, sitemap, servidor local, y dos formas de empezar: con una web de ejemplo o con una vacía.
