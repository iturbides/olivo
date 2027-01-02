// Injerto: índice de contenidos. En las páginas largas pone, antes del primer
// apartado, una lista con enlaces a cada título.
(function () {
  // Cuántos títulos de apartado (## en Markdown) hacen falta para que salga.
  const MINIMO = 3;

  // No sale en la portada ni donde haya algo con la clase "sin-indice".
  if (location.pathname === '/' || document.querySelector('.sin-indice, .indice')) return;

  // Fuera quedan los títulos de menús, listas y demás, y los que solo son un
  // enlace a otra página, como los de un listado de entradas.
  const AJENOS = 'nav, header, footer, aside, ul, ol, blockquote, table, form';
  const esListado = (titulo) => {
    const enlace = titulo.querySelector('a[href]');
    return enlace && enlace.getAttribute('href')[0] !== '#' && enlace.textContent.trim() === titulo.textContent.trim();
  };
  const zona = document.querySelector('main') || document.querySelector('article') || document.body;
  const titulos = Array.from(zona.querySelectorAll('h2, h3'))
    .filter((titulo) => titulo.textContent.trim() && !titulo.closest(AJENOS) && !esListado(titulo));
  if (titulos.filter((titulo) => titulo.tagName === 'H2').length < MINIMO) return;

  // "Cómo se hace" -> como-se-hace. Si ya existe en la página, como-se-hace-2.
  const crearId = (texto) => {
    const nombre = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'apartado';
    let id = nombre;
    for (let numero = 2; document.getElementById(id); numero++) id = nombre + '-' + numero;
    return id;
  };

  const lista = document.createElement('ul');
  let apartado = null;
  let destino = null;
  for (const titulo of titulos) {
    if (!titulo.id) {
      titulo.id = crearId(titulo.textContent);
      if (location.hash === '#' + titulo.id) destino = titulo;
    }
    const elemento = document.createElement('li');
    const enlace = document.createElement('a');
    enlace.href = '#' + encodeURIComponent(titulo.id);
    enlace.textContent = titulo.textContent.trim();
    elemento.append(enlace);
    if (titulo.tagName === 'H3' && apartado) {
      if (!apartado.querySelector('ul')) apartado.append(document.createElement('ul'));
      apartado.querySelector('ul').append(elemento);
    } else {
      lista.append(elemento);
      if (titulo.tagName === 'H2') apartado = elemento;
    }
  }

  // Es un <div> y no un <nav> para que no le afecten los estilos del menú.
  const indice = document.createElement('div');
  indice.className = 'indice';
  indice.setAttribute('role', 'navigation');
  indice.setAttribute('aria-label', 'En esta página');
  const plegable = document.createElement('details');
  plegable.open = window.innerWidth >= 640; // En el móvil empieza plegado
  const rotulo = document.createElement('summary');
  rotulo.textContent = 'En esta página';
  plegable.append(rotulo, lista);
  indice.append(plegable);
  titulos[0].before(indice);

  // Si la dirección lleva a un título que acaba de recibir su nombre, hay que ir.
  if (destino) destino.scrollIntoView();
})();
