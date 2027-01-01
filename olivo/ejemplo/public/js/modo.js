// El botón que cambia entre modo claro y oscuro, y recuerda la elección.
// Apunta el modo en <html data-modo="...">; los estilos hacen el resto.
// Mientras no se pulse, vale "sistema": el que tenga puesto el visitante.
(function () {
  const raiz = document.documentElement;

  // Si el navegador no deja guardar, el botón funciona, pero no recuerda.
  const leer = () => { try { return localStorage.getItem('modo'); } catch { return null; } };
  const guardar = (modo) => { try { localStorage.setItem('modo', modo); } catch {} };

  raiz.dataset.modo = leer() || 'sistema';

  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('.modo')) return;
    const { modo } = raiz.dataset;
    const oscuro = modo === 'sistema' ? matchMedia('(prefers-color-scheme: dark)').matches : modo === 'oscuro';
    raiz.dataset.modo = oscuro ? 'claro' : 'oscuro';
    guardar(raiz.dataset.modo);
  });

  // Al volver atrás, el navegador puede enseñar la página como la dejó.
  addEventListener('pageshow', (evento) => {
    if (evento.persisted) raiz.dataset.modo = leer() || raiz.dataset.modo;
  });
})();
