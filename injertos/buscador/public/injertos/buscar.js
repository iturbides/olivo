// Injerto: buscador. Filtra la lista que templates/buscar.js deja en la página.
// Está enlazado en toda la web, pero solo trabaja donde hay una lista.
(function () {
  const lista = document.querySelector('.buscar-lista');
  if (!lista) return;
  const formulario = document.querySelector('form.buscar');
  const casilla = formulario.querySelector('input');
  const estado = document.querySelector('.buscar-estado');

  // Mayúsculas y acentos dan igual: "pagina" encuentra "Página".
  const simple = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Dónde está la palabra, mirando solo el comienzo de cada una: "pie" encuentra
  // "pies", pero no "limpie". Si no está, da -1.
  const donde = (texto, palabra) => {
    let lugar = texto.indexOf(palabra);
    while (lugar > 0 && /[a-z0-9]/.test(texto[lugar - 1])) lugar = texto.indexOf(palabra, lugar + 1);
    return lugar;
  };

  const fichas = Array.from(lista.children).map((ficha) => {
    const parrafo = ficha.querySelector('p');
    const texto = parrafo.textContent.normalize('NFC');
    const titulo = simple(ficha.querySelector('a').textContent);
    return { ficha, parrafo, texto, titulo, todo: titulo + ' ' + simple(ficha.textContent), simple: simple(texto) };
  });

  // Un trozo del texto alrededor de la primera palabra encontrada, con ella marcada.
  const resumir = ({ parrafo, texto, simple }, palabras) => {
    const palabra = palabras.find((una) => donde(simple, una) >= 0);
    const lugar = palabra ? donde(simple, palabra) : 0;
    const desde = lugar < 60 ? 0 : texto.lastIndexOf(' ', lugar - 40) + 1;
    const hasta = desde + 180 >= texto.length ? texto.length : Math.max(texto.lastIndexOf(' ', desde + 180), lugar + 1);
    parrafo.textContent = '';
    if (palabra) {
      const marca = document.createElement('mark');
      marca.textContent = texto.slice(lugar, lugar + palabra.length);
      parrafo.append((desde ? '… ' : '') + texto.slice(desde, lugar), marca, texto.slice(lugar + palabra.length, hasta));
    } else {
      parrafo.append(texto.slice(0, hasta));
    }
    if (hasta < texto.length) parrafo.append(' …');
  };

  const buscar = () => {
    const palabras = simple(casilla.value).split(/\s+/).filter(Boolean);
    lista.hidden = true;
    lista.textContent = '';
    estado.textContent = '';
    if (palabras.join('').length < 2) return;

    // Tienen que estar todas las palabras. Primero, lo que las lleva en el título.
    const halladas = fichas.filter(({ todo }) => palabras.every((palabra) => donde(todo, palabra) >= 0));
    const enTitulo = ({ titulo }) => palabras.every((palabra) => donde(titulo, palabra) >= 0);
    for (const una of halladas.filter(enTitulo).concat(halladas.filter((otra) => !enTitulo(otra)))) {
      resumir(una, palabras);
      lista.append(una.ficha);
    }
    lista.hidden = halladas.length === 0;
    estado.textContent = halladas.length === 0 ? 'No hay resultados. Prueba con menos palabras o con otra parecida.'
      : halladas.length === 1 ? '1 resultado' : halladas.length + ' resultados';
  };

  // Apunta lo buscado en la dirección, para poder guardarla o volver atrás.
  const apuntar = () => {
    const consulta = casilla.value.trim();
    history.replaceState(null, '', location.pathname + (consulta ? '?q=' + encodeURIComponent(consulta) : ''));
  };

  casilla.addEventListener('input', buscar);
  casilla.addEventListener('change', apuntar);
  formulario.addEventListener('submit', (evento) => { evento.preventDefault(); apuntar(); buscar(); });

  // Lo que llega en la dirección, desde una casilla de otra página.
  casilla.value = new URLSearchParams(location.search).get('q') || casilla.value;
  buscar();
})();
