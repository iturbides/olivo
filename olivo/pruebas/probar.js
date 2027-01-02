'use strict';

// Comprueba que Olivo sigue generando exactamente lo mismo que el primer día.
//   node olivo/pruebas/probar.js            compara con pruebas/esperado
//   node olivo/pruebas/probar.js --guardar  acepta el resultado actual como el bueno

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { generar, construir, listarArchivos } = require('../lib/generar.js');
const { servir } = require('../lib/servir.js');
const { iniciar, copiarOlivo } = require('../lib/iniciar.js');

const esperado = path.join(__dirname, 'esperado');

function copiar(origen, destino) {
  for (const archivo of listarArchivos(origen)) {
    fs.mkdirSync(path.dirname(path.join(destino, archivo)), { recursive: true });
    fs.copyFileSync(path.join(origen, archivo), path.join(destino, archivo));
  }
}

function leer(raiz) {
  return Object.fromEntries(listarArchivos(raiz).map((archivo) =>
    [archivo, fs.readFileSync(path.join(raiz, archivo), 'utf8').replace(/\r\n/g, '\n')]));
}

// Todos los enlaces internos de una web generada llevan a algún archivo.
function comprobarEnlaces(salida) {
  for (const [archivo, html] of salida) {
    if (!archivo.endsWith('.html')) continue;
    for (const [, ruta] of html.matchAll(/ (?:href|src|srcset)="\/([^"]*)"/g)) {
      const destino = decodeURIComponent(ruta);
      assert(salida.has(destino === '' || destino.endsWith('/') ? destino + 'index.html' : destino),
        archivo + ' enlaza a /' + destino + ', que no existe');
    }
  }
}

