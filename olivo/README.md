# Olivo

**Generador de sitios estáticos**

Sencillo y hecho para durar. Convierte Markdown en una web, no instala dependencias y solo se actualiza cuando es imprescindible.

Hace páginas, blogs con etiquetas y paginación, RSS y sitemap. Las plantillas son funciones de JavaScript.

## Empezar

Necesita [Node.js](https://nodejs.org) 20 o posterior.

```
npx olivo init mi-web
cd mi-web
node olivo serve
```

Abre http://localhost:8080. Cuando cambies algo, guarda y recarga con F5. Para generar la web en `_dist/`, ejecuta `node olivo build`.

`init` copia Olivo dentro de tu web, en la carpeta `olivo/`. Desde ese momento no necesitas npm ni conexión, y esa web seguirá usando su versión aunque Olivo cambie.

Si ya tienes la carpeta `olivo/`, no necesitas npm: ejecuta `node olivo init` junto a ella y te crea la web de ejemplo.

**No uses `npm install olivo` dentro de una web.** Lo pondría en `node_modules/`, y ahí `node olivo build` no lo encuentra.

## Guía

Está en `olivo/GUIA.md`, dentro de cada web: estructura, comandos, plantillas, publicación, copias de seguridad y errores habituales.

## Licencia

MIT, en el archivo `LICENSE`. Incluye una copia de [marked](https://github.com/markedjs/marked) 18.4.5, con su licencia en `vendor/marked-LICENSE.md`.
