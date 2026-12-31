---
title: Crear una plantilla
date: 2026-12-07
tags: aspecto
description: Una función de JavaScript que recibe datos y devuelve HTML.
---

Una plantilla es una función. Recibe los datos de la página y devuelve HTML:

```js
import base from './base.js';

export default (page) => base({
  ...page,
  content: `
    <p>Una receta de ${page.author || 'autor desconocido'}</p>
    ${page.content}`,
});
```

Guárdala como `templates/receta.js` y pídela en los datos de una página:

```
---
title: Pan de pueblo
template: receta
author: Ana
---
```

`author` no es un campo de Olivo. Puedes inventar los que quieras y usarlos en tus plantillas.

Si te equivocas, el mensaje de error dice qué plantilla falla y con qué página.
