// Injerto: cambio de tema. Pone en la cabecera el botón que cambia entre modo
// claro y oscuro, y recuerda la elección. Los colores están en css/estilos.css.
// Apunta el modo en <html data-modo="...">; los estilos hacen el resto.
// Mientras no se pulse, vale "sistema": el que tenga puesto el visitante.
// Acaba en ".inicio.js" para cargarse antes que la página. Si se cargara después,
// se vería un destello con los otros colores.
(function () {
  const raiz = document.documentElement;

  // Si el navegador no deja guardar, el botón funciona, pero no recuerda.
  const leer = () => { try { return localStorage.getItem('modo'); } catch { return null; } };
  const guardar = (modo) => { try { localStorage.setItem('modo', modo); } catch {} };

  raiz.dataset.modo = leer() || 'sistema';

  const cambiar = () => {
    const { modo } = raiz.dataset;
    const oscuro = modo === 'sistema' ? matchMedia('(prefers-color-scheme: dark)').matches : modo === 'oscuro';
    raiz.dataset.modo = oscuro ? 'claro' : 'oscuro';
    guardar(raiz.dataset.modo);
  };

  // Pone el botón al final de la cabecera, dentro de ".botones" si existe.
  const poner = () => {
    const cabecera = document.querySelector('.cabecera');
    if (!cabecera || document.querySelector('.modo')) return;
    // Si aún no hay nada detrás, la cabecera puede estar a medio leer.
    if (document.readyState === 'loading' && !cabecera.nextElementSibling) return;
    const boton = document.createElement('button');
    boton.className = 'modo';
    boton.type = 'button';
    boton.title = 'Cambiar entre modo claro y oscuro';
    boton.setAttribute('aria-label', boton.title);
    boton.addEventListener('click', cambiar);
    (cabecera.querySelector('.botones') || cabecera).append(boton);
  };

  // Aquí la cabecera todavía no existe. Se espera a que aparezca, sin aguardar al
  // resto de la página, para que el menú no dé un salto.
  const vigia = new MutationObserver(poner);
  vigia.observe(raiz, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => { vigia.disconnect(); poner(); });

  // Al volver atrás, el navegador puede enseñar la página como la dejó.
  addEventListener('pageshow', (evento) => {
    if (evento.persisted) raiz.dataset.modo = leer() || raiz.dataset.modo;
  });
})();
