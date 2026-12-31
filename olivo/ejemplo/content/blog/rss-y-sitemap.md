---
title: RSS y sitemap
date: 2026-12-21
tags: publicar
description: Dos archivos que Olivo crea si sabe la dirección de tu web.
---

Al generar la web aparecen dos archivos más:

- `feed.xml` lleva las veinte últimas páginas con fecha. Con él se puede seguir tu web desde un lector de RSS.
- `sitemap.xml` es la lista de todas las páginas, para los buscadores.

Los dos necesitan direcciones completas, así que solo se crean si `site.json` tiene `url`:

```json
{
  "title": "Olivo",
  "url": "https://ejemplo.com"
}
```

Cambia `https://ejemplo.com` por tu dominio antes de publicar.
