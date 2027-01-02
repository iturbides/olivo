// Injerto: copiar código. Pone en cada bloque de código un botón que lo copia
// entero.
(function () {
  const bloques = Array.from(document.querySelectorAll('pre'))
    .filter((bloque) => bloque.textContent.trim() && !bloque.closest('.sin-copiar'));
  if (bloques.length === 0) return;

  const COPIAR = '<path d="M9 9h11v12H9zM5 15H4V3h11v2"/>';
  const HECHO = '<path d="M4 12l6 6L20 6"/>';
  const dibujo = (trazo) => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + trazo + '</svg>';

  // Avisa del resultado a los lectores de pantalla.
  const aviso = document.createElement('div');
  aviso.className = 'copiar-aviso';
  aviso.setAttribute('role', 'status');
  document.body.append(aviso);

  // La forma antigua de copiar. Hace falta cuando la web no usa https, porque ahí
  // el navegador no ofrece la nueva.
  const copiarAntiguo = (texto) => {
    const hoja = document.createElement('textarea');
    hoja.value = texto;
    hoja.className = 'copiar-aviso';
    document.body.append(hoja);
    hoja.select();
    let copiado = false;
    try { copiado = document.execCommand('copy'); } catch {}
    hoja.remove();
    return copiado;
  };
  const copiar = (texto) => navigator.clipboard
    ? navigator.clipboard.writeText(texto).then(() => true, () => copiarAntiguo(texto))
    : Promise.resolve(copiarAntiguo(texto));

  for (const bloque of bloques) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.title = 'Copiar código';
    boton.setAttribute('aria-label', 'Copiar código');
    boton.innerHTML = dibujo(COPIAR);

    let espera;
    boton.addEventListener('click', () => {
      copiar(bloque.textContent.replace(/\n$/, '')).then((copiado) => {
        boton.focus({ preventScroll: true });
        // Si no se ha podido, deja el código seleccionado para copiarlo a mano.
        if (!copiado) getSelection().selectAllChildren(bloque);
        else boton.innerHTML = dibujo(HECHO);
        boton.title = copiado ? 'Copiado' : 'No se ha podido copiar. El código está seleccionado: cópialo con el teclado';
        aviso.textContent = boton.title;
        clearTimeout(espera);
        espera = setTimeout(() => {
          boton.innerHTML = dibujo(COPIAR);
          boton.title = 'Copiar código';
          aviso.textContent = '';
        }, 2500);
      });
    });

    // El botón va en una caja alrededor del bloque, y no dentro, para que no se
    // mueva con el código cuando este es más ancho que la página.
    const caja = document.createElement('div');
    caja.className = 'copiar';
    bloque.before(caja);
    caja.append(bloque, boton);
  }
})();
