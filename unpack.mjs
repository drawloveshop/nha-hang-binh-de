import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const raw = zlib.gunzipSync(fs.readFileSync('site-bundle.gz'));
const files = JSON.parse(raw.toString('utf8'));
for (const [relPath, b64] of Object.entries(files)) {
  const out = path.join('_dist', relPath);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(b64, 'base64'));
}
console.log('Extracted ' + Object.keys(files).length + ' files to _dist');