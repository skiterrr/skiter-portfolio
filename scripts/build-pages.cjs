const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const categoryTitles = require('../src/assets/workCategories.json');

const directory = resolve(process.env.BUILD_PATH || 'build');
const index = readFileSync(resolve(directory, 'index.html'), 'utf8');
const page = index.replace(
  /<title>[^<]*<\/title>/,
  '<title>404 | Skiter</title><meta name="robots" content="noindex">'
);

writeFileSync(resolve(directory, '404.html'), page);

mkdirSync(resolve(directory, 'work'), { recursive: true });

const workPages = [
  ['work', 'My Work'],
  ...Object.entries(categoryTitles).map(([slug, title]) => [`work/${slug}`, title]),
];

for (const [path, title] of workPages) {
  const html = index
    .replace(/<title>[^<]*<\/title>/, `<title>${title} | Skiter</title>`)
    .replace(/(property="og:title" content=")[^"]*"/, `$1${title} | Skiter"`)
    .replace(/(property="og:url" content=")[^"]*"/, `$1https://skiterdzn.com/${path}"`);
  writeFileSync(resolve(directory, `${path}.html`), html);
}
