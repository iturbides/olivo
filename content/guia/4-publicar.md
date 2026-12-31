---
title: 4. Publicar
description: Generar la web y subirla a un hosting.
template: guide
---

1. Comprueba que `url`, en `site.json`, es la dirección de tu web.
2. Ejecuta `node olivo build`.
3. Sube a tu hosting lo que hay dentro de `_dist/`.

Olivo borra y rehace `_dist/` en cada `build`, así que no guardes nada ahí. Los borradores se quedan fuera.

Si tu hosting genera la web por ti, indícale el comando `node olivo build` y la carpeta de salida `_dist`.

La web debe estar en la raíz de un dominio o de un subdominio. En una subcarpeta, como `ejemplo.com/web/`, los enlaces no funcionarían.
