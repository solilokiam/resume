# Welcome to my resume

My personal resume: a static dashboard page, an A4 PDF and a Markdown version,
in English, Spanish and Catalan. No framework.

## Getting Started

```bash
npm install
npm run build      # writes dist/
open dist/index.html
```

`npm run dev` rebuilds whenever something in `src/` or `public/` changes.

## Editing

- Text: `src/text/en.js`, `es.js` and `ca.js`. Change all three together; the
  build fails if one lacks a sentence that English has
- Dates, tools and links: `src/content.js`, shared by all languages
- Web page: `src/page.js`, `src/style.css`, `src/app.js`
- PDF: `src/print.js`, `src/print.css`
- Markdown: `src/markdown.js`
- Images: `public/`

## PDF

The PDFs in `public/` are saved files; the Vercel build does not update them.
After changing the content, run `npm run generate-pdf` and commit the result. It
uses the Brave browser on your Mac. For another Chromium browser, set `BROWSER`
to the path of its program (Vivaldi does not work).

## Deploying

Vercel builds with `npm run build` and publishes `dist/` (see `vercel.json`).
