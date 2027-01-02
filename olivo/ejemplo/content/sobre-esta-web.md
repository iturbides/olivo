---
title: Sobre esta web
description: Cómo está hecha la web de ejemplo de Olivo.
menu: 3
---

Esta es una página suelta: no pertenece al blog ni a la guía. Está en `content/sobre-esta-web.md` y sale en el menú porque sus datos llevan `menu: 3`.

## De qué se compone

| Carpeta | Contenido |
| --- | --- |
| `content/` | Los textos: la portada, el blog, la guía y esta página |
| `templates/` | Siete plantillas cortas, en JavaScript, y el archivo que enlaza los injertos |
| `public/` | Una hoja de estilos, los dibujos y un injerto: el botón de modo claro y oscuro |

El resultado es HTML y CSS, sin fuentes que descargar ni cookies. El único JavaScript es el del botón que cambia entre modo claro y oscuro: un archivo corto, `public/injertos/modo.inicio.js`. Sin él, la web funciona igual y sigue el modo del sistema de cada visitante. Si no lo quieres, [se quita en un momento](/guia/3-cambiar-el-diseno/).

## Por qué Olivo

Un olivo crece despacio, pide poco y puede vivir siglos. La idea es la misma: un generador pequeño, que viaja dentro de cada web y que no obliga a actualizar nada para seguir publicando.
