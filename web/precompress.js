/**
 * Post-build precompression: writes .br and .gz siblings next to compressible
 * build outputs so the server can serve precompressed bytes with
 * Content-Encoding instead of compressing at request time (or not at all).
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'api', 'public');

// Text-like assets that compress well. Already-compressed formats
// (woff/woff2/png/ico) are excluded on purpose.
const COMPRESSIBLE = new Set([
  '.js', '.css', '.html', '.svg', '.json', '.txt', '.xml', '.ttf', '.eot',
]);

const MIN_SIZE = 1024; // below this, headers outweigh the savings

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

let count = 0;
let inBytes = 0;
let brBytes = 0;

for (const file of walk(OUT_DIR)) {
  const ext = path.extname(file);
  if (!COMPRESSIBLE.has(ext)) continue;
  if (file.endsWith('.br') || file.endsWith('.gz')) continue;
  const buf = fs.readFileSync(file);
  if (buf.length < MIN_SIZE) continue;

  const br = zlib.brotliCompressSync(buf, {
    params: {
      [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
      [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length,
    },
  });
  const gz = zlib.gzipSync(buf, { level: 9 });

  // Only keep siblings that actually save space.
  if (br.length < buf.length) fs.writeFileSync(`${file}.br`, br);
  if (gz.length < buf.length) fs.writeFileSync(`${file}.gz`, gz);

  count += 1;
  inBytes += buf.length;
  brBytes += br.length;
}

console.log(
  `precompress: ${count} files, ${(inBytes / 1024 / 1024).toFixed(1)}MB -> ` +
  `${(brBytes / 1024 / 1024).toFixed(1)}MB brotli`
);
