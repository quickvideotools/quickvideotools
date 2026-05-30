// One-off generator for temporary brand PNG placeholders.
// Produces a dark-navy canvas with a gradient rounded "play" mark.
// Replace the output files with real artwork when ready.
import { deflateSync, crc32 } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "public", "brand");
mkdirSync(outDir, { recursive: true });

const NAVY = [6, 9, 18];
const ELECTRIC = [59, 130, 246];
const CYAN = [34, 211, 238];

const lerp = (a, b, t) => Math.round(a + (b - a) * t);

function png(width, height, paint) {
  const channels = 4;
  const raw = Buffer.alloc((width * channels + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * channels + 1);
    raw[rowStart] = 0; // filter: none
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = paint(x, y, width, height);
      const o = rowStart + 1 + x * channels;
      raw[o] = r;
      raw[o + 1] = g;
      raw[o + 2] = b;
      raw[o + 3] = a;
    }
  }

  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, "ascii");
    const body = Buffer.concat([typeBuf, data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body) >>> 0, 0);
    return Buffer.concat([len, body, crc]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

// Rounded-square mark with a centered play triangle, transparent outside.
function mark(transparentBg) {
  return (x, y, w, h) => {
    const size = Math.min(w, h);
    const pad = size * 0.16;
    const left = (w - size) / 2 + pad;
    const top = (h - size) / 2 + pad;
    const side = size - pad * 2;
    const radius = side * 0.28;

    const inRounded = () => {
      const px = x - left;
      const py = y - top;
      if (px < 0 || py < 0 || px > side || py > side) return false;
      const cx = Math.min(Math.max(px, radius), side - radius);
      const cy = Math.min(Math.max(py, radius), side - radius);
      return (px - cx) ** 2 + (py - cy) ** 2 <= radius ** 2;
    };

    if (!inRounded()) {
      return transparentBg ? [0, 0, 0, 0] : [...NAVY, 255];
    }

    // Gradient diagonal electric -> cyan
    const t = (x - left + (y - top)) / (side * 2);
    const r = lerp(ELECTRIC[0], CYAN[0], t);
    const g = lerp(ELECTRIC[1], CYAN[1], t);
    const b = lerp(ELECTRIC[2], CYAN[2], t);

    // Play triangle in the center
    const tx = x - (left + side / 2);
    const ty = y - (top + side / 2);
    const tri =
      tx >= -side * 0.16 &&
      tx <= side * 0.22 &&
      Math.abs(ty) <= (side * 0.24) * (1 - (tx + side * 0.16) / (side * 0.42));
    if (tri) return [255, 255, 255, 255];

    return [r, g, b, 255];
  };
}

writeFileSync(join(outDir, "favicon.png"), png(64, 64, mark(false)));
writeFileSync(join(outDir, "quickvideotools-icon.png"), png(256, 256, mark(false)));
writeFileSync(join(outDir, "quickvideotools-logo.png"), png(640, 180, mark(true)));

console.log("Wrote favicon.png, quickvideotools-icon.png, quickvideotools-logo.png");
