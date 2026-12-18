// Converts the original product photos into web-sized WebP assets.
// Usage: node scripts/process-images.mjs <folder-with-originals>
import sharp from "sharp";
import path from "node:path";

const src = process.argv[2] ?? "originals";
const out = "public/images";
const f = (n) => path.join(src, n);

// A plain patch of the poster's green texture, feathered at the edges,
// used to paint over the "100%" badge and tilak that sit beside the logo.
async function greenPatch(w, h) {
  const patch = await sharp(f("1.jpg")).extract({ left: 140, top: 440, width: 300, height: 240 }).resize(w, h).toBuffer();
  const feather = Buffer.from(
    `<svg width="${w}" height="${h}"><defs><filter id="b"><feGaussianBlur stdDeviation="${Math.min(w, h) * 0.08}"/></filter></defs>` +
      `<rect x="${w * 0.12}" y="${h * 0.12}" width="${w * 0.76}" height="${h * 0.76}" rx="${Math.min(w, h) * 0.2}" fill="#fff" filter="url(#b)"/></svg>`
  );
  return sharp(patch).ensureAlpha().composite([{ input: feather, blend: "dest-in" }]).png().toBuffer();
}

async function cleanPoster() {
  return sharp(f("1.jpg"))
    .composite([
      { input: await greenPatch(560, 460), left: 1820, top: 1180 }, // 100% badge
      { input: await greenPatch(700, 420), left: 40, top: 1215 }, // tilak mark
    ])
    .toBuffer();
}

const jobs = [
  { in: "poster-clean", out: "logo-emblem.webp", extract: { left: 420, top: 430, width: 1900, height: 1110 }, width: 1400 },
  { in: "1.jpg", out: "cow-calf.webp", extract: { left: 120, top: 1760, width: 960, height: 900 }, width: 900 },
  { in: "1.jpg", out: "poster.webp", width: 1200 },
  { in: "2.jpg", out: "jar-tall-front.webp", extract: { left: 800, top: 650, width: 2800, height: 5550 }, width: 1000 },
  { in: "3.jpg", out: "jar-tall-back.webp", extract: { left: 750, top: 450, width: 2900, height: 5700 }, width: 1000 },
  { in: "6.jpg", out: "jar-small-front.webp", extract: { left: 450, top: 750, width: 3350, height: 4850 }, width: 1000 },
  { in: "7.jpg", out: "jar-small-back.webp", extract: { left: 350, top: 750, width: 3250, height: 4700 }, width: 1000 },
  { in: "4.jpg", out: "lid-medallion.webp", extract: { left: 317, top: 1260, width: 3600, height: 3600 }, width: 900, circle: true },
  { in: "4.jpg", out: "lid-photo.webp", width: 1100 },
];

const posterClean = await cleanPoster();

for (const j of jobs) {
  let img = sharp(j.in === "poster-clean" ? posterClean : f(j.in)).rotate();
  if (j.extract) img = img.extract(j.extract);
  img = img.resize({ width: j.width, withoutEnlargement: true });
  if (j.circle) {
    const s = j.width;
    const mask = Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}" fill="#fff"/></svg>`);
    img = sharp(await img.png().toBuffer()).composite([{ input: mask, blend: "dest-in" }]);
  }
  await img.webp({ quality: 82 }).toFile(path.join(out, j.out));
  console.log("✓", j.out);
}
