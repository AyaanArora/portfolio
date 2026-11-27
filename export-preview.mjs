import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const [source, css, script, photo] = await Promise.all([
  readFile(path.join(root, 'dist/index.html'), 'utf8'),
  readFile(path.join(root, 'dist/styles.css'), 'utf8'),
  readFile(path.join(root, 'dist/script.js'), 'utf8'),
  readFile(path.join(root, 'dist/assets/ayaan-arora.jpg')),
]);
const html = source
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>${css}</style>`)
  .replace('<script src="script.js" defer></script>', '')
  .replace('</body>', () => `<script>${script}</script></body>`)
  .replace('src="assets/ayaan-arora.jpg"', () => `src="data:image/jpeg;base64,${photo.toString('base64')}"`)
  .replace('<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">', '');
const output = path.resolve(root, '../ayaan-portfolio-preview.html');
await writeFile(output, html);
console.log(`Saved standalone preview: ${output}`);
