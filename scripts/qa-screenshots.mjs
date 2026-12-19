import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "docs", "qa");
const base = "http://127.0.0.1:3456";

const pages = [
  ["home", "/"],
  ["work-with-me", "/work-with-me/"],
  ["escape-velocity", "/escape-velocity/"],
  ["blog-index", "/blog/"],
  ["about", "/about/"],
  ["post", "/blog/003-build-a-lamp/"],
];
const widths = [390, 1280];

const server = spawn("npx", ["--yes", "serve", "out", "-l", "3456"], {
  cwd: root,
  stdio: "ignore",
});

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

try {
  await sleep(2500);
  const browser = await chromium.launch();
  for (const [name, route] of pages) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      await page.screenshot({
        path: join(outDir, `${name}-${width}.png`),
        fullPage: true,
      });
      await page.close();
    }
  }
  await browser.close();
  console.log("Wrote QA screenshots to docs/qa/");
} finally {
  server.kill();
}