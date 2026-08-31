import sharp from "sharp";
import path from "node:path";

const src = path.join(process.cwd(), "public", "images", "logo", "logo-mark-dark.png");
const appDir = path.join(process.cwd(), "app");

async function withPadding(size, pad) {
  const inner = size - pad * 2;
  return sharp({
    create: { width: size, height: size, channels: 4, background: "#ffffff" },
  })
    .composite([
      {
        input: await sharp(src).resize(inner, inner, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer(),
        top: pad,
        left: pad,
      },
    ])
    .png()
    .toBuffer();
}

const icon = await withPadding(512, 70);
await sharp(icon).toFile(path.join(appDir, "icon.png"));

const appleIcon = await withPadding(180, 22);
await sharp(appleIcon).toFile(path.join(appDir, "apple-icon.png"));

console.log("icons generated");
