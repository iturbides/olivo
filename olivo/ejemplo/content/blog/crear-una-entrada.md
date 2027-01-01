---
title: Crear una entrada
date: 2026-10-12
tags: contenido
description: Un archivo nuevo en content/blog y cuatro líneas de datos.
---

Crea un archivo en `content/blog/`, por ejemplo `mi-entrada.md`:

```
---
title: Mi entrada
date: 2026-12-31
tags: cocina, pan
description: Una frase para los listados y el RSS.
---

El texto, en **Markdown**.
```

Recarga el navegador y ahí está, en `/blog/mi-entrada/`. El nombre del archivo es la dirección, así que usa minúsculas y guiones.

## Los datos

Van entre dos líneas `---`, uno por línea. Solo `title` es obligatorio. La fecha se escribe siempre como año, mes y día, y ordena el blog de lo más nuevo a lo más antiguo.
