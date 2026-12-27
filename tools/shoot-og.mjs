// Renders source/og.html at 1200x630 and writes site/og.jpg.
// Usage: npm run og
// Needs Google Chrome installed (playwright-core drives the installed browser; nothing is downloaded).
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "source", "og.html");
const target = path.join(root, "site", "og.jpg");

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  page.on("pageerror", (e) => console.error(`[og] Page error: ${e.message}`));
  await page.goto(pathToFileURL(source).href);
  // Web fonts decide every size on the card, so wait for them before the shot.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: target, type: "jpeg", quality: 90 });
  console.log(`[og] Wrote ${path.relative(root, target)}`);
} finally {
  await browser.close();
}
