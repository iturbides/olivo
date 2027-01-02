// Injerto: volver arriba. Un botón que aparece al bajar y lleva al comienzo.
(function () {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'arriba';
  boton.title = 'Volver arriba';
  boton.setAttribute('aria-label', 'Volver arriba');
  boton.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
  boton.hidden = true;
  document.body.append(boton);

  // Aparece cuando se ha bajado una pantalla entera. Al llegar al pie de la
  // página sube un poco, para no tapar sus enlaces.
  const pies = document.querySelectorAll('footer');
  const pie = pies[pies.length - 1];
  const colocar = () => {
    boton.hidden = window.pageYOffset < window.innerHeight;
    const visto = pie ? window.innerHeight - pie.getBoundingClientRect().top : 0;
    boton.style.marginBottom = Math.min(Math.max(visto, 0), window.innerHeight / 2) + 'px';
  };
  addEventListener('scroll', colocar, { passive: true });
  addEventListener('resize', colocar);
  colocar();

  boton.addEventListener('click', () => {
    // Quien usa el teclado también vuelve al comienzo, no se queda en el botón.
    document.body.tabIndex = -1;
    document.body.focus({ preventScroll: true });
    document.body.removeAttribute('tabindex');
    const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: sinMovimiento ? 'auto' : 'smooth' });
  });
})();
