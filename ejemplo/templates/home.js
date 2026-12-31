import base, { lista } from './base.js';

// La portada: presentación, últimas entradas del blog y pasos de la guía.
// Si no hay blog o no hay guía, esa parte no sale.
export default (page) => {
  const { blog = [], guia = [] } = page.collections;
  return base({
    ...page,
    apertura: `
    <div class="portada">
      <div>
        <h1>${page.title}</h1>
        <p>${page.description || page.site.description || ''}</p>
      </div>
      <img src="/img/logo-oscuro.svg" alt="" width="260" height="260">
    </div>`,
    content: `
    ${page.content}
    ${blog.length > 0 ? `<h2>Últimas entradas</h2>${lista(blog.slice(0, 3))}` : ''}
    ${guia.length > 0 ? `<h2>Guía</h2>${lista(guia)}` : ''}`,
  });
};
