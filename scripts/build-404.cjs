const { readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

const directory = resolve(process.env.BUILD_PATH || 'build');
const index = readFileSync(resolve(directory, 'index.html'), 'utf8');
const page = index.replace(
  /<title>[^<]*<\/title>/,
  '<title>404 | Skiter</title><meta name="robots" content="noindex">'
);

writeFileSync(resolve(directory, '404.html'), page);
