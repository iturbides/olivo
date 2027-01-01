import base from './base.js';

// El listado de una colección, con su paginación.
export default (page) => base({
  ...page,
  content: `
  ${page.content}
  <ul>
    ${page.items.map((item) => `<li><a href="${item.url}">${item.title}</a></li>`).join('\n    ')}
  </ul>
  ${page.pagination.newer ? `<a href="${page.pagination.newer}">Más recientes</a>` : ''}
  ${page.pagination.older ? `<a href="${page.pagination.older}">Más antiguas</a>` : ''}`,
});
