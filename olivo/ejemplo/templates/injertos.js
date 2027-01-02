import { existsSync, readdirSync } from 'node:fs';

// Enlaza todos los .css y .js que haya en public/injertos/. Para poner un
// injerto se copian ahí sus archivos, y para quitarlo se borran.
// Los que acaban en ".inicio.js" se cargan antes que la página, y los demás
// .js, después. Si la carpeta no existe, no escribe nada.
const CARPETA = new URL('../public/injertos/', import.meta.url);

export default () => {
  if (!existsSync(CARPETA)) return '';
  const archivos = readdirSync(CARPETA).sort();
  const direccion = (archivo) => `/injertos/${encodeURIComponent(archivo)}`;
  return [
    ...archivos.filter((archivo) => archivo.endsWith('.css'))
      .map((archivo) => `<link rel="stylesheet" href="${direccion(archivo)}">`),
    ...archivos.filter((archivo) => archivo.endsWith('.js'))
      .map((archivo) => `<script src="${direccion(archivo)}"${archivo.endsWith('.inicio.js') ? '' : ' defer'}></script>`),
  ].join('\n  ');
};
