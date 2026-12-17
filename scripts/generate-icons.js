/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const svgPath = path.resolve(__dirname, '../public/brand/logo-icon-primary.svg');
const svgBuffer = fs.readFileSync(svgPath);

const CREAM_BG = { r: 249, g: 247, b: 234, alpha: 1 }; // #F9F7EA
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

function pngToIco(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, pngBuf]);
}

async function renderIcon(outRelPath, size, { bg, paddingRatio = 0 }) {
  const outPath = path.resolve(__dirname, '..', outRelPath);
  const inner = Math.round(size * (1 - paddingRatio * 2));
  const resized = await sharp(svgBuffer, { density: 300 })
    .resize(inner, inner, { fit: 'contain', background: TRANSPARENT })
    .png()
    .toBuffer();

  const canvas = sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bg,
    },
  });

  await canvas
    .composite([{ input: resized, gravity: 'centre' }])
    .png()
    .toFile(outPath);

  console.log(`Generated ${outRelPath} (${size}x${size})`);
}

async function main() {
  fs.mkdirSync(path.resolve(__dirname, '../public/icons'), { recursive: true });

  await renderIcon('public/icons/icon-192.png', 192, { bg: CREAM_BG, paddingRatio: 0.14 });
  await renderIcon('public/icons/icon-512.png', 512, { bg: CREAM_BG, paddingRatio: 0.12 });
  await renderIcon('public/icons/apple-touch-icon.png', 180, { bg: CREAM_BG, paddingRatio: 0.12 });
  await renderIcon('src/app/apple-icon.png', 180, { bg: CREAM_BG, paddingRatio: 0.12 });
  await renderIcon('public/icons/favicon-32x32.png', 32, { bg: TRANSPARENT, paddingRatio: 0.04 });
  await renderIcon('public/icons/favicon.png', 32, { bg: TRANSPARENT, paddingRatio: 0.04 });
  await renderIcon('src/app/icon.png', 64, { bg: TRANSPARENT, paddingRatio: 0.04 });

  const fav32Buf = fs.readFileSync(path.resolve(__dirname, '../public/icons/favicon-32x32.png'));
  fs.writeFileSync(path.resolve(__dirname, '../src/app/favicon.ico'), pngToIco(fav32Buf, 32));
  console.log('Generated src/app/favicon.ico (32x32)');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
