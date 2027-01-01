# Olivo

**Generador de sitios estáticos.** Convierte archivos Markdown en una web lista para publicar. Es sencillo, no instala dependencias y está hecho para durar.

Necesitas [Node.js](https://nodejs.org) 20 o posterior. Crea una carpeta vacía para tu web, abre una terminal en ella y ejecuta:

```
npx olivo
```

Eso copia Olivo dentro de tu proyecto, en la carpeta `olivo/`, y nada más. Desde ahí ya no necesitas npm ni conexión:

| Comando | Qué hace |
| --- | --- |
| `node olivo init` | Crea una web de ejemplo |
| `node olivo init empty` | Crea una web vacía, con lo mínimo |
| `node olivo serve` | Muestra la web en http://localhost:8080 |
| `node olivo build` | Genera la web en `_dist/` |

Cada web lleva su propia copia, así que seguirá usando la misma versión aunque Olivo cambie.

- [Web de Olivo](https://olivossg.netlify.app)
- [Guía completa](https://github.com/iturbides/olivo/blob/main/olivo/GUIA.md), también en `olivo/GUIA.md`
- [Código y cambios de cada versión](https://github.com/iturbides/olivo)

Licencia MIT. Incluye una copia de [marked](https://github.com/markedjs/marked), con su propia licencia.
