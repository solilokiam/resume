// Builds dist/ from src/ and public/. Pass --print to also write print.html,
// the page to save as resume.pdf from a browser.
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");
const content = require("../src/content.js");

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, "public"), dist, { recursive: true });

const write = (name, text) => fs.writeFileSync(path.join(dist, name), text);
const copy = (name) =>
  fs.copyFileSync(path.join(src, name), path.join(dist, name));

fs.mkdirSync(path.join(dist, "fonts"));
for (const font of ["bricolage-grotesque", "instrument-sans"]) {
  fs.copyFileSync(
    require.resolve(
      `@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`,
    ),
    path.join(dist, "fonts", `${font}.woff2`),
  );
}

write("index.html", require("../src/page.js")(content));
write("resume.md", require("../src/markdown.js")(content));
copy("fonts.css");
copy("style.css");
copy("app.js");
copy("motion.js");

if (process.argv.includes("--print")) {
  write("print.html", require("../src/print.js")(content));
  copy("print.css");
}

console.log("Built dist/");
