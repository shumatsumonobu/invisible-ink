// Takes the phone screenshots of the page that README.md shows, into docs/images/.
// Usage: npm run readme-shots
// Needs Google Chrome installed.
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "docs", "images");
const base = pathToFileURL(path.join(root, "site", "index.html")).href;
const size = { width: 390, height: 844 };
const shot = (page, name) => page.screenshot({ path: path.join(out, name), type: "jpeg", quality: 85 });

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
try {
  // 1. The opening tapes, all four on screen.
  let page = await browser.newPage({ viewport: size });
  await page.goto(base);
  await page.waitForFunction(() => document.getElementById("intro")?.classList.contains("go"));
  await page.waitForTimeout(1600);
  await shot(page, "page-1-opening.jpg");
  await page.close();

  // 2. The white page, before colour.
  page = await browser.newPage({ viewport: size });
  await page.goto(`${base}#still`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  await shot(page, "page-2-invisible.jpg");
  await page.close();

  // 3 to 5. The coloured page: hero, product, end.
  page = await browser.newPage({ viewport: size });
  await page.goto(`${base}#awake`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2500);
  await shot(page, "page-3-found.jpg");
  for (const [selector, name] of [[".product", "page-4-product.jpg"], [".end", "page-5-end.jpg"]]) {
    await page.evaluate((s) => document.querySelector(s).scrollIntoView(), selector);
    await page.waitForTimeout(900);
    await shot(page, name);
  }
  await page.close();
  console.log(`[readme] Wrote 5 shots to ${path.relative(root, out)}`);
} finally {
  await browser.close();
}
