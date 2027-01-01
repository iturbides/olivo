'use strict';

// El servidor local. En cada petición mira si algún archivo de la web ha
// cambiado y, si es así, la regenera antes de responder: basta con pulsar F5.
// Trabaja en memoria, no toca _dist, e incluye los borradores.

const fs = require('fs');
const http = require('http');
const path = require('path');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const { generar, describir, leerConfiguracion, ErrorDeWeb, IGNORADOS } = require('./generar.js');

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.pdf': 'application/pdf', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
};

// Resume el estado de la web: nombre, fecha y tamaño de cada archivo. Cambia
// al editar, añadir, borrar o renombrar.
function firmar(web) {
  const lineas = [];
  const recorrer = (carpeta, esRaiz) => {
    for (const nombre of fs.readdirSync(carpeta).sort()) {
      if (IGNORADOS.includes(nombre)) continue;
      if (esRaiz && ['_dist', 'olivo', 'node_modules'].includes(nombre)) continue;
      const ruta = path.join(carpeta, nombre);
      const estado = fs.statSync(ruta, { throwIfNoEntry: false });
      if (estado && estado.isDirectory()) recorrer(ruta, false);
      else lineas.push(ruta + '|' + (estado ? estado.mtimeMs + '|' + estado.size : ''));
    }
  };
  recorrer(web, true);
  return lineas.join('\n');
}

// Genera en un hilo aparte. Node guarda en memoria las plantillas ya cargadas;
// un hilo nuevo empieza de cero y ve siempre la última versión.
function generarEnHilo(web) {
  return new Promise((resolver) => {
    const hilo = new Worker(__filename, { workerData: { web } });
    hilo.once('message', resolver);
    hilo.once('error', (error) => resolver({ error: describir(error) }));
    hilo.once('exit', () => resolver({ error: 'Error: la generación se ha interrumpido.' }));
  });
}

function servir(web, puerto) {
  leerConfiguracion(web);
  let ultima = { firma: null };
  let enCurso = null;

  async function alDia() {
    for (let intento = 0; intento < 3; intento++) {
      const firma = firmar(web);
      if (firma === ultima.firma) break;
      if (!enCurso) {
        const inicio = Date.now();
        enCurso = generarEnHilo(web).then((resultado) => {
          ultima = { firma, ...resultado };
          enCurso = null;
          console.log(resultado.error || 'Regenerada en ' + (Date.now() - inicio) + ' ms');
        });
      }
      await enCurso;
    }
    return ultima;
  }

  async function responder(peticion, respuesta) {
    const enviar = (estado, tipo, cuerpo) => {
      respuesta.writeHead(estado, { 'Content-Type': tipo, 'Cache-Control': 'no-store' });
      respuesta.end(cuerpo);
    };
    const leer = (valor) => (typeof valor === 'string' ? valor : fs.readFileSync(valor.copiar));

    let ruta;
    try {
      ruta = decodeURIComponent(peticion.url.split('?')[0]).slice(1);
    } catch (error) {
      return enviar(400, TIPOS['.txt'], 'Dirección no válida');
    }
    const { salida, error } = await alDia();
    if (error) return enviar(500, TIPOS['.txt'], error);

    const archivo = ruta === '' || ruta.endsWith('/') ? ruta + 'index.html' : ruta;
    if (salida.has(archivo)) {
      return enviar(200, TIPOS[path.extname(archivo).toLowerCase()] || 'application/octet-stream', leer(salida.get(archivo)));
    }
    if (salida.has(ruta + '/index.html')) {
      respuesta.writeHead(302, { Location: '/' + ruta.split('/').map(encodeURIComponent).join('/') + '/' });
      return respuesta.end();
    }
    if (salida.has('404.html')) return enviar(404, TIPOS['.html'], leer(salida.get('404.html')));
    return enviar(404, TIPOS['.txt'], 'No existe /' + ruta);
  }

  const servidor = http.createServer((peticion, respuesta) => {
    responder(peticion, respuesta).catch((error) => {
      console.error(describir(error));
      if (!respuesta.headersSent) respuesta.writeHead(500, { 'Content-Type': TIPOS['.txt'] });
      respuesta.end(describir(error));
    });
  });
  return new Promise((resolver, rechazar) => {
    servidor.once('error', (error) => rechazar(error.code === 'EADDRINUSE'
      ? new ErrorDeWeb('El puerto ' + puerto + ' está ocupado. Prueba con otro, por ejemplo: serve 8081') : error));
    servidor.listen(puerto, 'localhost', () => {
      console.log('Tu web está en http://localhost:' + servidor.address().port + '. Recarga con F5 para ver los cambios. Ctrl+C para parar.');
      resolver(servidor);
    });
  });
}

if (isMainThread) {
  module.exports = { servir };
} else {
  generar(workerData.web, { conBorradores: true })
    .then(({ salida }) => parentPort.postMessage({ salida }))
    .catch((error) => parentPort.postMessage({ error: describir(error) }));
}
