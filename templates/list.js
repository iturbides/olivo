import base, { lista } from './base.js';

// Un listado: su propio texto, las etiquetas, las páginas que tocan y la paginación.
export default (page) => base({
  ...page,
  content: `
    ${page.pagination.number === 1 ? page.content : ''}
    ${page.items.some((item) => item.tags.length > 0) ? etiquetas(page) : ''}
    ${lista(page.items)}
    ${page.pagination.total > 1 ? paginacion(page.pagination) : ''}`,
});

const etiquetas = ({ allTags, url }) => `
    <nav class="etiquetas" aria-label="Etiquetas">
      ${allTags.map((tag) => `<a href="${tag.url}"${url.startsWith(tag.url) ? ' aria-current="true"' : ''}>${tag.name} <small>${tag.count}</small></a>`).join('\n      ')}
    </nav>`;

const paginacion = ({ number, total, newer, older }) => `
    <nav class="paginacion" aria-label="Paginación">
      ${newer ? `<a href="${newer}" rel="prev">Más recientes</a>` : '<span></span>'}
      <span>Página ${number} de ${total}</span>
      ${older ? `<a href="${older}" rel="next">Más antiguas</a>` : '<span></span>'}
    </nav>`;
