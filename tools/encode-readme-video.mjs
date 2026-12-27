// Encodes the silent, looping preview of the commercial that README.md shows.
// Usage: npm run readme-video
// Needs ffmpeg on PATH. Writes docs/images/commercial.webp (animated WebP, 270x480, 12 fps).
// GitHub cannot play an mp4 that lives in the repo inside a README, so the README shows this and links to the mp4.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "commercial", "invisible-ink.mp4");
const target = path.join(root, "docs", "images", "commercial.webp");

const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", source, "-vf", "fps=12,scale=270:480:flags=lanczos", "-c:v", "libwebp", "-loop", "0", "-q:v", "55", "-an", target], { stdio: "inherit" });
if (r.error) throw new Error(`ffmpeg did not start: ${r.error.message}`);
if (r.status !== 0) throw new Error(`ffmpeg exited with code ${r.status}`);
console.log(`[readme] Wrote ${path.relative(root, target)}`);
