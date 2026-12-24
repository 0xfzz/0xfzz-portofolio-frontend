import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "content", "assets", "landing-page", "person.jpg");
const outputDir = path.join(root, "public", "images");
const widths = [128, 256];

await mkdir(outputDir, { recursive: true });

for (const width of widths) {
  const base = path.join(outputDir, `hero-avatar-${width}`);
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .avif({ quality: 55, effort: 6 })
    .toFile(`${base}.avif`);
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(`${base}.webp`);
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${base}.jpg`);
}

console.log(`Generated hero avatar variants (${widths.join(", ")}px) in public/images`);
