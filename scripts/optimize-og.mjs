import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const UPLOADS_DIR = path.resolve('public/uploads');
const OG_DIR = path.resolve('public/og');

if (!fs.existsSync(UPLOADS_DIR)) process.exit(0);
fs.mkdirSync(OG_DIR, { recursive: true });

const files = fs.readdirSync(UPLOADS_DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const file of files) {
  const inputPath = path.join(UPLOADS_DIR, file);
  const baseName = file.replace(/\.[^.]+$/, '');
  const outputPath = path.join(OG_DIR, `${baseName}.jpg`);

  await sharp(inputPath)
    .resize(1200, 675, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(outputPath);
}

console.log(`Optimized ${files.length} OG images into public/og`);