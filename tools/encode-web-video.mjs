// Encodes the web version of the commercial from the full-quality file.
// Usage: npm run web-video
// Needs ffmpeg on PATH. Writes site/assets/cm.mp4 (720x1280, CRF 27).
// The poster (site/assets/cm-poster.jpg) is a frame picked by hand and is not regenerated here.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "commercial", "invisible-ink.mp4");
const assets = path.join(root, "site", "assets");
const outDir = process.argv[2] ? path.resolve(process.argv[2]) : assets;

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (r.error) throw new Error(`ffmpeg did not start: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`ffmpeg exited with code ${r.status}`);
}

ffmpeg(["-i", source, "-vf", "scale=720:1280", "-c:v", "libx264", "-crf", "27", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", path.join(outDir, "cm.mp4")]);
console.log(`[web-video] Wrote cm.mp4 to ${path.relative(root, outDir) || "."}`);
