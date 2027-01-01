'use strict';

const { construir, describir } = require('./generar.js');
const { servir } = require('./servir.js');

async function principal(web, [orden, puerto = '8080'], comando) {
  try {
    if (orden === 'build') {
      const inicio = Date.now();
      const { total, avisos } = await construir(web);
      for (const aviso of avisos) console.warn('Aviso: ' + aviso);
      console.log('Listo: ' + total + ' archivos en _dist (' + (Date.now() - inicio) + ' ms)');
    } else if (orden === 'serve' && /^\d{1,5}$/.test(puerto) && Number(puerto) < 65536) {
      await servir(web, Number(puerto));
    } else {
      console.log('Uso:\n' + (comando === 'node olivo' ? '  node olivo init            crea una web de ejemplo\n  node olivo init empty      crea una web vacía, con lo mínimo para empezar\n' : '') + '  ' + comando + ' build           genera la web en _dist\n  ' +
        comando + ' serve [puerto]  la muestra en http://localhost:8080; recarga con F5 para ver los cambios');
      if (orden) process.exitCode = 1;
    }
  } catch (error) {
    console.error(describir(error));
    process.exitCode = 1;
  }
}

module.exports = { principal };
