'use strict';

// El generador: lee content/, templates/ y public/, y produce la web.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { marked } = require('../vendor/marked.js');

const ENTRADAS_EN_RSS = 20;

// Único punto de contacto con marked: si algún día se cambia, se cambia aquí.
function markdownAHtml(texto) {
  return marked.parse(texto);
}

// Errores de la web (no de Olivo): se muestran sin la traza interna.
class ErrorDeWeb extends Error {}

function describir(error) {
  return error instanceof ErrorDeWeb ? 'Error: ' + error.message : (error && error.stack) || String(error);
}

function escapar(texto) {
  return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Escapa todos los textos de un dato, para que las plantillas no tengan que hacerlo.
function escaparTodo(dato) {
  if (typeof dato === 'string') return escapar(dato);
  if (Array.isArray(dato)) return dato.map(escaparTodo);
  if (dato && typeof dato === 'object') {
    return Object.fromEntries(Object.entries(dato).map(([clave, valor]) => [clave, escaparTodo(valor)]));
  }
  return dato;
}

// ---------------------------------------------------------------- Lectura

const IGNORADOS = ['.DS_Store', 'Thumbs.db', '.git'];

// Rutas de todos los archivos, relativas a la raíz y separadas por "/".
function listarArchivos(raiz, relativa = '') {
  const archivos = [];
  for (const nombre of fs.readdirSync(path.join(raiz, relativa)).sort()) {
    if (IGNORADOS.includes(nombre)) continue;
    const ruta = relativa ? relativa + '/' + nombre : nombre;
    if (fs.statSync(path.join(raiz, ruta)).isDirectory()) archivos.push(...listarArchivos(raiz, ruta));
    else archivos.push(ruta);
  }
  return archivos;
}

function leerTexto(ruta) {
  return fs.readFileSync(ruta, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
}

function quitarComillas(texto) {
  const comillas = /^"(.*)"$|^'(.*)'$/.exec(texto);
  if (!comillas) return texto;
  return comillas[1] !== undefined ? comillas[1] : comillas[2];
}

function leerConfiguracion(web) {
  const ruta = path.join(web, 'site.json');
  if (!fs.existsSync(ruta) || !fs.existsSync(path.join(web, 'content'))) {
    throw new ErrorDeWeb('"' + web + '" no parece una web de Olivo: necesita site.json y la carpeta content.');
  }
  let config;
  try {
    config = JSON.parse(leerTexto(ruta));
  } catch (error) {
    throw new ErrorDeWeb('site.json no es un JSON válido: ' + error.message);
  }
  if (!config || typeof config.title !== 'string') throw new ErrorDeWeb('site.json: falta "title".');
  if (config.url !== undefined && !/^https?:\/\/[^\s/]+(\/\S*)?$/.test(config.url)) {
    throw new ErrorDeWeb('site.json: "url" debe ser una dirección completa, como "https://ejemplo.com".');
  }
  config = { perPage: 10, ...config };
  if (!Number.isInteger(config.perPage) || config.perPage < 1) {
    throw new ErrorDeWeb('site.json: "perPage" debe ser un número entero, 1 o más.');
  }
  if (config.url) config.url = config.url.replace(/\/+$/, '');
  return config;
}

// Separa los datos (líneas "campo: valor" entre dos "---") del texto.
// Se parece a YAML, pero no lo es, a propósito: los valores son siempre texto.
function separarDatos(texto, archivo) {
  const partes = /^---[ \t]*\n([\s\S]*?\n)?---[ \t]*(?:\n|$)/.exec(texto);
  if (!partes) throw new ErrorDeWeb(archivo + ': falta el bloque de datos entre "---" al principio.');

  const datos = {};
  for (const linea of (partes[1] || '').split('\n')) {
    if (linea.trim() === '' || linea.startsWith('#')) continue;
    const par = /^([\p{L}_][\p{L}\p{N}_-]*):(?:[ \t]+(.*))?$/u.exec(linea);
    if (!par) {
      throw new ErrorDeWeb(archivo + ': no entiendo esta línea de los datos: "' + linea +
        '". Cada línea debe ser "campo: valor", y las etiquetas van separadas por comas.');
    }
    if (Object.hasOwn(datos, par[1])) throw new ErrorDeWeb(archivo + ': "' + par[1] + '" está repetido.');
    datos[par[1]] = quitarComillas((par[2] || '').trim());
  }
  return { datos, texto: texto.slice(partes[0].length) };
}

// ---------------------------------------------------------------- Páginas

// Nombres que Olivo pasa a las plantillas y que una página no puede usar.
const RESERVADOS = ['content', 'site', 'pages', 'collections', 'allTags', 'items', 'pagination', '__proto__'];

function fechaValida(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;
  const fecha = new Date(texto + 'T00:00:00Z');
  return !isNaN(fecha) && fecha.toISOString().slice(0, 10) === texto;
}

function codificar(ruta) {
  return ruta.split('/').map(encodeURIComponent).join('/');
}

// blog/hola.md -> /blog/hola/      blog/index.md -> /blog/
function rutaPorDefecto(relativa) {
  const sinExtension = '/' + relativa.slice(0, -3).normalize('NFC');
  return sinExtension.endsWith('/index') ? sinExtension.slice(0, -5) : sinExtension + '/';
}

function comprobarRuta(ruta, archivo) {
  const tramos = ruta.split('/').slice(1);
  const ultimo = tramos[tramos.length - 1];
  if (!ruta.startsWith('/') || /[\\?#]/.test(ruta) || tramos.includes('..') || tramos.includes('.') ||
      tramos.slice(0, -1).includes('') || (ultimo !== '' && !ultimo.includes('.'))) {
    throw new ErrorDeWeb(archivo + ': la url "' + ruta +
      '" no es válida. Debe empezar por "/" y acabar en "/" o en un archivo, como "/404.html".');
  }
}

function leerEtiquetas(texto = '') {
  return texto.replace(/^\[(.*)\]$/, '$1').split(',')
    .map((nombre) => quitarComillas(nombre.trim())).filter(Boolean);
}

// "Cocina fácil" -> "cocina-facil". Quita los acentos, pero conserva la ñ.
function nombreEnUrl(etiqueta) {
  return etiqueta.toLowerCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
}

function leerPagina(web, relativa) {
  const archivo = 'content/' + relativa;
  const { datos, texto } = separarDatos(leerTexto(path.join(web, archivo)), archivo);

  if (!datos.title) throw new ErrorDeWeb(archivo + ': falta "title".');
  for (const nombre of RESERVADOS) {
    if (Object.hasOwn(datos, nombre)) throw new ErrorDeWeb(archivo + ': "' + nombre + '" es un nombre reservado, usa otro.');
  }
  if (datos.date !== undefined && !fechaValida(datos.date)) {
    throw new ErrorDeWeb(archivo + ': la fecha "' + datos.date + '" no es válida. Usa AAAA-MM-DD.');
  }
  if (!['true', 'false', undefined].includes(datos.draft)) {
    throw new ErrorDeWeb(archivo + ': "draft" debe ser true o false.');
  }
  const ruta = datos.url || rutaPorDefecto(relativa);
  comprobarRuta(ruta, archivo);

  const tramos = relativa.split('/');
  const carpeta = tramos.length > 1 ? tramos[0] : null;
  const esIndice = carpeta !== null && relativa === carpeta + '/index.md';
  const lista = datos.collection || (esIndice ? carpeta : null);
  const { template, collection, ...campos } = datos;
  return {
    archivo,
    ruta,
    coleccion: esIndice ? null : carpeta, // la colección a la que pertenece
    lista, // la colección que muestra, si es un listado
    plantilla: template || (lista ? 'list' : carpeta ? 'post' : 'page'),
    datos: { ...campos, draft: datos.draft === 'true', tags: leerEtiquetas(datos.tags), url: codificar(ruta) },
    html: markdownAHtml(texto),
  };
}

// Lo más reciente primero; lo que no tiene fecha, al final y por orden de url.
function ordenar(paginas) {
  return paginas.sort((a, b) => {
    const [fechaA, fechaB] = [a.datos.date || '', b.datos.date || ''];
    if (fechaA !== fechaB) return fechaA < fechaB ? 1 : -1;
    return a.ruta < b.ruta ? -1 : 1;
  });
}

// Agrupa las páginas por etiqueta: Map de nombre en la url -> { nombre, ruta, paginas }.
function agruparEtiquetas(paginas) {
  const etiquetas = new Map();
  for (const pagina of paginas) {
    for (const nombre of pagina.datos.tags) {
      const clave = nombreEnUrl(nombre);
      if (!clave) throw new ErrorDeWeb(pagina.archivo + ': la etiqueta "' + nombre + '" necesita alguna letra o número.');
      if (!etiquetas.has(clave)) etiquetas.set(clave, { nombre, ruta: '/tags/' + clave + '/', paginas: [] });
      const etiqueta = etiquetas.get(clave);
      if (etiqueta.nombre.toLowerCase() !== nombre.toLowerCase()) {
        throw new ErrorDeWeb(pagina.archivo + ': las etiquetas "' + nombre + '" y "' + etiqueta.nombre +
          '" tendrían la misma dirección (' + etiqueta.ruta + '). Escríbelas igual o cambia una.');
      }
      if (!etiqueta.paginas.includes(pagina)) etiqueta.paginas.push(pagina);
    }
  }
  return new Map([...etiquetas].sort(([a], [b]) => (a < b ? -1 : 1)));
}

// ---------------------------------------------------------------- Plantillas

function detalle(error, web) {
  // Solo las líneas de la traza que hablan de archivos de la web.
  const propias = String((error && error.stack) || error).split('\n').filter((linea) =>
    !/^\s+at /.test(linea) || linea.includes('/templates/') || linea.includes('\\templates\\'));
  return propias.join('\n').split(pathToFileURL(web).href + '/').join('').trim();
}

function crearCargador(web) {
  const cargadas = new Map();
  return async (nombre, archivo) => {
    if (cargadas.has(nombre)) return cargadas.get(nombre);
    const relativa = 'templates/' + nombre + '.js';
    const ruta = path.join(web, relativa);
    if (!/^[\p{L}\p{N}_-]+$/u.test(nombre) || !fs.existsSync(ruta)) {
      throw new ErrorDeWeb(archivo + ': no existe la plantilla ' + relativa + '.');
    }
    let modulo;
    try {
      modulo = await import(pathToFileURL(ruta).href);
    } catch (error) {
      throw new ErrorDeWeb('no se puede cargar ' + relativa + '.\n' + detalle(error, web));
    }
    if (typeof modulo.default !== 'function') {
      throw new ErrorDeWeb(relativa + ': debe exportar una función con "export default".');
    }
    cargadas.set(nombre, modulo.default);
    return modulo.default;
  };
}

// ---------------------------------------------------------------- RSS y sitemap

function crearRss(config, paginas) {
  const entradas = paginas.filter((p) => p.datos.date).slice(0, ENTRADAS_EN_RSS).map(({ datos }) => `
    <item>
      <title>${escapar(datos.title)}</title>
      <link>${escapar(config.url + datos.url)}</link>
      <guid>${escapar(config.url + datos.url)}</guid>
      <pubDate>${new Date(datos.date + 'T00:00:00Z').toUTCString()}</pubDate>${datos.description ? `
      <description>${escapar(datos.description)}</description>` : ''}
    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapar(config.title)}</title>
    <link>${escapar(config.url)}/</link>
    <description>${escapar(config.description || config.title)}</description>
    <atom:link href="${escapar(config.url)}/feed.xml" rel="self" type="application/rss+xml"/>${entradas.join('')}
  </channel>
</rss>
`;
}

function crearSitemap(config, urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapar(config.url + url)}</loc></url>`).join('\n')}
</urlset>
`;
}

// ---------------------------------------------------------------- Generación

// Genera la web en memoria: un Map de archivo de salida -> texto o { copiar: ruta }.
// Así, si algo falla, el _dist anterior queda intacto.
async function generar(web, { conBorradores = false } = {}) {
  const config = leerConfiguracion(web);
  const cargarPlantilla = crearCargador(web);
  const salida = new Map();
  const origen = new Map();
  const avisos = [];

  const guardar = (destino, valor, archivo) => {
    if (origen.has(destino)) {
      throw new ErrorDeWeb(archivo + ' y ' + origen.get(destino) + ' generan el mismo archivo: ' + destino);
    }
    origen.set(destino, archivo);
    salida.set(destino, valor);
  };

  if (fs.existsSync(path.join(web, 'public'))) {
    for (const archivo of listarArchivos(path.join(web, 'public'))) {
      guardar(archivo.normalize('NFC'), { copiar: path.join(web, 'public', archivo) }, 'public/' + archivo);
    }
  }

  // 1 y 2. Lee las páginas y convierte su Markdown.
  let paginas = [];
  for (const archivo of listarArchivos(path.join(web, 'content'))) {
    if (archivo.split('/').some((tramo) => tramo.startsWith('.'))) continue;
    if (!archivo.endsWith('.md')) {
      throw new ErrorDeWeb('content/' + archivo + ': en content solo van archivos .md. Pon los demás en public.');
    }
    paginas.push(leerPagina(web, archivo));
  }
  if (!conBorradores) paginas = paginas.filter((p) => !p.datos.draft);
  ordenar(paginas);

  // 3. Agrupa por carpeta y por etiqueta, y prepara lo que verán las plantillas.
  const etiquetas = agruparEtiquetas(paginas);
  const vista = new Map(paginas.map((pagina) => [pagina, {
    ...escaparTodo(pagina.datos),
    tags: [...new Set(pagina.datos.tags.map(nombreEnUrl))].map((clave) => ({
      name: escapar(etiquetas.get(clave).nombre), url: codificar(etiquetas.get(clave).ruta),
    })),
    content: pagina.html,
  }]));
  const collections = Object.create(null);
  for (const pagina of paginas) {
    if (pagina.lista && !collections[pagina.lista]) collections[pagina.lista] = [];
    if (!pagina.coleccion) continue;
    if (!collections[pagina.coleccion]) collections[pagina.coleccion] = [];
    collections[pagina.coleccion].push(vista.get(pagina));
  }
  const comun = {
    site: escaparTodo(config),
    pages: paginas.map((pagina) => vista.get(pagina)),
    collections,
    allTags: [...etiquetas.values()].map((e) => ({
      name: escapar(e.nombre), url: codificar(e.ruta), count: e.paginas.length,
    })),
  };

  // 4. Mete cada contenido en su plantilla.
  const urls = [];
  const pintar = async (nombre, archivo, ruta, datos) => {
    const plantilla = await cargarPlantilla(nombre, archivo);
    let html;
    try {
      html = await plantilla({ ...comun, ...datos });
    } catch (error) {
      throw new ErrorDeWeb('templates/' + nombre + '.js ha fallado al generar ' + archivo + '.\n' + detalle(error, web));
    }
    if (typeof html !== 'string') {
      throw new ErrorDeWeb('templates/' + nombre + '.js no ha devuelto texto al generar ' + archivo + '.');
    }
    guardar(ruta.slice(1) + (ruta.endsWith('/') ? 'index.html' : ''), html, archivo);
    if (ruta !== '/404.html') urls.push(codificar(ruta));
  };

  // Un listado son tantas páginas como hagan falta: /blog/, /blog/page/2/...
  const pintarListado = async (nombre, archivo, ruta, datos, items) => {
    const total = Math.max(1, Math.ceil(items.length / config.perPage));
    if (total > 1 && !ruta.endsWith('/')) {
      throw new ErrorDeWeb(archivo + ': la url de un listado debe acabar en "/".');
    }
    const rutaDe = (n) => (n === 1 ? ruta : ruta + 'page/' + n + '/');
    for (let n = 1; n <= total; n++) {
      await pintar(nombre, archivo, rutaDe(n), {
        ...datos,
        url: codificar(rutaDe(n)),
        items: items.slice((n - 1) * config.perPage, n * config.perPage),
        pagination: {
          number: n,
          total,
          newer: n > 1 ? codificar(rutaDe(n - 1)) : null,
          older: n < total ? codificar(rutaDe(n + 1)) : null,
        },
      });
    }
  };

  for (const pagina of paginas) {
    const { plantilla, archivo, ruta, lista } = pagina;
    if (lista) {
      if (!fs.existsSync(path.join(web, 'content', lista))) {
        throw new ErrorDeWeb(archivo + ': no existe la colección "' + lista + '" (carpeta content/' + lista + ').');
      }
      await pintarListado(plantilla, archivo, ruta, vista.get(pagina), collections[lista]);
    } else {
      await pintar(plantilla, archivo, ruta, vista.get(pagina));
    }
  }
  for (const { nombre, ruta, paginas: conEtiqueta } of etiquetas.values()) {
    await pintarListado('tag', 'la etiqueta "' + nombre + '"', ruta,
      { title: escapar(nombre), tags: [], content: '' }, conEtiqueta.map((p) => vista.get(p)));
  }

  // 5. RSS y sitemap: necesitan direcciones completas.
  if (config.url) {
    guardar('feed.xml', crearRss(config, paginas), 'el RSS');
    guardar('sitemap.xml', crearSitemap(config, urls.sort()), 'el sitemap');
  } else {
    avisos.push('site.json no tiene "url", así que no se han creado feed.xml ni sitemap.xml.');
  }
  return { salida, avisos };
}

async function construir(web) {
  const { salida, avisos } = await generar(web);
  const dist = path.join(web, '_dist');
  fs.mkdirSync(dist, { recursive: true });
  // Vacía _dist, salvo .git por si se publica desde ahí.
  for (const nombre of fs.readdirSync(dist)) {
    if (nombre !== '.git') fs.rmSync(path.join(dist, nombre), { recursive: true, force: true });
  }
  for (const [relativa, valor] of salida) {
    const destino = path.join(dist, relativa);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    if (typeof valor === 'string') fs.writeFileSync(destino, valor);
    else fs.copyFileSync(valor.copiar, destino);
  }
  return { total: salida.size, avisos };
}

module.exports = { generar, construir, describir, leerConfiguracion, listarArchivos, ErrorDeWeb, IGNORADOS };
