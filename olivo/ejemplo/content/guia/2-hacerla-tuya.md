---
title: 2. Hacerla tuya
description: Vaciar los textos de ejemplo y poner los tuyos.
template: guide
---

El diseño no depende de estos textos. Puedes borrarlos todos y se mantiene.

1. Vacía la carpeta `content/`, pero no la borres.
2. Cambia `title`, `description` y `url` en `site.json`.
3. Crea `content/index.md`, que es la portada:

```
---
title: Hola, soy Ana
description: Escribo sobre plantas y cocina.
template: home
---

Bienvenida a mi web.
```

4. Si quieres un blog, crea `content/blog/index.md`:

```
---
title: Blog
menu: 1
---
```

5. Pon tu logo en `public/img/logo.svg` y `public/img/logo-oscuro.svg`, y tu icono en `public/favicon.svg`.

## El menú

Se hace solo. Sale en él cualquier página que tenga `menu` en sus datos, ordenada por ese número. Si borras la página, desaparece del menú.

## La portada

El recuadro lleva `title` en grande y, debajo, `description`. Para cambiar la frase, cambia esa línea en `content/index.md`.

Debajo del recuadro, con `template: home`, la portada muestra las tres últimas entradas de `content/blog/` y los pasos de `content/guia/`. Si una de esas carpetas no existe, esa parte no sale. Sin `template: home`, la portada es una página normal.
