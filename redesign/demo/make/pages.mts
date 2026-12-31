// Makes the manga's pages small enough to send, as grey AVIF:
//   npx tsx pages.mts <breader> <cut pages dir> <out dir>
import { mkdir, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const [breader, pagesDir, out] = process.argv.slice(2);
const sharp = createRequire(join(breader, 'server/package.json'))('sharp');

for (const chapter of (await readdir(pagesDir)).filter((name) => /^\d+$/.test(name))) {
  await mkdir(join(out, chapter), { recursive: true });
  for (const page of await readdir(join(pagesDir, chapter))) {
    const file = join(out, chapter, page.replace('.webp', '.avif'));
    await sharp(join(pagesDir, chapter, page)).grayscale().avif({ quality: 50, effort: 5 }).toFile(file);
  }
}
