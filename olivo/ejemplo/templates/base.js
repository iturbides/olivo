import injertos from './injertos.js';

// Cabecera, menú y pie comunes a todas las páginas.
// "apertura" es lo que va antes del texto: el título, salvo que la plantilla ponga otra cosa.
export default ({ site, pages, title, description, url, content, pagination, apertura }) => `<!DOCTYPE html>
<html lang="${site.language || 'es'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${url === '/' ? site.title : `${title}${pagination?.number > 1 ? `, página ${pagination.number}` : ''} · ${site.title}`}</title>
  <meta name="description" content="${description || site.description || ''}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <script src="/js/modo.js"></script>
  <link rel="stylesheet" href="/css/estilos.css">
  ${site.url ? `<link rel="alternate" type="application/rss+xml" title="${site.title}" href="/feed.xml">` : ''}
  ${injertos()}
</head>
<body>
  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <header class="cabecera">
    <a class="marca" href="/">
      <img class="en-claro" src="/img/logo.svg" alt="" width="40" height="40">
      <img class="en-oscuro" src="/img/logo-oscuro.svg" alt="" width="40" height="40">
      ${site.title}
    </a>
    ${menu(pages, url)}
    <button class="modo" type="button" aria-label="Cambiar entre modo claro y oscuro" title="Cambiar entre modo claro y oscuro"></button>
  </header>
  <main id="contenido">
    ${apertura || `<h1>${title}</h1>`}
    ${content}
  </main>
  <footer class="pie">
    <span>${site.title}</span>
    ${site.url ? '<a href="/feed.xml">RSS</a>' : ''}
  </footer>
</body>
</html>
`;

// El menú se hace solo: salen las páginas que tienen "menu: 1", "menu: 2"...
const menu = (pages, url) => {
  const enlaces = pages.filter((page) => page.menu).sort((a, b) => a.menu - b.menu);
  if (enlaces.length === 0) return '';
  return `<nav class="menu" aria-label="Principal">
      ${enlaces.map((page) => `<a href="${page.url}"${url.startsWith(page.url) ? ' aria-current="true"' : ''}>${page.title}</a>`).join('\n      ')}
    </nav>`;
};

// Los meses van escritos aquí para que el resultado no dependa del idioma del
// sistema ni de la versión de Node.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// "2026-12-31" -> 31 de diciembre de 2026
export const fecha = (date) => {
  if (!date) return '';
  const [anio, mes, dia] = date.split('-').map(Number);
  return `<time datetime="${date}">${dia} de ${MESES[mes - 1]} de ${anio}</time>`;
};

// Una lista de páginas, con su fecha si la tienen.
export const lista = (items) => `
    <ul class="lista">
      ${items.map((item) => `
      <li>
        <a href="${item.url}">${item.title}</a>
        ${item.draft ? '<span class="borrador">Borrador</span>' : ''}
        ${item.description ? `<p>${item.description}</p>` : ''}
        ${fecha(item.date)}
      </li>`).join('')}
    </ul>`;
