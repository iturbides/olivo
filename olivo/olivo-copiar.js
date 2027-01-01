#!/usr/bin/env node
'use strict';

// Lo que ejecuta "npx olivo": copia la carpeta olivo/ en la carpeta actual, y nada más.
// Desde ahí todo es igual que con la descarga de GitHub: node olivo init, serve y build.

const fs = require('fs');
const path = require('path');
const { version } = require('./package.json');
const { copiarOlivo } = require('./lib/iniciar.js');
const { describir } = require('./lib/generar.js');

const argumentos = process.argv.slice(2);

if (argumentos.length > 0) {
  console.error('Error: no he copiado nada, porque este comando va solo, sin "' + argumentos.join(' ') + '".\n' +
    'Para copiar Olivo en la carpeta actual: npx olivo\n' +
    'Para usar el que ya tienes en la web:   node olivo ' + argumentos.join(' '));
  process.exitCode = 1;
} else {
  try {
    copiarOlivo(process.cwd());
    const hayWeb = fs.existsSync('site.json');
    console.log('Olivo ' + version + ' ya está en ' + path.join(process.cwd(), 'olivo') + '\n\n' +
      (hayWeb ? '' : 'Ahora elige cómo empezar:\n' +
        '  node olivo init        crea una web de ejemplo\n' +
        '  node olivo init empty  crea una web vacía, con lo mínimo\n\n') +
      'Para ver la web:\n' +
      '  node olivo serve');
  } catch (error) {
    console.error(describir(error));
    process.exitCode = 1;
  }
}
