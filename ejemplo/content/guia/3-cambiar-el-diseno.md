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

Olivo elige `page`, `post`, `list` o `tag` según el sitio de cada página. Las demás se piden con `template` en los datos de la página.

## El botón de modo claro y oscuro

La web empieza con el modo del sistema de cada visitante. El botón de la cabecera lo cambia, y el navegador recuerda la elección. Es el único JavaScript de la web.

Para quitarlo:

1. Borra `public/js/modo.js`.
2. En `templates/base.js`, borra la línea `<script src="/js/modo.js"></script>` y la que empieza por `<button class="modo"`.

La web seguirá adaptándose al modo del sistema.

## Más detalles

Dos entradas explican el resto: [Cambiar los colores](/blog/cambiar-los-colores/) y [Crear una plantilla](/blog/crear-una-plantilla/).
