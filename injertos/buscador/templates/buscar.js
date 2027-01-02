import base from './base.js';

// Injerto: buscador. Escribe la casilla, el texto de la página y, oculta, la
// lista de todo lo que se puede encontrar. public/injertos/buscar.js la filtra.
export default (page) => base({
  ...page,
  content: `
    <form class="buscar" action="${page.url}" role="search">
      <label for="buscar-casilla">Buscar en esta web</label>
      <input id="buscar-casilla" type="search" name="q" autocomplete="off">
      <button>Buscar</button>
    </form>
    ${page.content}
    <noscript><p>El buscador necesita JavaScript, y este navegador lo tiene desactivado.</p></noscript>
    <p class="buscar-estado" role="status"></p>
    <ul class="lista buscar-lista" hidden>
      ${page.pages.filter((otra) => seBusca(otra, page)).map(partes).flat().map(elemento).join('\n      ')}
    </ul>`,
});

// Fuera quedan la portada, la página de error, el propio buscador y las
// páginas que tengan "buscar: no" en sus datos.
const seBusca = (otra, page) =>
  !['/', '/404.html', page.url].includes(otra.url) && otra.buscar !== 'no';

// Una página da un resultado y, además, otro por cada título que tenga "id":
// así el enlace lleva a ese apartado. Lo demás cuenta como parte de lo anterior.
const partes = (otra) => {
  const trozos = otra.content.split(/(?=<h[2-6]\s[^>]*?\bid="[^"]+")/);
  const conId = /^<h([2-6])\s[^>]*?\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/;
  const lista = [];
  const etiquetas = otra.tags.map((tag) => tag.name).join(', ');
  let inicio = `${otra.description || ''} `;
  for (const trozo of trozos) {
    const titulo = conId.exec(trozo);
    if (!titulo) { inicio += texto(trozo); continue; }
    const resto = texto(trozo.slice(titulo[0].length));
    if (resto) lista.push({ url: `${otra.url}#${titulo[2]}`, titulo: texto(titulo[3]), origen: otra.title, resto });
  }
  return [{ url: otra.url, titulo: otra.title, origen: '', resto: `${inicio} ${etiquetas}`.trim() }, ...lista];
};

// El texto sin HTML.
const texto = (html) => html
  .replace(/<!--[\s\S]*?-->|<(script|style|form)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/?(p|div|li|ul|ol|h\d|pre|blockquote|table|tr|td|th|br|hr)\b[^>]*>/gi, ' ')
  .replace(/<[^>]*>/g, '')
  .replace(/</g, '&lt;')
  .replace(/\s+/g, ' ').trim();

const elemento = ({ url, titulo, origen, resto }) =>
  `<li><a href="${url}">${titulo}</a>${origen ? ` <small>${origen}</small>` : ''}<p>${resto}</p></li>`;
