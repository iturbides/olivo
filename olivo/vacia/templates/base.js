import injertos from './injertos.js';

// La parte común de todas las páginas. Las demás plantillas la importan.
export default ({ title, content, site }) => `<!DOCTYPE html>
<html lang="${site.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | ${site.title}</title>
  <link rel="stylesheet" href="/css/estilos.css">
  ${injertos()}
</head>
<body>
  <h1>${title}</h1>
  ${content}
</body>
</html>
`;
