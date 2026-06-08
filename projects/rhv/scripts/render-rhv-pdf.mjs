import fs from 'node:fs/promises';
import path from 'node:path';
import mupdf from 'mupdf';

const pdfPath = path.resolve('public/rhv-case-study.pdf');
const outDir = path.resolve('public/rhv');
const targetWidth = 1440;

await fs.mkdir(outDir, { recursive: true });

const doc = mupdf.Document.openDocument(pdfPath);
const pageCount = doc.countPages();
const manifest = [];

for (let index = 0; index < pageCount; index += 1) {
  const page = doc.loadPage(index);
  const bounds = page.getBounds();
  const pageWidth = bounds[2] - bounds[0];
  const pageHeight = bounds[3] - bounds[1];
  const scale = targetWidth / pageWidth;
  const pixmap = page.toPixmap(
    mupdf.Matrix.scale(scale, scale),
    mupdf.ColorSpace.DeviceRGB,
    false,
    true,
  );

  const width = pixmap.getWidth();
  const height = pixmap.getHeight();
  const filename = `rhv-case-study-page-${String(index + 1).padStart(2, '0')}.png`;
  const filePath = path.join(outDir, filename);

  await fs.writeFile(filePath, pixmap.asPNG());
  manifest.push({
    page: index + 1,
    src: `/rhv/${filename}`,
    width,
    height,
    originalWidth: pageWidth,
    originalHeight: pageHeight,
  });

  pixmap.destroy();
  page.destroy();
}

await fs.writeFile(
  path.join(outDir, 'slides.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

doc.destroy();

console.log(`Rendered ${pageCount} RHV case study pages to ${outDir}`);
