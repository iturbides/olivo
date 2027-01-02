# Injertos

Un injerto son unos pocos archivos que copias en tu web para añadirle una función. Son tuyos desde ese momento y se quitan borrándolos. En la [web de Olivo](https://olivossg.netlify.app/injertos/) se explica qué son, cómo ponerlos y cómo crear los tuyos.

| Injerto | Qué hace | |
| --- | --- | --- |
| [Buscador](buscador/) | Encuentra páginas y preguntas de toda la web mientras escribes. Trae su propia página | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/buscador/injerto-buscador.zip) |
| [Cambio de tema](tema/) | El botón de claro y oscuro de la cabecera. Las webs de `init` ya lo traen | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/tema/injerto-tema.zip) |
| [Índice de contenidos](indice/) | En las páginas largas, una lista para saltar a cada apartado | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/indice/injerto-indice.zip) |
| [Ampliar imágenes](ampliar/) | Al pulsar una foto, se ve en grande sobre la página | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/ampliar/injerto-ampliar.zip) |
| [Copiar código](copiar/) | Pone en cada bloque de código un botón para copiarlo entero | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/copiar/injerto-copiar.zip) |
| [Volver arriba](arriba/) | Un botón que aparece al bajar y te devuelve al comienzo | [Descargar](https://raw.githubusercontent.com/iturbides/olivo/main/injertos/arriba/injerto-arriba.zip) |

En cada carpeta están los archivos sueltos y un zip con esos mismos archivos. El zip es para las personas, y los sueltos, para verlos o para que los lea una IA. Cada injerto trae un `LEEME` con los pasos y los ajustes.

## Si cambias un injerto

Cambia los archivos sueltos, nunca el zip. Después, desde la carpeta del repositorio, ejecuta:

```
node injertos/zips.js
```

Dice qué zips no coincidían con sus archivos y los rehace. Avisa también si a `olivo/IA.md` le falta el enlace a algún archivo, y si el cambio de tema no es igual que el de la web de ejemplo, que lleva su propia copia en `olivo/ejemplo/public/injertos/`.

La web de Olivo usa el buscador y el cambio de tema. Si cambias uno de los dos, copia allí también los archivos.
