import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require(resolve(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'sharp'));

const root = resolve(import.meta.dirname, '..');
const inputs = [
  ['../../upload/01-1000010949.png', 'colleen-planning-studio.webp'],
  ['../../upload/02-1000010891.png', 'colleen-at-desk.webp'],
  ['../../upload/03-1000010889.png', 'colleen-delivery-focus.webp'],
  ['../../upload/04-1000010885.png', 'colleen-reflection-studio.webp'],
];

await mkdir(resolve(root, 'source/assets/portfolio'), { recursive: true });
for (const [input, output] of inputs) {
  await sharp(resolve(root, input))
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(resolve(root, 'source/assets/portfolio', output));
}

console.log('Prepared four portfolio-only images.');
