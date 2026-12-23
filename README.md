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

`npm run generate-pdf` renders `public/resume.pdf` with Puppeteer. Run it and
commit the result after changing the content; the Netlify build does not.

## Deploying

Netlify builds with `npm run build` and publishes `dist/` (see `netlify.toml`).
