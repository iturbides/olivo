import base from './base.js';

// Un paso de la guía: el texto y los enlaces al paso anterior y al siguiente.
export default (page) => {
  const pasos = page.collections.guia || [];
  const lugar = pasos.findIndex((paso) => paso.url === page.url);
  const anterior = pasos[lugar - 1];
  const siguiente = pasos[lugar + 1];
  return base({
    ...page,
    content: `
    ${page.content}
    <nav class="paginacion" aria-label="Pasos de la guía">
      ${anterior ? `<a href="${anterior.url}" rel="prev">Anterior: ${anterior.title}</a>` : '<span></span>'}
      ${siguiente ? `<a href="${siguiente.url}" rel="next">Siguiente: ${siguiente.title}</a>` : '<span></span>'}
    </nav>`,
  });
};
