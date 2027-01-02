// Injerto: ampliar imágenes. Al pulsar una imagen del texto, se ve en grande
// sobre la página. Solo vale para las que están reducidas: si una ya se ve a su
// tamaño real, no hay nada que ampliar.
(function () {
  // Fuera quedan las que ya son un enlace o un botón, las de la cabecera, el
  // menú y el pie, y las que lleven la clase "sin-ampliar".
  const AJENAS = 'a, button, nav, footer, .cabecera, .sin-ampliar';
  const zona = document.querySelector('main') || document.querySelector('article') || document.body;
  const imagenes = Array.from(zona.querySelectorAll('img')).filter((imagen) => !imagen.closest(AJENAS));
  if (imagenes.length === 0) return;

  const esDibujo = (imagen) => /\.svg([?#]|$)/i.test(imagen.currentSrc || imagen.src);

  // El ancho real. Si la imagen trae varios tamaños, el del mayor.
  const anchoReal = (imagen) => (imagen.srcset.match(/\d+(?=w\b)/g) || [])
    .reduce((mayor, ancho) => Math.max(mayor, ancho), imagen.naturalWidth);

  // Un SVG se puede ampliar siempre, salvo que no tenga descripción: entonces es
  // un adorno. Las imágenes de menos de 100 píxeles se toman por iconos.
  const seAmplia = (imagen) => imagen.offsetWidth >= 100
    && (esDibujo(imagen) ? imagen.alt !== '' : anchoReal(imagen) > imagen.offsetWidth * 1.1);

  // La imagen hace de botón, también para el teclado y los lectores de pantalla.
  const revisar = (imagen) => {
    if (seAmplia(imagen)) {
      imagen.classList.add('ampliar-foto');
      imagen.tabIndex = 0;
      imagen.setAttribute('role', 'button');
      imagen.setAttribute('aria-label', imagen.alt ? 'Ampliar imagen: ' + imagen.alt : 'Ampliar imagen');
    } else if (imagen.classList.contains('ampliar-foto')) {
      imagen.classList.remove('ampliar-foto');
      for (const atributo of ['tabindex', 'role', 'aria-label']) imagen.removeAttribute(atributo);
    }
  };

  const abrir = (imagen) => {
    const visor = document.createElement('div');
    visor.className = 'ampliar';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Imagen ampliada');

    const grande = document.createElement('img');
    grande.alt = imagen.alt;
    if (esDibujo(imagen)) grande.className = 'ampliar-dibujo';
    // Si hay varios tamaños de la misma imagen, que el navegador elija uno grande.
    if (imagen.srcset) { grande.sizes = '100vw'; grande.srcset = imagen.srcset; }
    grande.src = imagen.srcset ? imagen.src : imagen.currentSrc || imagen.src;

    const cerrar = document.createElement('button');
    cerrar.type = 'button';
    cerrar.className = 'ampliar-cerrar';
    cerrar.title = 'Cerrar';
    cerrar.setAttribute('aria-label', 'Cerrar');
    cerrar.textContent = '×';
    visor.append(cerrar, grande);

    // Debajo, el pie de foto, si lo tiene.
    const figura = imagen.closest('figure');
    const pie = figura && figura.querySelector('figcaption');
    if (pie) {
      const texto = document.createElement('p');
      texto.textContent = pie.textContent.trim();
      visor.append(texto);
    }

    const alPulsarTecla = (evento) => {
      if (evento.key === 'Escape') quitar();
      if (evento.key === 'Tab') evento.preventDefault(); // No hay más que un botón
    };
    const quitar = () => {
      document.removeEventListener('keydown', alPulsarTecla);
      document.documentElement.classList.remove('ampliar-abierto');
      visor.remove();
      imagen.focus({ preventScroll: true });
    };
    visor.addEventListener('click', quitar);
    document.addEventListener('keydown', alPulsarTecla);
    document.documentElement.classList.add('ampliar-abierto');
    document.body.append(visor);
    cerrar.focus();
  };

  for (const imagen of imagenes) {
    revisar(imagen);
    imagen.addEventListener('load', () => revisar(imagen));
    imagen.addEventListener('click', () => {
      if (imagen.classList.contains('ampliar-foto')) abrir(imagen);
    });
    imagen.addEventListener('keydown', (evento) => {
      if (!imagen.classList.contains('ampliar-foto') || (evento.key !== 'Enter' && evento.key !== ' ')) return;
      evento.preventDefault();
      abrir(imagen);
    });
  }
  addEventListener('resize', () => imagenes.forEach(revisar));
})();
