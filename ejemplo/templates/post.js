import base, { fecha } from './base.js';

// Una entrada: fecha, texto y etiquetas.
export default (page) => base({
  ...page,
  apertura: `
    <h1>${page.title}</h1>
    <p class="datos">${page.draft ? '<span class="borrador">Borrador</span> ' : ''}${fecha(page.date)}</p>`,
  content: `
    ${page.content}
    ${page.tags.length > 0 ? `<p class="etiquetas">${page.tags.map((tag) => `<a href="${tag.url}">${tag.name}</a>`).join(' ')}</p>` : ''}`,
});
