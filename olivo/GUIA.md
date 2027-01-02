# Guía de Olivo

- [Empezar una web](#empezar-una-web)
- [Convertir una web con una IA](#convertir-una-web-con-una-ia)
- [Lo básico](#lo-básico)
- [Qué hay en la carpeta](#qué-hay-en-la-carpeta)
- [Procedimientos](#procedimientos)
- [Campos de una página](#campos-de-una-página)
- [Plantillas](#plantillas)
- [site.json](#sitejson)
- [Publicar](#publicar)
- [Guardar y actualizar](#guardar-y-actualizar)
- [Errores habituales](#errores-habituales)
- [Una sola copia para varias webs](#una-sola-copia-para-varias-webs)
- [Qué no hace](#qué-no-hace)

## Empezar una web

Necesitas Node.js 20 o posterior.

1. Crea una carpeta vacía para tu proyecto, por ejemplo `mi-web`, y abre una terminal en ella.
2. Ejecuta `npx olivo` para copiar Olivo dentro, en la carpeta `olivo/`. Si te pregunta si quieres continuar, pulsa Intro.
3. Ejecuta `node olivo init` para tener una web de ejemplo, o `node olivo init empty` para una vacía.
4. Ejecuta `node olivo serve` y abre http://localhost:8080.

`npx` viene con Node.js y solo hace falta para ese paso. Si no lo tienes o no quieres usarlo, [descarga el repositorio](https://github.com/iturbides/olivo/archive/refs/heads/main.zip) y copia su carpeta `olivo` dentro de `mi-web`. El resultado es el mismo.

Puedes dar a `mi-web` el nombre que quieras, pero la carpeta `olivo/` debe llamarse así.

Los dos `init` crean `content/`, `templates/`, `public/` y `site.json`. Si alguno de los cuatro ya existe, se detienen sin escribir nada, así que no pueden pisar tu trabajo.

- **La web de ejemplo** es también un manual: sus textos explican cómo se usa Olivo. Cuando quieras empezar la tuya, sigue [Cambiar el ejemplo por tu web](#cambiar-el-ejemplo-por-tu-web).
- **La web vacía** tiene una portada, las plantillas más cortas que funcionan y un CSS sin nada. Sirve para hacer tu propio diseño desde cero.

### Crear los archivos a mano

También puedes prescindir de `init`. Con estos cuatro archivos ya funciona:

`site.json`

```json
{ "title": "Mi web" }
```

`content/index.md`

```
---
title: Inicio
---

El texto de la portada.
```

`templates/package.json`

```json
{ "type": "module" }
```

`templates/page.js`

```js
export default ({ title, content }) => `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>${title}</title>
</head>
<body>
  ${content}
</body>
</html>`;
```

Cuando añadas una colección necesitarás `post.js` y `list.js`, y cuando uses etiquetas, `tag.js`. Están explicadas en [Plantillas](#plantillas). Si falta alguna, Olivo te dice cuál.

## Convertir una web con una IA

El archivo `olivo/IA.md` explica a una IA, como ChatGPT o Claude, cómo pasar una web a Olivo sin cambiar sus textos, su diseño ni sus direcciones. Sirve para webs en HTML y para webs hechas con [11ty, Jekyll o Hugo](#si-tu-web-está-hecha-con-11ty-jekyll-o-hugo).

1. Guarda una copia de tu web original.
2. Crea una carpeta para el proyecto, abre una terminal en ella y ejecuta `npx olivo`. No ejecutes `init`: los archivos los hará la IA.
3. Dale a la IA los archivos de tu web, es decir, los `.html`, el CSS y el JavaScript, y este mensaje:

   > Convierte esta web a Olivo siguiendo las instrucciones de https://raw.githubusercontent.com/iturbides/olivo/main/olivo/IA.md

   Si no puede abrir direcciones, adjúntale también `olivo/IA.md`.
4. Pon lo que te devuelva junto a la carpeta `olivo/`: `content/`, `templates/`, `public/` y `site.json`.
5. Copia a `public/` las imágenes y los demás archivos que te indique.
6. Ejecuta `node olivo serve`, abre http://localhost:8080 y compara cada página con la original. Si sale un error, cópiaselo entero a la IA.

Ten en cuenta que:

- La IA puede equivocarse. Revisa sobre todo que no falte texto y que funcionen los enlaces.
- Si tu web es grande, pídele que vaya por partes.
- Lo que necesita un servidor, como un buscador propio o un formulario con PHP, no se convierte.
- Las funciones añadidas, como un botón para cambiar de tema o para volver arriba, las deja como [injertos](#poner-un-injerto) cuando puede separarlas sin que cambie nada. Al final te dice cuáles lo son y cuáles no.
- Las direcciones como `/contacto.html` se conservan. Las que acaban en `.php` o llevan `?` no, y la IA debe darte la lista.

### Si tu web está hecha con 11ty, Jekyll o Hugo

Los pasos son los mismos. Solo cambia lo que le das a la IA en el paso 3, y hay dos opciones:

- **La web ya generada**, que es HTML normal: la carpeta `_site/` en 11ty y Jekyll, o `public/` en Hugo. Es lo más sencillo, y el aspecto se conserva. A cambio, la IA tiene que rehacer tus textos en Markdown a partir del HTML.
- **El proyecto original**, sin `node_modules/`. El resultado es mejor, porque tus textos ya están en Markdown y pasan casi tal cual. La IA traduce las plantillas y los datos de cada página. Si usas un tema, dale también sus archivos.

Lo mejor es darle las dos cosas: el proyecto para convertirlo y la web generada para comprobar que queda igual.

Olivo no tiene plugins. Lo que hacían los tuyos, como optimizar imágenes, colorear código o convertir Sass, queda como está en la web generada, pero no se repetirá con lo que escribas después.

## Lo básico

Los comandos se ejecutan desde la carpeta de tu web, la que contiene `olivo/`:

| Comando | Qué hace |
| --- | --- |
| `node olivo init` | Crea una web de ejemplo, si aún no hay ninguna |
| `node olivo init empty` | Crea una web vacía, con lo mínimo, si aún no hay ninguna |
| `node olivo serve` | Muestra la web en http://localhost:8080, con los borradores incluidos |
| `node olivo serve 3000` | Lo mismo, en otro puerto |
| `node olivo build` | Genera la web en `_dist/`, sin borradores |

Para trabajar, deja `serve` en marcha, guarda tus cambios y recarga el navegador con F5. También verás así los archivos nuevos y los borrados. Se para con Ctrl+C. `serve` no toca `_dist/`: antes de publicar, ejecuta `build`.

## Qué hay en la carpeta

Así queda con la web de ejemplo:

```
mi-web/
├── site.json          tuyo: título, dominio y entradas por página
├── content/           tuyo: los textos, en Markdown
│   ├── index.md         la portada
│   ├── sobre-esta-web.md  una página suelta
│   ├── blog/            una carpeta es una colección
│   │   ├── index.md       su listado
│   │   └── hola-olivo.md
│   └── guia/            otra colección
├── templates/         tuyo: las plantillas, en JavaScript
├── public/            tuyo: CSS, imágenes y demás, se copia tal cual
│   └── injertos/        el CSS y el JavaScript de los injertos
├── olivo/             de Olivo: no hace falta tocarlo
└── _dist/             generado: se borra y se rehace en cada build
```

No hay archivos de configuración ocultos, ni `node_modules/`, ni `package-lock.json`. Olivo no descarga nada: lo que necesita está en `olivo/`.

**Lo que no puede faltar:**

- `olivo/`, con ese nombre, porque es lo que ejecuta `node olivo`.
- `site.json`, con un `title`.
- `content/`. Solo admite archivos `.md`; las imágenes van en `public/`.
- `templates/`, con las plantillas que uses, y `templates/package.json`, que le dice a Node que las plantillas usan `import` y `export`.

`public/` es opcional.

**Nombres que debes evitar:** no pongas junto a la carpeta `olivo/` ningún archivo llamado `olivo.js` ni `olivo.json`. Node lo abriría en lugar de Olivo, y no pasaría nada al ejecutar el comando.

## Procedimientos

### Cambiar el ejemplo por tu web

El diseño no depende de los textos de ejemplo:

1. Vacía la carpeta `content/`, pero no la borres.
2. Cambia `title`, `description` y `url` en `site.json`.
3. Crea `content/index.md` con `title`, `description` y `template: home`. Los dos primeros son el nombre y la frase del recuadro de la portada. Debajo, esa plantilla muestra las últimas entradas de `content/blog/` y los pasos de `content/guia/`, si existen.
4. Si quieres un blog, crea `content/blog/index.md` con `title: Blog` y `menu: 1`.
5. Pon tu logo en `public/img/logo.svg` y `public/img/logo-oscuro.svg`, y tu icono en `public/favicon.svg`.

### Poner una página en el menú

Añade `menu: 1` a sus datos. El número es su lugar en el menú. Si borras la página, desaparece también de él. Esto lo hace la plantilla `base.js` del ejemplo, no Olivo: si escribes la tuya, el menú será como tú quieras.

### Quitar el botón de modo claro y oscuro

Es el único JavaScript de la web de ejemplo, y es un [injerto](#poner-un-injerto). Borra `modo.inicio.js` y `modo.css` de `public/injertos/`. La web seguirá adaptándose al modo del sistema de cada visitante, porque los colores claros y oscuros están en `public/css/estilos.css`.

### Crear una entrada

Crea `content/blog/mi-entrada.md`:

```
---
title: Mi entrada
date: 2026-12-31
tags: cocina, pan
description: Una frase para los listados y el RSS.
---

El texto, en **Markdown**.
```

Su dirección será `/blog/mi-entrada/`. Usa minúsculas y guiones en los nombres de archivo, porque se convierten en direcciones.

### Crear una página suelta

Crea `content/contacto.md`, solo con `title`. Su dirección será `/contacto/`. Para que salga en el menú, añade también `menu: 4`, o el número que le toque.

### Poner una imagen

Guárdala en `public/img/` y enlázala desde el texto, sin escribir `public`:

```
![Rama de olivo con tres aceitunas](/img/rama.svg)
```

### Dejar algo en borrador

Añade `draft: true` a sus datos. Lo verás con `serve`, pero `build` lo deja fuera. Para publicarlo, borra esa línea o pon `draft: false`.

### Usar etiquetas

Escríbelas en `tags`, separadas por comas. Cada una tiene su listado: `cocina` está en `/tags/cocina/`. Mayúsculas y minúsculas dan igual, pero los acentos no: `fácil` y `facil` darían la misma dirección, y Olivo te pedirá que las escribas igual.

### Crear una colección

Una colección es una carpeta dentro de `content/`. Para tener una de proyectos:

1. Crea `content/proyectos/index.md` con un `title`. Es el listado, en `/proyectos/`.
2. Añade dentro un archivo `.md` por proyecto.

Se ordena de la fecha más nueva a la más antigua. Lo que no tiene `date` va al final, por orden de dirección. Si hay más páginas de las que indica `perPage`, el listado se reparte en `/proyectos/page/2/` y siguientes. Las subcarpetas pertenecen a la misma colección.

### Hacer que la portada sea el blog

Pon `collection: blog` en los datos de `content/index.md`.

### Poner un injerto

A un olivo no se le puede instalar un plugin, pero sí poner un injerto: unos pocos archivos que copias en tu web. **Un injerto añade una función a la web, no cambia sus plantillas y se puede quitar sin que la web deje de estar completa.** El botón de modo claro y oscuro de la web de ejemplo es uno, y en la [web de Olivo](https://olivossg.netlify.app/injertos/) hay un buscador para descargar.

1. Copia los archivos del injerto en tu web, cada uno en su carpeta. Su CSS y su JavaScript van en `public/injertos/`. Si necesita una plantilla o una página, van en `templates/` y `content/`.
2. Recarga con F5. Todos los `.css` y `.js` de `public/injertos/` se enlazan solos en todas las páginas.

Para quitarlo, borra esos archivos. Para crear uno, basta con guardar ahí un `.css` o un `.js`. El JavaScript se ejecuta cuando la página ya se ha leído. Si tiene que hacerlo antes, como el del botón de modo, para que no se vea un destello con los otros colores, acaba su nombre en `.inicio.js`.

De enlazarlos se encarga `templates/injertos.js`, que viene en las dos webs que crea `init`. Si la tuya no lo tiene, porque la has hecho a mano o es antigua:

1. Copia `olivo/vacia/templates/injertos.js` en `templates/`.
2. Añade esta línea al principio de `templates/base.js`, o de la plantilla que tenga tu `<head>`:

```js
import injertos from './injertos.js';
```

3. Y esta otra justo encima de `</head>`:

```js
${injertos()}
```

### Crear una plantilla

Crea `templates/portada.js`. Esta muestra las tres últimas entradas del blog:

```js
import base from './base.js';

export default (page) => base({
  ...page,
  content: `
    ${page.content}
    <ul>
      ${page.collections.blog.slice(0, 3).map((item) => `
      <li><a href="${item.url}">${item.title}</a></li>`).join('')}
    </ul>`,
});
```

Para usarla, pon `template: portada` en los datos de una página.

### Fijar una dirección a mano

Añade `url: /otra/ruta/`. Sirve para conservar las direcciones de una web anterior. Debe empezar por `/` y acabar en `/` o en un nombre de archivo, como `/404.html`.

## Campos de una página

Van al principio del archivo, entre dos líneas `---`. Cada uno ocupa una línea, `campo: valor`, y siempre es texto. Se parece a YAML, pero no lo es: no admite listas en varias líneas.

| Campo | |
| --- | --- |
| `title` | El título. Es el único obligatorio |
| `date` | `AAAA-MM-DD`. Lo que tiene fecha sale en el RSS, que lleva las 20 últimas |
| `tags` | Etiquetas separadas por comas |
| `description` | Para los listados, el RSS y los buscadores |
| `draft` | `true` para que no se publique |
| `url` | Una dirección fijada a mano |
| `template` | Otra plantilla: `portada` es `templates/portada.js` |
| `collection` | Convierte la página en el listado de esa colección |

Puedes añadir otros campos y usarlos en las plantillas. Con `author: Ana`, la plantilla recibe `author`. `menu`, por ejemplo, es un campo de la web de ejemplo. No puedes usar `content`, `site`, `pages`, `collections`, `allTags`, `items` ni `pagination`, que son de Olivo.

## Plantillas

Una plantilla es una función que recibe los datos de la página y devuelve HTML:

```js
export default ({ title, content }) => `
  <h1>${title}</h1>
  ${content}
`;
```

Olivo elige la plantilla según el sitio de la página, salvo que indiques otra con `template`:

| Plantilla | Se usa para |
| --- | --- |
| `page.js` | Páginas sueltas |
| `post.js` | Páginas de una colección |
| `list.js` | El listado de una colección |
| `tag.js` | El listado de una etiqueta |

`base.js` no es obligatoria para Olivo: es la parte común que las demás importan. Tampoco lo es `injertos.js`, que enlaza los [injertos](#poner-un-injerto). La web de ejemplo trae además `home.js`, para la portada, y `guide.js`, para los pasos de la guía, que se piden con `template`.

Reciben los campos de la página y además:

| Dato | |
| --- | --- |
| `content` | El texto, ya en HTML |
| `url` | La dirección de la página |
| `tags` | Lista de `{ name, url }` |
| `site` | Lo que hay en `site.json` |
| `pages` | Todas las páginas de la web, en el mismo orden que las colecciones |
| `collections` | `collections.blog` es la lista de páginas del blog |
| `allTags` | Todas las etiquetas: `{ name, url, count }` |
| `items` | En los listados, las páginas que tocan |
| `pagination` | En los listados: `{ number, total, newer, older }`. Los dos últimos son direcciones, o `null` |

- Los campos llegan preparados para HTML (`&` ya es `&amp;`), así que no hay que escaparlos.
- Si un campo puede faltar, escribe `${description || ''}`. Si no, saldrá la palabra `undefined`.

## site.json

```json
{
  "title": "Mi web",
  "description": "Recetas y notas.",
  "url": "https://ejemplo.com",
  "language": "es",
  "perPage": 10
}
```

Solo `title` es obligatorio para Olivo, pero las plantillas de ejemplo usan también `description` y `language`. `url` es la dirección final de la web: sin ella no se crean `feed.xml` ni `sitemap.xml`. `perPage` es el número de entradas por página, 10 si no lo pones. Puedes añadir otros campos y leerlos como `site.loquesea`.

## Publicar

1. Comprueba que `url` en `site.json` es tu dominio.
2. Ejecuta `node olivo build`.
3. Sube lo que hay dentro de `_dist/` a tu hosting.

Si tu hosting genera la web por ti, el comando es `node olivo build` y la carpeta de salida, `_dist`.

La web debe estar en la raíz de un dominio o subdominio. En una subcarpeta, como `ejemplo.com/web/`, los enlaces no funcionarían.

## Guardar y actualizar

**Copia de seguridad.** Guarda la carpeta entera, incluida `olivo/`: con ella y Node podrás generar la web dentro de muchos años. Solo sobra `_dist/`.

**Con Git.** Crea un archivo `.gitignore` con esta línea, y sube todo lo demás:

```
_dist/
```

**Actualizar Olivo.** No hace falta hacerlo si todo va bien. Cuando quieras:

1. Guarda una copia de tu web.
2. Borra la carpeta `olivo/` de tu web.
3. Desde la carpeta de tu web, ejecuta `npx olivo@latest` para copiar la versión más reciente. También puedes copiar la carpeta `olivo` de la [descarga del repositorio](https://github.com/iturbides/olivo/archive/refs/heads/main.zip).
4. Ejecuta `node olivo build` y revisa la web.

Tus textos, plantillas y `site.json` no se tocan.

**Cambiar de versión de Node.** Ejecuta `node olivo/pruebas/probar.js`. Genera una web de prueba y la compara con el resultado guardado. Si acaba en "Todo bien", no hay nada que actualizar.

## Errores habituales

Olivo dice qué archivo falla. Si un `build` falla al leer tus archivos o tus plantillas, el `_dist/` anterior se queda como estaba.

| Mensaje | Qué hacer |
| --- | --- |
| `Cannot find module '.../olivo'` | No estás en la carpeta de tu web, y entonces entra en ella con `cd`, o falta la carpeta `olivo/`, y entonces ejecuta `npx olivo` |
| `no he copiado nada, porque ... ya existe olivo` | La carpeta ya tiene Olivo. Sigue con `node olivo serve`, o mira [cómo actualizarlo](#guardar-y-actualizar) |
| No sale nada al ejecutar el comando | Hay un `olivo.json` o un `olivo.js` junto a la carpeta `olivo/`. Cámbiale el nombre |
| `no he creado nada, porque ... ya existe` | `init` no pisa lo que hay. Borra o mueve lo que indica, si no lo necesitas |
| `no entiendo "init ..."` | Detrás de `init` solo puede ir `empty` |
| `falta el bloque de datos` | El archivo debe empezar por `---`, sin nada delante |
| `falta "title"` | Añade `title` a los datos |
| `no entiendo esta línea de los datos` | Cada línea debe ser `campo: valor`, con un espacio tras los dos puntos |
| `la fecha ... no es válida` | Escríbela como `2026-12-31` |
| `en content solo van archivos .md` | Mueve ese archivo a `public/` |
| `generan el mismo archivo` | Dos páginas tienen la misma dirección. Cambia el nombre o la `url` de una |
| `tendrían la misma dirección` | Dos etiquetas se diferencian solo en acentos o signos. Escríbelas igual |
| `no existe la plantilla` | Crea ese archivo en `templates/` o corrige `template` |
| `ha fallado al generar` | Hay un error en esa plantilla. Debajo sale el motivo y la línea |
| `El puerto 8080 está ocupado` | Usa otro: `node olivo serve 8081` |
| `site.json no es un JSON válido` | Suele ser una coma de más o de menos, o unas comillas sin cerrar |
| `no tiene "url"` | Es un aviso: la web se genera, pero sin RSS ni sitemap |

Si ves la palabra `undefined` en la web, una plantilla usa un campo que esa página no tiene.

## Una sola copia para varias webs

Lo normal es que cada web lleve su copia. Si prefieres compartir una, borra la carpeta `olivo/` de esas webs y guarda una en un sitio fijo de tu ordenador. Desde la carpeta de cada web, ejecuta:

```
node /ruta/a/olivo/olivo-global.js build
node /ruta/a/olivo/olivo-global.js serve
```

El comando es distinto a propósito, y se detiene si la web tiene su propia carpeta `olivo/`. Con la copia compartida, actualizar Olivo afecta a todas las webs que la usan.

## Qué no hace

Plugins, temas instalables, procesado de imágenes, Sass ni empaquetado de JavaScript. Tampoco recarga el navegador solo. Cada función de más habría que mantenerla durante años. Lo que eches en falta se puede añadir a tu web con un [injerto](#poner-un-injerto).
