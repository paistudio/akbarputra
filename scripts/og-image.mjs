// Takes the share picture (public/og.jpg, 1200 x 630) from the top of the home page.
// Run with the dev server up: npm run og
import puppeteer from "puppeteer";

const url = process.argv[2] ?? "http://localhost:4321/";
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto(url, { waitUntil: "networkidle0" });
// Hide the dev toolbar and the section that would be cut off by the bottom edge.
await page.addStyleTag({ content: "astro-dev-toolbar { display: none !important; } #projects { visibility: hidden; }" });
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 88 });
await browser.close();
console.log("Wrote public/og.jpg from " + url);
