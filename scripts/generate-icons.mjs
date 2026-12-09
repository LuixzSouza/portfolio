// Gera os ícones PNG (apple-touch + PWA) a partir da marca "<LS/>".
// Uso: node scripts/generate-icons.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const svg = (size) => Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0a0a0a"/>
  <text x="256" y="300" text-anchor="middle" font-family="Helvetica, Arial, sans-serif"
        font-weight="700" font-size="150" fill="#ffffff" letter-spacing="-6">
    <tspan fill-opacity="0.35">&lt;</tspan>LS<tspan fill-opacity="0.35">/&gt;</tspan>
  </text>
</svg>`);

await mkdir("public/icons/app", { recursive: true });
for (const size of [180, 192, 512]) {
  await sharp(svg(size)).png().toFile(`public/icons/app/icon-${size}.png`);
  console.log(`icon-${size}.png`);
}
