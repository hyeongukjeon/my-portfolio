/**
 * Writes src/data/imageSizes.json — { "/images/...": [width, height] } for every
 * raster image under public/images. ProjectDetail uses it to size each figure so
 * that the image and its caption fit on one screen.
 *
 * Runs automatically before `npm start` and `npm run build`. Dependency-free:
 * reads the WebP, PNG and JPEG headers directly.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');
const outFile = path.join(root, 'src', 'data', 'imageSizes.json');

function webpSize(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  return null;
}

function pngSize(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) return null;
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

function jpegSize(buf) {
  if (buf.readUInt16BE(0) !== 0xffd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) { offset += 1; continue; }
    const marker = buf[offset + 1];
    const length = buf.readUInt16BE(offset + 2);
    // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC)
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return [buf.readUInt16BE(offset + 7), buf.readUInt16BE(offset + 5)];
    }
    offset += 2 + length;
  }
  return null;
}

const readers = { '.webp': webpSize, '.png': pngSize, '.jpg': jpegSize, '.jpeg': jpegSize };

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (readers[path.extname(entry.name).toLowerCase()]) out.push(full);
  }
  return out;
}

const sizes = {};
for (const file of walk(path.join(publicDir, 'images')).sort()) {
  const size = readers[path.extname(file).toLowerCase()](fs.readFileSync(file));
  const url = '/' + path.relative(publicDir, file).split(path.sep).join('/');
  if (size) sizes[url] = size;
  else console.warn(`image-sizes: could not read ${url}`);
}

const lines = Object.entries(sizes).map(([url, size]) => `  ${JSON.stringify(url)}: ${JSON.stringify(size)}`);
const json = `{\n${lines.join(',\n')}\n}\n`;
const previous = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
if (json !== previous) fs.writeFileSync(outFile, json);
console.log(`image-sizes: ${Object.keys(sizes).length} images`);
