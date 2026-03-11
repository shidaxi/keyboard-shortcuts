const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const src = path.join(__dirname, 'src', 'shortcuts.yaml');
const distDir = path.join(__dirname, 'dist');
const distJson = path.join(distDir, 'shortcuts.json');
const indexSrc = path.join(__dirname, 'src', 'index.html');
const indexDist = path.join(distDir, 'index.html');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const data = yaml.load(fs.readFileSync(src, 'utf8'));
fs.writeFileSync(distJson, JSON.stringify(data, null, 2));
fs.copyFileSync(indexSrc, indexDist);

console.log('Build complete: dist/shortcuts.json & dist/index.html');
