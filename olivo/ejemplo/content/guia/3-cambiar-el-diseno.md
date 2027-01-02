---
title: 3. Cambiar el diseño
description: Dónde están los colores, el menú y las plantillas.
template: guide
---

El diseño está en dos sitios: los estilos, en `public/css/estilos.css`, y las plantillas, en `templates/`.

| Plantilla | Se usa para |
| --- | --- |
| `base.js` | La parte común: cabecera, menú y pie |
| `home.js` | La portada |
| `page.js` | Las páginas sueltas |
| `post.js` | Las páginas de una colección, como el blog |
| `guide.js` | Los pasos de esta guía |
| `list.js` | Los listados |
| `tag.js` | El listado de una etiqueta |

Olivo elige `page`, `post`, `list` o `tag` según el sitio de cada página. Las demás se piden con `template` en los datos de la página. El archivo `injertos.js` no es una plantilla: enlaza los injertos.

## El botón de modo claro y oscuro

La web empieza con el modo del sistema de cada visitante. El botón de la cabecera lo cambia, y el navegador recuerda la elección. Es el único JavaScript de la web.

El botón es un injerto: una función añadida que se puede quitar. Si no lo quieres, borra `modo.inicio.js` y `modo.css` de `public/injertos/`. La web seguirá adaptándose al modo del sistema, porque los colores claros y oscuros están en `public/css/estilos.css`.

## Añadir una función con un injerto

A un olivo no se le puede instalar un plugin, pero sí poner un injerto: unos pocos archivos que copias en tu web y que añaden una función. En la [web de Olivo](https://olivossg.netlify.app/injertos/) hay un buscador para descargar.

Copia sus archivos, cada uno en su carpeta, y recarga con F5. Los `.css` y `.js` que estén en `public/injertos/` se enlazan solos. Para quitar un injerto, borra sus archivos.

## Más detalles

Dos entradas explican el resto: [Cambiar los colores](/blog/cambiar-los-colores/) y [Crear una plantilla](/blog/crear-una-plantilla/).
