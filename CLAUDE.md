# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build          # generate dist/ from src/ and public/
npm run dev            # same, and rebuild on changes
npm run lint           # biome check
npm run format         # biome format --write
npm run generate-pdf   # make the three resume.pdf files with Brave, then rebuild dist/
```

There are no tests. Verify changes by building and opening `dist/index.html`,
and by looking at every `public/**/resume.pdf` after regenerating them.

## Architecture

A static resume with no framework, in English (at `/`), Spanish (`/es/`) and
Catalan (`/ca/`). For each language `scripts/build.js` feeds `src/content.js` to
three templates, each a function that returns a string:

- `src/page.js` → `dist/index.html`, the dashboard (`style.css`, `app.js`)
- `src/print.js` → `dist/print.html`, only with `--print`; becomes `resume.pdf`
- `src/markdown.js` → `dist/resume.md`, for AI agents

Dates, links and tools live in `src/content.js`; sentences and labels in
`src/text/<language>.js`. Never put text in a template. Change all languages
together: the build fails if their keys or list lengths differ. Job titles, talk
titles and tools stay in English, marked with `lang="en"` where needed.

`trailingSlash` in `vercel.json` matters: at `/es` the relative links would open
the English PDF.

### Dashboard

Every role is in the HTML. On screens wider than 44rem `app.js` turns the
timeline links into ARIA tabs and shows one role; on phones, in print and
without JavaScript all roles are shown. Hidden roles use `hidden="until-found"`
so the browser's page search still finds them. That breakpoint appears in both
`app.js` and `style.css`; keep them in sync.

Skills light up when a role's tool has the same letters, ignoring case and
spaces ("Fast Api" matches "FastApi").

### Motion

`motion.js` holds all animation: springs sampled into CSS `linear()` easings and
played with the Web Animations API. State changes first, then things animate
from where they were, so clicks can interrupt. It does nothing under
`prefers-reduced-motion`. Only `choose()` animates; `select()` must stay instant
because `reserveHeight()` cycles through every role to measure it.

### PDF

Two A4 pages. Avoid rotated text and `position: relative` around text in
`print.css`: both scramble the order in which software reads the PDF.

The timeline ends at the build date, so rebuilding later moves "Now".
Colors are defined once per stylesheet; dark mode overrides them in `style.css`.
