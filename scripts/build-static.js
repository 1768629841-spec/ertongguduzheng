const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const content = read('content.js')
  .replace(/\bexport\s+const\s+domains\s*=/, 'const domains =');

const scoring = read('scoring.js')
  .replace(/\bexport\s+function\s+/g, 'function ');

const app = read('app.js')
  .replace(/import\s+\{\s*domains\s*\}\s+from\s+['"]\.\/content\.js['"];\s*/g, '')
  .replace(/import\s+\{\s*buildResult\s*\}\s+from\s+['"]\.\/scoring\.js['"];\s*/g, '')
  .replace(/export\s+\{[^}]+\};?\s*$/m, '');

const bundle = `${content}\n\n${scoring}\n\n${app}\n`;
fs.writeFileSync(path.join(dist, 'app.bundle.js'), bundle, 'utf8');

const html = read('index.html')
  .replace('<script type="module" src="app.js"></script>', '<script src="app.bundle.js"></script>');
fs.writeFileSync(path.join(dist, 'index.html'), html, 'utf8');
fs.copyFileSync(path.join(root, 'styles.css'), path.join(dist, 'styles.css'));
fs.writeFileSync(path.join(dist, '.nojekyll'), '', 'utf8');

console.log(`Static site built at ${dist}`);
