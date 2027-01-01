#!/usr/bin/env node
'use strict';

// Usa una sola copia de Olivo para varias webs: olivo-global build | serve [puerto]
// Si la web ya lleva su copia, se detiene, para que nunca se genere con una
// versión que no le corresponde.

const fs = require('fs');
const path = require('path');
const { principal } = require('./lib/comandos.js');

const web = process.cwd();

if (fs.existsSync(path.join(web, 'olivo', 'olivo.js'))) {
  console.error('Error: esta web lleva su propia copia de Olivo. Usa "node olivo build" o "node olivo serve".');
  process.exitCode = 1;
} else {
  principal(web, process.argv.slice(2), 'olivo-global');
}
