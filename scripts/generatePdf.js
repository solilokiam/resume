const path = require("node:path");
const { pathToFileURL } = require("node:url");
const puppeteer = require("puppeteer");

(async () => {
  // Renders the local build, so the PDF reflects edits without a deploy.
  const input = path.resolve(__dirname, "../dist/print.html");
  const output = path.resolve(__dirname, "../public/resume.pdf");

  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(input).href, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: output,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true,
    });
  } finally {
    await browser.close();
  }

  console.log(`PDF generated at: ${output}`);
})();
