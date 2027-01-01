import base from './base.js';

// Una página de una colección, como una entrada del blog.
export default (page) => base({
  ...page,
  content: `
  ${page.date ? `<p>${page.date}</p>` : ''}
  ${page.content}
  ${page.tags.map((tag) => `<a href="${tag.url}">${tag.name}</a>`).join(' ')}`,
});
