---
title: Listados y paginación
date: 2026-11-23
tags: organización
description: Qué pasa cuando el blog crece.
---

El listado del blog muestra cinco entradas por página. Al pasar de cinco, Olivo crea la segunda en `/blog/page/2/`, luego la tercera, y así las que hagan falta. Las etiquetas funcionan igual.

El número se cambia en `site.json` y vale para toda la web:

```json
{
  "title": "Olivo",
  "perPage": 5
}
```

Si no lo indicas, son diez.
