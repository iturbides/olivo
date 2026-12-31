import list from './list.js';

// Las páginas de una etiqueta: un listado con otro título.
export default (page) => list({ ...page, title: `Etiqueta: ${page.title}` });
