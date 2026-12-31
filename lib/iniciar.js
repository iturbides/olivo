'use strict';

// Crea la web de ejemplo (content, templates, public y site.json).
//   node olivo init              junto a la carpeta olivo/ que ya tienes
//   olivo-global init [carpeta]  y además copia Olivo dentro, en olivo/

const fs = require('fs');
const path = require('path');
const { listarArchivos, ErrorDeWeb } = require('./generar.js');

const OLIVO = path.join(__dirname, '..');
const PARTES = ['olivo.js', 'olivo-global.js', 'package.json', 'README.md', 'GUIA.md', 'LICENSE',
  'lib', 'vendor', 'ejemplo', 'pruebas'];

function iniciar(destino, { copiarOlivo }) {
  const copias = new Map(); // archivo de destino -> archivo de origen
  for (const archivo of listarArchivos(path.join(OLIVO, 'ejemplo'))) {
    if (archivo.startsWith('_dist/')) continue; // si se ha generado el ejemplo para probarlo
    copias.set(archivo, path.join(OLIVO, 'ejemplo', archivo));
  }
  if (copiarOlivo) {
    for (const parte of PARTES) {
      const origen = path.join(OLIVO, parte);
      if (!fs.statSync(origen).isDirectory()) copias.set('olivo/' + parte, origen);
      else for (const archivo of listarArchivos(origen)) {
        if (parte === 'ejemplo' && archivo.startsWith('_dist/')) continue;
        copias.set('olivo/' + parte + '/' + archivo, path.join(origen, archivo));
      }
    }
  }

  // No pisa nada: si algo ya existe, se detiene antes de escribir.
  const nombres = [...new Set([...copias.keys()].map((archivo) => archivo.split('/')[0]))];
  const existentes = nombres.filter((nombre) => fs.existsSync(path.join(destino, nombre)));
  if (existentes.length > 0) {
    throw new ErrorDeWeb('no he creado nada, porque en "' + destino + '" ya existe: ' + existentes.join(', ') + '.' +
      (existentes.join() === 'olivo' ? '\nPara crear la web junto a esa carpeta, ejecuta "node olivo init".' : ''));
  }
  for (const [archivo, origen] of copias) {
    const ruta = path.join(destino, archivo);
    fs.mkdirSync(path.dirname(ruta), { recursive: true });
    fs.writeFileSync(ruta, fs.readFileSync(origen));
  }
}

module.exports = { iniciar };
