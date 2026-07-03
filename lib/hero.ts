import { existsSync } from "node:fs";
import { join } from "node:path";

// Hero portrait: public/portrait.jpg if present, else null (Hero falls back to
// the gradient panel). It lives in public/ root, not public/gallery/, so it is
// never double-shown in the lessons grid.
export function portraitSrc(): string | null {
  if (existsSync(join(process.cwd(), "public", "portrait.jpg"))) return "/portrait.jpg";
  return null;
}
