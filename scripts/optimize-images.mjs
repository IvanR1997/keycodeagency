import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images", "projects");
const files = (await readdir(dir)).filter((f) => f.endsWith("-raw.png"));

for (const file of files) {
  const slug = file.replace("-raw.png", "");
  const input = path.join(dir, file);
  const output = path.join(dir, `${slug}.webp`);
  await sharp(input).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
  console.log(`optimized -> ${slug}.webp`);
}
