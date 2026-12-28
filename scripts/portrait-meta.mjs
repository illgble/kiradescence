/**
 * Build-time portrait metadata.
 * Reads EXIF date and GPS from each portrait image, reverse-geocodes GPS
 * at build time with a cached lookup, and writes resized gallery copies.
 * Tina date/location overrides are applied later, when the page renders.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import exifr from "exifr";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const portraitDir = path.join(root, "src/content/portrait");
const publicDir = path.join(root, "public");
const derivedDir = path.join(publicDir, "_derived");
const outFile = path.join(root, "src/generated/portrait-meta.json");
const cacheFile = path.join(root, ".cache/geocode-cache.json");

function localPath(src) {
  if (!src || typeof src !== "string") return null;
  if (src.startsWith("http://") || src.startsWith("https://")) return null;
  const clean = src.split("?")[0].replace(/^\//, "");
  return path.join(publicDir, clean);
}

function formatPlace(address) {
  if (!address) return "";
  const city = address.city || address.town || address.village || address.hamlet || address.municipality || "";
  const region = address.state || address.region || "";
  const country = address.country || "";
  if (city && region) return `${city}, ${region}`;
  if (city && country) return `${city}, ${country}`;
  return city || region || country;
}

async function readCache() {
  try {
    return JSON.parse(await readFile(cacheFile, "utf8"));
  } catch {
    return {};
  }
}

async function lookup(lat, lon) {
  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("zoom", "10");
  const response = await fetch(url, {
    headers: { "User-Agent": "kiradescence-build/1.0 (https://kiradescence.com)" },
  });
  if (!response.ok) throw new Error(`Nominatim returned ${response.status}`);
  const body = await response.json();
  return body.address ?? null;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function derive(src, file) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"].includes(ext)) {
    return { src, srcset: "", width: null, height: null };
  }
  const image = sharp(file, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  const width = meta.width ?? null;
  const height = meta.height ?? null;
  const base = path.basename(file, ext).replace(/[^a-zA-Z0-9_-]+/g, "-");
  const widths = [480, 960].filter((size) => !width || size < width);
  const parts = [];
  for (const size of widths) {
    const name = `${base}-${size}.webp`;
    await sharp(file, { failOn: "none" })
      .rotate()
      .resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(derivedDir, name));
    parts.push(`/_derived/${name} ${size}w`);
  }
  if (width) parts.push(`${src} ${width}w`);
  return { src, srcset: parts.join(", "), width, height };
}

async function main() {
  await mkdir(path.dirname(outFile), { recursive: true });
  await mkdir(derivedDir, { recursive: true });
  await mkdir(path.dirname(cacheFile), { recursive: true });

  const files = (await readdir(portraitDir)).filter((name) => name.endsWith(".json"));
  const cache = await readCache();
  const pending = [];
  const records = {};

  for (const name of files) {
    const portrait = JSON.parse(await readFile(path.join(portraitDir, name), "utf8"));
    const id = name.replace(/\.json$/, "");
    const file = localPath(portrait.image);
    const record = {
      exifDate: "",
      exifLocation: "",
      srcset: "",
      width: null,
      height: null,
    };

    if (file) {
      try {
        const exif = await exifr.parse(file, { gps: true });
        const taken = exif?.DateTimeOriginal || exif?.CreateDate;
        if (taken) record.exifDate = new Date(taken).toISOString();
        if (typeof exif?.latitude === "number" && typeof exif?.longitude === "number") {
          pending.push({ id, lat: exif.latitude, lon: exif.longitude });
        }
      } catch {
        // SVG placeholders and files without EXIF are fine.
      }
      try {
        const derived = await derive(portrait.image, file);
        record.srcset = derived.srcset;
        record.width = derived.width;
        record.height = derived.height;
      } catch (error) {
        console.warn(`Could not resize ${portrait.image}:`, error.message);
      }
    }
    records[id] = record;
  }

  if (pending.length > 0) {
    try {
      for (const point of pending) {
        const key = `${point.lat.toFixed(4)},${point.lon.toFixed(4)}`;
        if (!cache[key]) {
          const place = await lookup(point.lat, point.lon);
          cache[key] = formatPlace(place);
          await wait(1100);
        }
        records[point.id].exifLocation = cache[key] || "";
      }
      await writeFile(cacheFile, JSON.stringify(cache, null, 2));
    } catch (error) {
      console.warn("Reverse geocoding skipped:", error.message);
    }
  }

  await writeFile(outFile, JSON.stringify(records, null, 2));
  console.log(`Wrote portrait metadata for ${files.length} portraits`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
