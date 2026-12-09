const fs = require('node:fs');

const IMPORTMAP_START = '<script type="importmap">';

const index = fs.readFileSync('./static/index.html').toString();

const scripts = fs.readdirSync('./static/script', {
    recursive: true,
}).filter(name => name.endsWith('.js')).map(name => [`/script/${name.replace(/\.js$/, '')}`, `/script/${name}`]);

const importMap = {
    imports: Object.fromEntries(scripts)
};

const importMapStart = index.indexOf(IMPORTMAP_START);

if (importMapStart === -1) {
    throw new Error('No importmap found in index.html');
}

const importMapEnd = index.indexOf('</script>', importMapStart);

if (importMapEnd === -1) {
    throw new Error('Importmap closing tag not found in index.html');
}

const mappedIndex = index.slice(0, importMapStart + IMPORTMAP_START.length) + JSON.stringify(importMap, undefined, 2) + index.slice(importMapEnd);

fs.writeFileSync('./static/index.html', mappedIndex);

