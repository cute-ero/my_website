// Finds every manga page's panels once, with Breader's own panel model and code, and keeps the
// corners. Run from a Breader checkout, so its packages are found:
//   npx tsx panels.mts <breader> <model.onnx> <pages dir> <out.json>
import { readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const [breader, model, pagesDir, out] = process.argv.slice(2);
const ROUND = 22;

const load = createRequire(join(breader, 'server/package.json'));
const ort = load('onnxruntime-node');
const sharp = load('sharp');
const { findPanels, takesOf } = await import(join(breader, 'shared/src/panels.ts'));

const session = await ort.InferenceSession.create(model, { executionProviders: ['cpu'], intraOpNumThreads: 4 });
const input = session.inputMetadata[0];
const takes = takesOf(input?.isTensor ? input.shape : undefined, ROUND);

async function panelsOf(file: string) {
  const picture = sharp(file, { ignoreIcc: true }).toColourspace('srgb').removeAlpha().raw();
  const { data, info } = await picture.toBuffer({ resolveWithObject: true });
  const pixels = new Uint8Array(data);
  const found = await findPanels(pixels, info.width, info.height, 3, takes, async (window, count, fit) => {
    const tensor = new ort.Tensor('float32', window, [count, 3, fit.tall, fit.wide]);
    const answer = await session.run({ [session.inputNames[0]]: tensor });
    const result = answer[session.outputNames[0]];
    return { out: result.data, n: result.dims[2] };
  });
  return { w: info.width, h: info.height, panels: found.panels, round: ROUND };
}

const chapters: Record<string, Record<string, unknown>> = {};
for (const chapter of (await readdir(pagesDir)).filter((name) => /^\d+$/.test(name)).sort()) {
  const files = (await readdir(join(pagesDir, chapter))).filter((name) => name.endsWith('.webp'));
  const pages: Record<string, unknown> = {};
  for (let n = 0; n < files.length; n++) pages[n] = await panelsOf(join(pagesDir, chapter, `${n}.webp`));
  chapters[chapter] = pages;
  console.log(`chapter ${chapter}: ${files.length} pages`);
}
await writeFile(out, JSON.stringify(chapters));
