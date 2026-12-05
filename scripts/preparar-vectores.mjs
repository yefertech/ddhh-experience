import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const source = fileURLToPath(new URL('../resources/don-civico/', import.meta.url));
const target = fileURLToPath(new URL('../public/assets/don-civico/svg/', import.meta.url));
mkdirSync(target, { recursive: true });
const files = readdirSync(source).filter(name => name.endsWith('.svgz')).sort();
if (files.length !== 11) throw new Error('Se esperaban 11 SVG de Adobe.');
for (const name of files) {
  const svg = gunzipSync(readFileSync(join(source, name)));
  if (!svg.toString('utf8', 0, 80).startsWith('<svg ')) throw new Error('SVG no válido: ' + name);
  const output = join(target, name.replace(/\.svgz$/, '.svg'));
  let current;
  try { current = readFileSync(output); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (!current || !current.equals(svg)) writeFileSync(output, svg);
}
console.log('Don Cívico: 11 vectores de Adobe preparados.');
