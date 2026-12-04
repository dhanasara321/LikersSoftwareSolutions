/**
 * Renders the brace favicon at 64px and wraps the PNG in an ICO container so
 * /favicon.ico matches the SVG icon. Run with: node scripts/favicon.mjs
 */
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 64px; height: 64px; }
  body { background: #F2F3F0; display: grid; place-items: center; }
  svg { width: 60px; height: 60px; color: #1E3FFF; }
</style>
</head>
<body>
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M26 13c-6.5 0-7.5 5-7.5 9.5v4.2c0 3.1-1.8 4.3-4.5 4.3 2.7 0 4.5 1.2 4.5 4.3v4.2c0 4.5 1 9.5 7.5 9.5"
      fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
    <path d="M38 13c6.5 0 7.5 5 7.5 9.5v4.2c0 3.1 1.8 4.3 4.5 4.3-2.7 0-4.5 1.2-4.5 4.3v4.2c0 4.5-1 9.5-7.5 9.5"
      fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
    <circle cx="32" cy="31" r="2.2" fill="#0D1117" />
  </svg>
</body>
</html>`;

const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 64, height: 64 } });
await page.setContent(html, { waitUntil: "load" });
await page.waitForTimeout(100);
const png = await page.screenshot();
await browser.close();

// Minimal ICO container holding one 64×64 PNG image.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count

const entry = Buffer.alloc(16);
entry.writeUInt8(64, 0); // width
entry.writeUInt8(64, 1); // height
entry.writeUInt8(0, 2); // palette colours
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // colour planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12); // data offset

await writeFile("public/favicon.ico", Buffer.concat([header, entry, png]));
console.log("Wrote public/favicon.ico");
