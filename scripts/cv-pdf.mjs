// Prints the /cv-print page to public/cv.pdf with the print stylesheet.
// Needs the dev server running (astro dev --background). Usage: npm run cv:pdf [url]
import puppeteer from "puppeteer";

const url = process.argv[2] ?? "http://localhost:4321/cv-print";
const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.querySelectorAll(".cv-sheet").length > 0);
  await new Promise((r) => setTimeout(r, 300));
  await page.pdf({
    path: "public/cv.pdf", preferCSSPageSize: true, printBackground: true,
  });
  console.log("Wrote public/cv.pdf from", url);
} finally {
  await browser.close();
}
