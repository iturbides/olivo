---
title: Guardar un borrador
date: 2026-11-09
tags: contenido
description: Escribir con calma sin publicar antes de tiempo.
---

Añade `draft: true` a los datos de una página:

```
---
title: Una idea a medias
draft: true
---
```

Con `node olivo serve` la verás en tu ordenador, marcada como borrador. Con `node olivo build` se queda fuera de la web, del RSS y del sitemap.

Este blog tiene uno, `content/blog/una-idea-a-medias.md`. Para publicarlo, borra la línea `draft: true`.
