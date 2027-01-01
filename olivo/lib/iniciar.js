'use strict';

// Las dos formas de crear archivos. Ninguna pisa nada.
//   iniciar       la web (content, templates, public y site.json): la de ejemplo
//                 o una vacía con lo mínimo (node olivo init [empty])
//   copiarOlivo   la carpeta olivo/, y nada más (npx olivo)

const fs = require('fs');
const path = require('path');
const { listarArchivos, ErrorDeWeb } = require('./generar.js');

const OLIVO = path.join(__dirname, '..');

// Las webs de ejemplo pueden tener un _dist, si se han generado para probarlas.
const esGenerado = (archivo) => /^((ejemplo|vacia)\/)?_dist\//.test(archivo);

function copiar(origen, destino) {
  for (const archivo of listarArchivos(origen)) {
    if (esGenerado(archivo)) continue;
    const ruta = path.join(destino, archivo);
    fs.mkdirSync(path.dirname(ruta), { recursive: true });
    fs.writeFileSync(ruta, fs.readFileSync(path.join(origen, archivo)));
  }
}

function iniciar(web, { vacia = false } = {}) {
  const modelo = path.join(OLIVO, vacia ? 'vacia' : 'ejemplo');
  const existentes = fs.readdirSync(modelo).filter((nombre) => nombre !== '_dist' && fs.existsSync(path.join(web, nombre)));
  if (existentes.length > 0) {
    throw new ErrorDeWeb('no he creado nada, porque en "' + web + '" ya existe: ' + existentes.join(', ') + '.');
  }
  copiar(modelo, web);
}

function copiarOlivo(carpeta) {
  const destino = path.join(carpeta, 'olivo');
  if (fs.existsSync(destino)) {
    throw new ErrorDeWeb('no he copiado nada, porque en "' + carpeta + '" ya existe olivo.\n' +
      'Para usar esa copia: node olivo serve\n' +
      'Para cambiarla por otra versión, borra antes la carpeta olivo.');
  }
  copiar(OLIVO, destino);
}

module.exports = { iniciar, copiarOlivo };
