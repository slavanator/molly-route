import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const src = '_source/wix-dump/originals';
// order = gallery order on Wix, then extra images from home page
const order = ['img782','img280','g03','g04','g05','g06','g07','g08','g09','img080','g11','img913','img927','img376'];
let i = 1;
for (const n of order) {
  const f = fs.readdirSync(src).find(x => x.startsWith(n + '.'));
  const id = 'w' + String(i++).padStart(2, '0');
  const img = sharp(path.join(src, f)).rotate();
  const meta = await img.metadata();
  const out = `src/assets/works/${id}.${meta.format === 'png' ? 'png' : 'jpg'}`;
  await img.resize({ width: 2400, withoutEnlargement: true }).toFile(out);
  console.log(n, '->', out, meta.width + 'x' + meta.height, meta.format, meta.hasAlpha ? 'alpha' : '');
}
for (const [n, o] of [['portrait', 'portrait'], ['logo', 'logo']]) {
  const f = fs.readdirSync(src).find(x => x.startsWith(n + '.'));
  const img = sharp(path.join(src, f)).rotate();
  const meta = await img.metadata();
  await img.resize({ width: 2000, withoutEnlargement: true }).toFile(`src/assets/site/${o}.${meta.format === 'png' ? 'png' : 'jpg'}`);
  console.log(n, meta.format, meta.width + 'x' + meta.height);
}
