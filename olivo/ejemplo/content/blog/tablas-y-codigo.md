---
title: Tablas y código
date: 2026-11-02
tags: markdown
description: Dos cosas que Markdown también sabe hacer.
---

## Tablas

```
| Comando | Qué hace |
| --- | --- |
| `node olivo serve` | Muestra la web en tu ordenador |
| `node olivo build` | Genera la web en `_dist/` |
```

El resultado:

| Comando | Qué hace |
| --- | --- |
| `node olivo serve` | Muestra la web en tu ordenador |
| `node olivo build` | Genera la web en `_dist/` |

## Código

Una palabra va entre comillas invertidas: `` `así` ``. Un bloque va entre dos líneas con tres:

````
```js
console.log('Hola, Olivo');
```
````

Se muestra sin colores. Para tenerlos haría falta otra biblioteca, y esta web prefiere no depender de ninguna.
