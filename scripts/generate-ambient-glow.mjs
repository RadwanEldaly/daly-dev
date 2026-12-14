import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve(process.cwd(), "public/images/ambient");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Deterministic fast PRNG (xorshift32) for consistent film grain
function makeRng(seed = 20261125) {
  let state = seed >>> 0;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

function gaussian2D(nx, ny, cx, cy, angleDeg, sx, sy) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = nx - cx;
  const dy = ny - cy;
  const rx = (dx * cos + dy * sin) / sx;
  const ry = (-dx * sin + dy * cos) / sy;
  return Math.exp(-0.5 * (rx * rx + ry * ry));
}

function clampByte(v) {
  return v <= 0 ? 0 : v >= 255 ? 255 : Math.round(v);
}

/**
 * Generates an asymmetric gold-and-silver ambient backdrop on near-black (#0A0A0A)
 * with an intentional dark gap between bands, dark edges/corners, and baked film grain.
 *
 * Targets:
 *  - Gold/amber peak: rgb(190-215, 140-165, 55-80)
 *  - Silver/steel peak: rgb(140-170, 155-180, 180-205)
 */
async function buildVariant({ name, width, height, silverCfg, goldCfg }) {
  const pixels = Buffer.alloc(width * height * 3);
  const rand = makeRng(name === "desktop" ? 133701 : 133702);

  let maxSilverLum = 0;
  let peakSilverRgb = [0, 0, 0];
  let maxGoldLum = 0;
  let peakGoldRgb = [0, 0, 0];

  for (let y = 0; y < height; y++) {
    const ny = y / (height - 1);
    // Edge darkening envelope: keeps corners and outer edges cleanly near-black
    const edgeX = Math.sin(Math.PI * Math.min(1, Math.max(0, (nxClamp(0.5))))); // unused placeholder
    void edgeX;

    for (let x = 0; x < width; x++) {
      const nx = x / (width - 1);

      // Soft asymmetric edge vignette (strongly preserves dark corners & bottom seam)
      const vx = Math.pow(Math.sin(Math.PI * nx), 0.42);
      const vy = Math.pow(Math.sin(Math.PI * ny), 0.48);
      const vignette = Math.min(1, vx * vy * 1.15);

      // Upper-left to center cool silver / steel-blue haze (unclipped smooth blend -> zero plateau rings)
      const sMain = gaussian2D(nx, ny, silverCfg.cx, silverCfg.cy, silverCfg.angle, silverCfg.sx, silverCfg.sy);
      const sTail = gaussian2D(
        nx,
        ny,
        silverCfg.cx + 0.14,
        silverCfg.cy + 0.06,
        silverCfg.angle + 8,
        silverCfg.sx * 1.05,
        silverCfg.sy * 0.78
      );
      const silverRaw = (sMain * 0.74 + sTail * 0.22) * vignette;
      const silverWeight = Math.min(0.96, silverRaw);

      // Lower-middle toward right warm gold / amber diagonal light band
      const gCore = gaussian2D(nx, ny, goldCfg.cx, goldCfg.cy, goldCfg.angle, goldCfg.sx, goldCfg.sy);
      const gHalo = gaussian2D(
        nx,
        ny,
        goldCfg.cx - 0.06,
        goldCfg.cy + 0.03,
        goldCfg.angle - 4,
        goldCfg.sx * 1.45,
        goldCfg.sy * 1.65
      );
      const goldRaw = (gCore * 0.74 + gHalo * 0.22) * vignette;
      const goldWeight = Math.min(0.96, goldRaw);

      // Clean dark diagonal trough between upper-left silver and lower-right gold
      const trough = gaussian2D(nx, ny, 0.47, 0.46, -20, 0.46, 0.14);
      const gapAtten = 1 - 0.56 * trough;

      const sw = silverWeight * gapAtten;
      const gw = goldWeight * gapAtten;

      // Subtle baked fine film grain (triangular PDF for smooth film texture)
      const grainUnit = rand() + rand() - 1; // [-1, 1]
      const grainAmp = 2.6 + 4.0 * Math.max(sw, gw);
      const grain = grainUnit * grainAmp;

      const r = 10 + sw * 176 + gw * 218 + grain;
      const g = 10 + sw * 200 + gw * 160 + grain;
      const b = 10 + sw * 238 + gw * 56 + grain;

      const cr = clampByte(r);
      const cg = clampByte(g);
      const cb = clampByte(b);

      const idx = (y * width + x) * 3;
      pixels[idx] = cr;
      pixels[idx + 1] = cg;
      pixels[idx + 2] = cb;

      if (sw > gw && sw > 0.2) {
        const lum = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;
        if (lum > maxSilverLum) {
          maxSilverLum = lum;
          peakSilverRgb = [cr, cg, cb];
        }
      }
      if (gw > sw && gw > 0.2) {
        const lum = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;
        if (lum > maxGoldLum) {
          maxGoldLum = lum;
          peakGoldRgb = [cr, cg, cb];
        }
      }
    }
  }

  const baseImg = sharp(pixels, { raw: { width, height, channels: 3 } });

  const webpPath = path.join(OUT_DIR, `ambient-${name}.webp`);
  const avifPath = path.join(OUT_DIR, `ambient-${name}.avif`);

  await baseImg.clone().webp({ quality: 88, effort: 6 }).toFile(webpPath);
  await baseImg.clone().avif({ quality: 72, effort: 6 }).toFile(avifPath);

  const webpSizeKb = (fs.statSync(webpPath).size / 1024).toFixed(1);
  const avifSizeKb = (fs.statSync(avifPath).size / 1024).toFixed(1);

  console.log({
    name,
    width,
    height,
    peakSilverRgb,
    peakGoldRgb,
    webp: `${webpSizeKb} KB`,
    avif: `${avifSizeKb} KB`,
  });
}

function nxClamp(v) {
  return v;
}

await buildVariant({
  name: "desktop",
  width: 1600,
  height: 900,
  silverCfg: { cx: 0.28, cy: 0.28, angle: -18, sx: 0.24, sy: 0.22 },
  goldCfg: { cx: 0.67, cy: 0.63, angle: -20, sx: 0.25, sy: 0.14 },
});

await buildVariant({
  name: "mobile",
  width: 800,
  height: 1000,
  silverCfg: { cx: 0.32, cy: 0.25, angle: -16, sx: 0.27, sy: 0.19 },
  goldCfg: { cx: 0.64, cy: 0.64, angle: -18, sx: 0.28, sy: 0.15 },
});