async function probar(temporal) {
  const web = path.join(temporal, 'web');
  const dist = path.join(web, '_dist');
  const escribir = (archivo, texto) => fs.writeFileSync(path.join(web, archivo), texto);
  copiar(path.join(__dirname, 'web'), web);
  await construir(web);

  if (process.argv.includes('--guardar')) {
    fs.rmSync(esperado, { recursive: true, force: true });
    copiar(dist, esperado);
    console.log('Guardado en pruebas/esperado. Revisa las diferencias antes de darlas por buenas.');
  }
  assert.deepStrictEqual(leer(dist), leer(esperado));

  // Los borradores solo se ven en el servidor local.
  assert(!(await generar(web)).salida.has('notas/secreta/index.html'));
  assert((await generar(web, { conBorradores: true })).salida.has('notas/secreta/index.html'));

  // Los nombres con ñ y acentos (aquí, y no en pruebas/web, para que los
  // archivos que se reparten solo tengan nombres sencillos).
  escribir('content/notas/mañana.md', '---\ntitle: x\ntags: Año Nuevo\n---\n');
  const { salida } = await generar(web);
  assert(salida.has('notas/mañana/index.html') && salida.has('tags/año-nuevo/index.html'));
  assert.match(salida.get('sitemap.xml'), /notas\/ma%C3%B1ana\//);
  fs.rmSync(path.join(web, 'content/notas/mañana.md'));

  // Cada error dice qué archivo falla y deja intacto el _dist anterior.
  const casos = [
    ['sin datos', /mala\.md: falta el bloque/],
    ['---\ndate: 2026-01-01\n---\n', /mala\.md: falta "title"/],
    ['---\ntitle: x\ndate: 2026-02-30\n---\n', /mala\.md: la fecha/],
    ['---\ntitle: x\ntags:\n  - lista\n---\n', /mala\.md: no entiendo esta línea/],
    ['---\ntitle: x\nurl: /../../fuera/\n---\n', /mala\.md: la url/],
    ['---\ntitle: x\nurl: /\n---\n', /generan el mismo archivo/],
    ['---\ntitle: x\nurl: /robots.txt\n---\n', /generan el mismo archivo/],
    ['---\ntitle: x\ntemplate: nada\n---\n', /mala\.md: no existe la plantilla/],
    ['---\ntitle: x\ncollection: nada\n---\n', /mala\.md: no existe la colección/],
    ['---\ntitle: x\ndraft: quizá\n---\n', /mala\.md: "draft"/],
    ['---\ntitle: x\ncontent: y\n---\n', /mala\.md: "content" es un nombre reservado/],
    ['---\ntitle: x\ntags: cocina-facil\n---\n', /misma dirección/],
    ['---\ntitle: x\ntemplate: rota\n---\n', /templates\/rota\.js ha fallado al generar content\/mala\.md/],
  ];
  escribir('templates/rota.js', 'export default () => noExiste;');
  for (const [texto, mensaje] of casos) {
    escribir('content/mala.md', texto);
    await assert.rejects(construir(web), mensaje);
  }
  assert.deepStrictEqual(leer(dist), leer(esperado));
  fs.rmSync(path.join(web, 'content/mala.md'));

  // init crea una web que funciona, y no escribe nada si algo ya existe.
  const nueva = path.join(temporal, 'nueva');
  iniciar(nueva);
  assert.deepStrictEqual(fs.readdirSync(nueva).sort(), ['content', 'public', 'site.json', 'templates']);
  await construir(nueva);
  comprobarEnlaces((await generar(nueva)).salida);
  comprobarEnlaces((await generar(nueva, { conBorradores: true })).salida);

  // Un injerto se enlaza solo al copiarlo en public/injertos, y deja de estarlo al borrarlo.
  const comprobarInjertos = async (raiz) => {
    const carpeta = path.join(raiz, 'public/injertos');
    const portada = async () => (await generar(raiz)).salida.get('index.html');
    const antes = await portada();
    assert.doesNotMatch(antes, /\/injertos\//);
    fs.writeFileSync(path.join(carpeta, 'prueba.css'), '');
    fs.writeFileSync(path.join(carpeta, 'prueba.js'), '');
    fs.writeFileSync(path.join(carpeta, 'prueba.inicio.js'), '');
    const con = await portada();
    assert.match(con, /<link rel="stylesheet" href="\/injertos\/prueba\.css">/);
    assert.match(con, /<script src="\/injertos\/prueba\.js" defer><\/script>/);
    assert.match(con, /<script src="\/injertos\/prueba\.inicio\.js"><\/script>/);
    fs.rmSync(carpeta, { recursive: true });
    assert.strictEqual(await portada(), antes);
  };

  // El botón de modo del ejemplo es un injerto: al borrar sus archivos no queda rastro de él.
  const conModo = (await generar(nueva)).salida.get('index.html');
  assert.match(conModo, /<script src="\/injertos\/modo\.inicio\.js"><\/script>/);
  assert.match(conModo, /<link rel="stylesheet" href="\/injertos\/modo\.css">/);
  fs.rmSync(path.join(nueva, 'public/injertos/modo.inicio.js'));
  fs.rmSync(path.join(nueva, 'public/injertos/modo.css'));
  await comprobarInjertos(nueva);

  // injertos.js es el mismo en las dos webs y en las instrucciones para la IA.
  const texto = (archivo) => fs.readFileSync(path.join(__dirname, '..', archivo), 'utf8').replace(/\r\n/g, '\n');
  assert.strictEqual(texto('vacia/templates/injertos.js'), texto('ejemplo/templates/injertos.js'));
  assert(texto('IA.md').includes(texto('ejemplo/templates/injertos.js')));

  // El diseño de ejemplo no depende de sus textos: funciona al cambiarlos por otros.
  fs.rmSync(path.join(nueva, 'content'), { recursive: true });
  fs.mkdirSync(path.join(nueva, 'content/blog'), { recursive: true });
  fs.writeFileSync(path.join(nueva, 'content/index.md'), '---\ntitle: Mi portada\ntemplate: home\n---\n');
  const minima = (await generar(nueva)).salida;
  comprobarEnlaces(minima);
  assert.doesNotMatch(minima.get('index.html'), /<nav|undefined/);
  fs.writeFileSync(path.join(nueva, 'content/blog/index.md'), '---\ntitle: Mi blog\nmenu: 1\n---\n');
  fs.writeFileSync(path.join(nueva, 'content/blog/una.md'), '---\ntitle: Una\n---\n');
  const propia = (await generar(nueva)).salida;
  comprobarEnlaces(propia);
  assert.match(propia.get('index.html'), /<a href="\/blog\/">Mi blog<\/a>/);
  for (const html of propia.values()) assert(typeof html !== 'string' || !html.includes('undefined'));

  // init empty: lo mínimo también funciona, y admite un blog con etiquetas y paginación.
  const vacia = path.join(temporal, 'vacia');
  iniciar(vacia, { vacia: true });
  await construir(vacia);
  await comprobarInjertos(vacia);
  fs.mkdirSync(path.join(vacia, 'content/blog'));
  fs.writeFileSync(path.join(vacia, 'content/blog/index.md'), '---\ntitle: Blog\n---\n');
  for (let n = 1; n <= 11; n++) {
    fs.writeFileSync(path.join(vacia, 'content/blog/' + n + '.md'), '---\ntitle: Entrada ' + n + '\ntags: pan\n---\n');
  }
  const conBlog = (await generar(vacia)).salida;
  assert(conBlog.has('blog/page/2/index.html') && conBlog.has('tags/pan/page/2/index.html'));
  comprobarEnlaces(conBlog);
  for (const html of conBlog.values()) assert(typeof html !== 'string' || !html.includes('undefined'));

  const ocupada = path.join(temporal, 'ocupada');
  fs.mkdirSync(path.join(ocupada, 'public'), { recursive: true });
  assert.throws(() => iniciar(ocupada), /ya existe: public/);
  assert.deepStrictEqual(fs.readdirSync(ocupada), ['public']);

  // npx olivo: copia la carpeta olivo/ completa y nada más, y no toca la que ya exista.
  const proyecto = path.join(temporal, 'proyecto');
  const npx = (...argumentos) => spawnSync(process.execPath,
    [path.join(__dirname, '../olivo-copiar.js'), ...argumentos], { cwd: proyecto, encoding: 'utf8' });
  fs.mkdirSync(proyecto);
  assert.strictEqual(npx('init').status, 1);
  assert.deepStrictEqual(fs.readdirSync(proyecto), []);
  assert.strictEqual(npx().status, 0);
  assert.deepStrictEqual(fs.readdirSync(proyecto), ['olivo']);
  const copia = path.join(proyecto, 'olivo');
  assert.deepStrictEqual(leer(copia), Object.fromEntries(Object.entries(leer(path.join(__dirname, '..')))
    .filter(([archivo]) => !/^(ejemplo|vacia)\/_dist\//.test(archivo))));
  fs.writeFileSync(path.join(copia, 'GUIA.md'), 'cambiada');
  const repetida = npx();
  assert.strictEqual(repetida.status, 1);
  assert.match(repetida.stderr, /no he copiado nada/);
  assert.strictEqual(fs.readFileSync(path.join(copia, 'GUIA.md'), 'utf8'), 'cambiada');
  assert.throws(() => copiarOlivo(proyecto), /ya existe olivo/);

  // El servidor muestra lo nuevo, lo cambiado y lo borrado sin reiniciarlo.
  const servidor = await servir(web, 0);
  try {
    const pedir = async (ruta) => {
      const respuesta = await fetch('http://localhost:' + servidor.address().port + ruta);
      return { estado: respuesta.status, texto: await respuesta.text() };
    };
    assert.strictEqual((await pedir('/notas/secreta')).estado, 200);
    escribir('content/reciente.md', '---\ntitle: Reciente\n---\nUno');
    assert.match((await pedir('/reciente/')).texto, /Uno/);
    escribir('templates/page.js', 'export default ({ content }) => "Plantilla nueva" + content;');
    assert.match((await pedir('/reciente/')).texto, /Plantilla nueva/);
    escribir('content/reciente.md', 'roto');
    const roto = await pedir('/reciente/');
    assert.strictEqual(roto.estado, 500);
    assert.match(roto.texto, /reciente\.md/);
    fs.rmSync(path.join(web, 'content/reciente.md'));
    assert.strictEqual((await pedir('/reciente/')).estado, 404);
    assert.strictEqual((await pedir('/%2e%2e/site.json')).estado, 404);
    assert.deepStrictEqual(leer(dist), leer(esperado));
  } finally {
    servidor.close();
    servidor.closeAllConnections();
  }
}

const temporal = fs.mkdtempSync(path.join(os.tmpdir(), 'olivo-'));
probar(temporal)
  .then(() => console.log('Todo bien: el resultado es idéntico al esperado.'))
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => fs.rmSync(temporal, { recursive: true, force: true }));
