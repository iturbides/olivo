#!/usr/bin/env node
'use strict';

// Es el único comando que instala npm:
//   olivo-global init [carpeta] [empty]   crea una web con su propia copia de Olivo
//   olivo-global build | serve            usa una sola copia de Olivo para varias webs
// Si la web ya lleva su copia, build y serve se detienen, para que nunca se
// genere con una versión que no le corresponde.

const fs = require('fs');
const path = require('path');
const { principal } = require('./lib/comandos.js');
const { iniciar } = require('./lib/iniciar.js');
const { describir } = require('./lib/generar.js');

const web = process.cwd();
const [orden, ...resto] = process.argv.slice(2);
const vacia = resto[resto.length - 1] === 'empty';
const carpeta = (vacia ? resto.slice(0, -1) : resto)[0];

if (orden === 'init') {
  try {
    iniciar(path.resolve(web, carpeta || '.'), { copiarOlivo: true, vacia });
    console.log('Tu web está lista, con su propia copia de Olivo. Ahora:\n' +
      (carpeta ? '  cd ' + carpeta + '\n' : '') + '  node olivo serve');
  } catch (error) {
    console.error(describir(error));
    process.exitCode = 1;
  }
} else if (fs.existsSync(path.join(web, 'olivo', 'olivo.js'))) {
  console.error('Error: esta web lleva su propia copia de Olivo. Usa "node olivo build" o "node olivo serve".');
  process.exitCode = 1;
} else {
  if (!orden) console.log('Para crear una web nueva: olivo-global init mi-web\n');
  principal(web, process.argv.slice(2), 'olivo-global');
}
