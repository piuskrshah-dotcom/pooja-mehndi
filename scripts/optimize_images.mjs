import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'assets', 'optimized');
const WIDTHS = [320, 480, 640, 760];
const files = Array.from({ length: 17 }, (_, i) => `p${String(i + 1).padStart(2, '0')}.jpg`);

await fs.mkdir(OUT, { recursive: true });
let originalBytes = 0;
let outputBytes = 0;
let generated = 0;

for (const file of files) {
  const input = path.join(ROOT, file);
  const metadata = await sharp(input).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Cannot read dimensions: ${file}`);
  const widths = [...new Set([...WIDTHS.filter(w => w < metadata.width), metadata.width])].sort((a, b) => a - b);
  const sourceBytes = (await fs.stat(input)).size;
  originalBytes += sourceBytes;

  for (const width of widths) {
    const stem = path.basename(file, '.jpg');
    const base = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    const webpPath = path.join(OUT, `${stem}-${width}.webp`);
    const avifPath = path.join(OUT, `${stem}-${width}.avif`);
    await base.clone().webp({ quality: 78, effort: 5, smartSubsample: true }).toFile(webpPath);
    await base.clone().avif({ quality: 45, effort: 5, chromaSubsampling: '4:2:0' }).toFile(avifPath);
    const [webpStat, avifStat] = await Promise.all([fs.stat(webpPath), fs.stat(avifPath)]);
    outputBytes += webpStat.size + avifStat.size;
    generated += 2;
  }
}

console.log(JSON.stringify({
  originals: files.length,
  generatedFiles: generated,
  originalBytes,
  generatedBytes: outputBytes,
  note: 'WebP and AVIF alternatives generated; JPEG originals retained unchanged.'
}, null, 2));
