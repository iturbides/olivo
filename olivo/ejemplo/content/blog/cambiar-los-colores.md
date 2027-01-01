---
title: Cambiar los colores
date: 2026-12-14
tags: aspecto
description: Seis colores, cada uno con su versión clara y su versión oscura.
---

Los colores están al principio de `public/css/estilos.css`:

```css
:root {
  color-scheme: light;
  --fondo: #fcfdf8;
  --texto: #23271a;
  --suave: #5f6750;
  --linea: #d8dec6;
  --acento: #55692a;
  --relleno: #eef2e0;
}
```

Esos son los del modo claro. Cambia `--acento` y cambiarán los enlaces, el menú y las etiquetas.

Justo debajo están los mismos seis para el modo oscuro. Van escritos dos veces: una para cuando se elige con el botón de la cabecera y otra para cuando el sistema del visitante ya está en oscuro. Si cambias uno, cámbialo en los dos sitios. Es un poco más largo, pero funciona también en navegadores con años.

El recuadro de la portada lleva sus colores aparte, en `.portada`, porque es oscuro en los dos modos.

Es CSS normal, sin nada que compilar: guarda, recarga y ya lo ves.
