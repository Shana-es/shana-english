// WEBDEANNAMERAKI-GALLERY-003 STEP 1
// Globs public/gallery/*, reads dimensions, writes lib/gallery.json.
// Wired to "prebuild" so it regenerates on every build — no manual edits.
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { imageSize } from "image-size";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const galleryDir = join(root, "public", "gallery");
const outFile = join(root, "lib", "gallery.json");
const altFile = join(root, "lib", "gallery-alt.json");

const EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Curated per-image alt text. Merged in here so a rebuild never clobbers it;
// edit lib/gallery-alt.json to add/adjust descriptions for new images.
const altMap = existsSync(altFile)
  ? JSON.parse(readFileSync(altFile, "utf8"))
  : {};
const DEFAULT_ALT = "English lesson card by Shamim Esfandiyar";

const files = existsSync(galleryDir)
  ? readdirSync(galleryDir)
      .filter((f) => EXTS.has(extname(f).toLowerCase()))
      .sort() // filename order — prefix names (01-, 02-) to control display order
  : [];

const missingAlt = [];
const manifest = files.map((file) => {
  const { width, height } = imageSize(readFileSync(join(galleryDir, file)));
  if (!altMap[file]) missingAlt.push(file);
  return {
    src: `/gallery/${file}`,
    width,
    height,
    alt: altMap[file] || DEFAULT_ALT,
  };
});
if (missingAlt.length)
  console.warn(
    `  ⚠ ${missingAlt.length} image(s) using default alt (add to lib/gallery-alt.json): ${missingAlt.join(", ")}`
  );

if (!existsSync(dirname(outFile))) mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(manifest, null, 2) + "\n");
console.log(`gallery manifest: ${manifest.length} image(s) -> lib/gallery.json`);
