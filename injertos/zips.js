'use strict';

// Hace el zip de cada injerto con los archivos sueltos de su carpeta. Después de
// cambiar un injerto, ejecuta esto desde la carpeta del repositorio:
//   node injertos/zips.js
// Dice qué zips no coincidían con sus archivos y los rehace. Los demás no los toca.

const fs = require('fs');
const path = require('path');

const leer = (...ruta) => fs.readFileSync(path.join(__dirname, ...ruta));
const esCarpeta = (ruta) => fs.statSync(path.join(__dirname, ruta)).isDirectory();

// Todos los archivos de una carpeta, en orden. Fuera quedan los zips, los
// ocultos y las copias que dejan algunos editores.
function listar(carpeta) {
  return fs.readdirSync(path.join(__dirname, carpeta)).sort()
    .filter((nombre) => !/^\.|~$|\.zip$/.test(nombre))
    .flatMap((nombre) => esCarpeta(`${carpeta}/${nombre}`) ? listar(`${carpeta}/${nombre}`) : [`${carpeta}/${nombre}`]);
}

// La suma de control que pide el formato zip.
function crc32(datos) {
  let suma = ~0;
  for (const byte of datos) {
    suma ^= byte;
    for (let n = 0; n < 8; n++) suma = (suma >>> 1) ^ (suma & 1 ? 0xedb88320 : 0);
  }
  return ~suma >>> 0;
}

// Un zip sin comprimir y con la fecha fija: así, con los mismos archivos sale
// siempre el mismo zip, y basta compararlo con el que hay.
function hacerZip(archivos) {
  const partes = [];
  const indice = [];
  let lugar = 0;
  for (const archivo of archivos) {
    const nombre = Buffer.from('injerto-' + archivo);
    const datos = leer(archivo);
    const ficha = Buffer.alloc(26);
    ficha.writeUInt16LE(20, 0); // versión del formato
    ficha.writeUInt16LE(0x0800, 2); // nombres en UTF-8
    ficha.writeUInt16LE(0x5c21, 8); // 1 de enero de 2026
    ficha.writeUInt32LE(crc32(datos), 10);
    ficha.writeUInt32LE(datos.length, 14);
    ficha.writeUInt32LE(datos.length, 18);
    ficha.writeUInt16LE(nombre.length, 22);
    partes.push(Buffer.from('PK\x03\x04'), ficha, nombre, datos);

    const final = Buffer.alloc(14);
    final.writeUInt32LE(lugar, 10);
    indice.push(Buffer.from('PK\x01\x02\x14\x00'), ficha, final, nombre);
    lugar += 30 + nombre.length + datos.length;
  }
  const cierre = Buffer.alloc(18);
  cierre.writeUInt16LE(archivos.length, 4);
  cierre.writeUInt16LE(archivos.length, 6);
  cierre.writeUInt32LE(Buffer.concat(indice).length, 8);
  cierre.writeUInt32LE(lugar, 12);
  return Buffer.concat([...partes, ...indice, Buffer.from('PK\x05\x06'), cierre]);
}

const instrucciones = leer('../olivo/IA.md').toString();
const avisos = [];
let rehechos = 0;

for (const injerto of fs.readdirSync(__dirname).filter(esCarpeta)) {
  const archivos = listar(injerto);
  const zip = `${injerto}/injerto-${injerto}.zip`;
  const nuevo = hacerZip(archivos);
  if (!fs.existsSync(path.join(__dirname, zip)) || !leer(zip).equals(nuevo)) {
    fs.writeFileSync(path.join(__dirname, zip), nuevo);
    console.log(`No coincidía y lo he rehecho: injertos/${zip}`);
    rehechos++;
  }
  // La IA solo encuentra los archivos que tienen su enlace en IA.md.
  for (const archivo of [...archivos, zip]) {
    if (!instrucciones.includes(`/main/injertos/${archivo}`)) avisos.push(`Falta en olivo/IA.md el enlace a injertos/${archivo}`);
  }
}

// La web de ejemplo lleva su propia copia del cambio de tema.
for (const archivo of ['modo.css', 'modo.inicio.js']) {
  if (!leer('tema/public/injertos', archivo).equals(leer('../olivo/ejemplo/public/injertos', archivo))) {
    avisos.push(`${archivo} no es igual en injertos/tema/ y en olivo/ejemplo/`);
  }
}

if (rehechos === 0) console.log('Todos los zips coinciden con sus archivos.');
if (avisos.length > 0) {
  console.log('\nRevisa esto:\n- ' + avisos.join('\n- '));
  process.exitCode = 1;
}
