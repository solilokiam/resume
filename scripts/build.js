// Builds dist/ from src/ and public/. English goes at the root and
// the other languages in a folder each. Pass --print to also write print.html,
// which generatePdf.js turns into resume.pdf.
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");
const { LANGUAGES, content } = require("../src/content.js");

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

const print = process.argv.includes("--print");
for (const lang of LANGUAGES) {
  const folder = lang === LANGUAGES[0] ? "" : `${lang}/`;
  const c = content(lang);
  fs.mkdirSync(path.join(dist, folder), { recursive: true });
  write(`${folder}index.html`, require("../src/page.js")(c));
  write(`${folder}resume.md`, require("../src/markdown.js")(c));
  if (print) write(`${folder}print.html`, require("../src/print.js")(c));
}
copy("fonts.css");
copy("style.css");
copy("app.js");
copy("motion.js");

if (print) copy("print.css");

console.log("Built dist/");
