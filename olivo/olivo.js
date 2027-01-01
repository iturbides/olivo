'use strict';

// Comando local: node olivo init [empty] | node olivo serve [puerto] | node olivo build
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
    if (resto.length > 0 && resto.join() !== 'empty') {
      throw new ErrorDeWeb('no entiendo "init ' + resto.join(' ') + '". Usa una de estas dos:\n' +
        '  node olivo init        crea una web de ejemplo en la carpeta actual\n' +
        '  node olivo init empty  crea una web vacía, con lo mínimo para empezar');
    }
    iniciar(web, { copiarOlivo: false, vacia: resto.length > 0 });
    console.log('Tu web está lista. Para verla: node olivo serve');
  } catch (error) {
    console.error(describir(error));
    process.exitCode = 1;
  }
} else if (esLaCopiaDeEstaWeb) {
  const vacia = !['site.json', 'content', 'templates', 'public'].some((nombre) => fs.existsSync(path.join(web, nombre)));
  if (vacia) console.log('Aquí todavía no hay ninguna web. Para crearla:\n' +
    '  node olivo init        una web de ejemplo\n  node olivo init empty  una web vacía, con lo mínimo para empezar\n');
  principal(web, process.argv.slice(2), 'node olivo');
} else {
  console.error('Error: esta copia de Olivo no es la de la carpeta actual (' + web + ').\n' +
    'Entra en la carpeta de la web y ejecuta "node olivo build".\n' +
    'Para usar una sola copia con varias webs está el comando "olivo-global".');
  process.exitCode = 1;
}
