# Welcome to my resume

My personal resume: a static dashboard page, an A4 PDF and a Markdown version,
all generated from one content file. No framework.

## Getting Started

```bash
npm install
npm run build      # writes dist/
open dist/index.html
```

`npm run dev` rebuilds whenever something in `src/` or `public/` changes.

## Editing

- Text: `src/content.js`
- Web page: `src/page.js`, `src/style.css`, `src/app.js`
- PDF: `src/print.js`, `src/print.css`
- Markdown: `src/markdown.js`
- Images: `public/`

## PDF

`public/resume.pdf` is a saved file; no build updates it. After changing the
content, run `npm run build -- --print`, open `dist/print.html` in a browser and
print it to `public/resume.pdf`: A4, with background graphics and without headers
and footers.

## Deploying

Vercel builds with `npm run build` and publishes `dist/` (see `vercel.json`).
