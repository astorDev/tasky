const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");

const [inputFile, outputFile] = process.argv.slice(2);

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2,
    });
    await page.goto(pathToFileURL(resolve(inputFile)).href);
    await page.locator(".fc-timegrid").waitFor();
    await page.screenshot({ path: resolve(outputFile) });
  } finally {
    await browser.close();
  }
})();
