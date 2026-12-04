/**
 * Builds the social preview image and Apple touch icon from the real brand
 * typography. Run with: node scripts/og.mjs
 */
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const serifNormal = await readFile(
  "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
);
const serifItalic = await readFile(
  "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
);
const sans = await readFile(
  "node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
);

const fontCss = `
  @font-face {
    font-family: "Instrument Serif";
    font-style: normal;
    font-weight: 400;
    src: url(data:font/woff2;base64,${serifNormal.toString("base64")}) format("woff2");
  }
  @font-face {
    font-family: "Instrument Serif";
    font-style: italic;
    font-weight: 400;
    src: url(data:font/woff2;base64,${serifItalic.toString("base64")}) format("woff2");
  }
  @font-face {
    font-family: "Instrument Sans";
    font-style: normal;
    font-weight: 400 700;
    src: url(data:font/woff2;base64,${sans.toString("base64")}) format("woff2");
  }
`;

const bracePaths = `
  <path d="M62 8C46 8 43.5 20 43.5 31v10.5c0 7.7-4.4 10.7-11 10.7 6.6 0 11 3 11 10.7V74c0 11 2.5 23 18.5 23"
    fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
  <path d="M94 8c16 0 18.5 12 18.5 23v10.5c0 7.7 4.4 10.7 11 10.7-6.6 0-11 3-11 10.7V74c0 11-2.5 23-18.5 23"
    fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
`;

const ogHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  ${fontCss}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    background: #F2F3F0;
    color: #0D1117;
    font-family: "Instrument Sans", sans-serif;
    position: relative;
    overflow: hidden;
    padding: 64px 72px;
    display: flex;
    flex-direction: column;
  }
  .top { display: flex; align-items: flex-start; justify-content: space-between; }
  .logo { display: flex; align-items: center; gap: 10px; font-family: "Instrument Serif", serif; font-size: 34px; letter-spacing: -0.01em; }
  .logo .brace { color: #1E3FFF; font-size: 40px; font-weight: 400; transform: translateY(-2px); }
  .logo small { display: block; margin-top: 3px; font-family: "Instrument Sans", sans-serif; font-size: 9px; letter-spacing: 0.3em; color: rgba(13,17,23,0.45); }
  .place { padding-top: 6px; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(13,17,23,0.45); }
  .main { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 40px; padding-top: 18px; }
  h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 116px; line-height: 0.88; letter-spacing: -0.035em; }
  h1 em { font-style: italic; color: #1E3FFF; }
  .art { position: relative; width: 280px; height: 360px; border: 1px solid rgba(13,17,23,0.18); flex: none; margin-right: 14px; display: flex; align-items: center; justify-content: center; }
  .art svg { width: 176px; height: 176px; color: #0D1117; }
  .art .core { position: absolute; width: 34px; height: 34px; background: #0D1117; transform: rotate(45deg); }
  .art .tick { position: absolute; top: -3px; right: -3px; width: 6px; height: 6px; background: #1E3FFF; border-radius: 50%; }
  .foot { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(13,17,23,0.2); padding-top: 18px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(13,17,23,0.5); }
  .foot span.mid { color: rgba(13,17,23,0.38); }
</style>
</head>
<body>
  <div class="top">
    <div class="logo">
      <span class="brace">{</span>
      <span>Liker's<small>Software Solutions</small></span>
      <span class="brace">}</span>
    </div>
    <div class="place">Chennai · Tamil Nadu</div>
  </div>

  <div class="main">
    <h1>Software,<br />built to <em>hold.</em></h1>
    <div class="art">
      <span class="tick"></span>
      <svg viewBox="0 0 156 102" fill="none" xmlns="http://www.w3.org/2000/svg">${bracePaths}</svg>
      <span class="core"></span>
    </div>
  </div>

  <div class="foot">
    <span>Websites · Applications · Training</span>
    <span class="mid">Software studio</span>
    <span>likerssoftwaresolutions.com</span>
  </div>
</body>
</html>`;

const iconHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 180px; height: 180px; }
  body { background: #F2F3F0; display: grid; place-items: center; }
  svg { width: 116px; height: 116px; color: #1E3FFF; }
</style>
</head>
<body>
  <svg viewBox="0 0 156 102" fill="none" xmlns="http://www.w3.org/2000/svg">${bracePaths}
    <circle cx="78" cy="51" r="3.4" fill="#0D1117" />
  </svg>
</body>
</html>`;

const browser = await chromium.launch({ executablePath, headless: true });

const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await ogPage.setContent(ogHtml, { waitUntil: "load" });
await ogPage.evaluate(() => document.fonts.ready);
await ogPage.waitForTimeout(200);
await ogPage.screenshot({ path: "public/og-image.png" });

const iconPage = await browser.newPage({ viewport: { width: 180, height: 180 } });
await iconPage.setContent(iconHtml, { waitUntil: "load" });
await iconPage.waitForTimeout(120);
await iconPage.screenshot({ path: "public/apple-touch-icon.png" });

await browser.close();
console.log("Wrote public/og-image.png and public/apple-touch-icon.png");
