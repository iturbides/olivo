'use strict';

// Comando local: node olivo init | node olivo serve [puerto] | node olivo build
// Se ejecuta desde la carpeta de la web, que lleva dentro su copia de Olivo.

const fs = require('fs');
const path = require('path');
const { principal } = require('./lib/comandos.js');
const { iniciar } = require('./lib/iniciar.js');
const { describir, ErrorDeWeb } = require('./lib/generar.js');

const web = process.cwd();
const esLaCopiaDeEstaWeb = path.dirname(fs.realpathSync(__dirname)) === fs.realpathSync(web);

const [orden, ...resto] = process.argv.slice(2);

if (esLaCopiaDeEstaWeb && orden === 'init') {
  try {
    if (resto.length > 0) throw new ErrorDeWeb('"node olivo init" no lleva nada detrás: crea la web en la carpeta actual.');
    iniciar(web, { copiarOlivo: false });
    console.log('Tu web está lista. Para verla: node olivo serve');
  } catch (error) {
    console.error(describir(error));
    process.exitCode = 1;
  }
} else if (esLaCopiaDeEstaWeb) {
  const vacia = !['site.json', 'content', 'templates', 'public'].some((nombre) => fs.existsSync(path.join(web, nombre)));
  if (vacia) console.log('Aquí todavía no hay ninguna web. Para crear una de ejemplo: node olivo init\n');
  principal(web, process.argv.slice(2), 'node olivo');
} else {
  console.error('Error: esta copia de Olivo no es la de la carpeta actual (' + web + ').\n' +
    'Entra en la carpeta de la web y ejecuta "node olivo build".\n' +
    'Para usar una sola copia con varias webs está el comando "olivo-global".');
  process.exitCode = 1;
}
