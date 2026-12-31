export default ({ site, title, content, url, tags, items, pagination, allTags, collections }) => `<title>${title} | ${site.title}</title>
${url}
${content}
${JSON.stringify({ tags, items: items && items.map((i) => i.url), pagination, allTags, notas: collections.notas.length }, null, 1)}
`;
