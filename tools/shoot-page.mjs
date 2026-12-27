// Takes screenshots of site/index.html so a change can be checked by eye.
// Usage:
//   node tools/shoot-page.mjs                 phone and desktop, six scroll positions each
//   node tools/shoot-page.mjs --opening       the opening tapes and the colour flood, frame by frame
//   node tools/shoot-page.mjs --hash still    load with a URL hash (#awake or #still)
// Shots go to out/ (not committed). Needs Google Chrome installed.
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const args = process.argv.slice(2);
const opening = args.includes("--opening");
const hash = args.includes("--hash") ? `#${args[args.indexOf("--hash") + 1]}` : "";
const url = pathToFileURL(path.join(root, "site", "index.html")).href + hash;
const sizes = [["phone", 390, 844], ["desktop", 1440, 900]];

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
try {
  for (const [name, width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height } });
    page.on("pageerror", (e) => console.error(`[shoot] Page error: ${e.message}`));
    await page.goto(url);
    if (opening) {
      // Frames from the first tape to the settled coloured page.
      await page.waitForFunction(() => document.getElementById("intro")?.classList.contains("go"));
      const start = Date.now();
      for (const ms of [250, 560, 880, 1500, 2150, 2300, 2450, 2700, 3500]) {
        await page.waitForTimeout(Math.max(0, ms - (Date.now() - start)));
        await page.screenshot({ path: path.join(out, `${name}-opening-${String(ms).padStart(4, "0")}.png`) });
      }
    } else {
      if (hash !== "#still") await page.waitForFunction(() => document.documentElement.dataset.awake === "1");
      await page.waitForTimeout(2500);
      const full = await page.evaluate(() => document.documentElement.scrollHeight);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log(`[shoot] ${name} ${width}x${height}: page height ${full}px, horizontal overflow ${overflow}px`);
      for (let i = 0; i < 6; i++) {
        await page.evaluate((y) => scrollTo(0, y), Math.round(((full - height) * i) / 5));
        await page.waitForTimeout(700);
        await page.screenshot({ path: path.join(out, `${name}-${i + 1}.png`) });
      }
    }
    await page.close();
  }
  console.log(`[shoot] Wrote shots to ${path.relative(root, out)}`);
} finally {
  await browser.close();
}
