const sharp = require('sharp');
const fs = require('fs');

function createIcoFromPng(pngBuffer) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = icon
  header.writeUInt16LE(1, 4); // count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(64, 0); // width
  entry.writeUInt8(64, 1); // height
  entry.writeUInt8(0, 2); // color count
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bit count
  entry.writeUInt32LE(pngBuffer.length, 8); // bytes in resource
  entry.writeUInt32LE(6 + 16, 12); // image offset

  return Buffer.concat([header, entry, pngBuffer]);
}

(async () => {
  const inputPath = 'company-logo.jpeg';
  const outputPath = 'public/favicon.ico';

  if (!fs.existsSync(inputPath)) {
    console.error(`Input file not found: ${inputPath}`);
    process.exit(1);
  }

  try {
    const pngBuffer = await sharp(inputPath)
      .resize(64, 64, { fit: 'cover' })
      .png()
      .toBuffer();

    const icoBuffer = createIcoFromPng(pngBuffer);
    fs.writeFileSync(outputPath, icoBuffer);
    console.log(`Created ${outputPath}`);
  } catch (error) {
    console.error('Error generating favicon:', error);
    process.exit(1);
  }
})();
