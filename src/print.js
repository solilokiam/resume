// The A4 document that becomes resume.pdf. Avoid `position: relative` around
// text here: Chrome paints positioned text last, which scrambles the order that
// recruiting software and AI agents read out of the PDF.
const { escapeHtml, dateHtml, langAttr, timeline } = require("./format.js");

const row = (c, role, featured) => `
<article class="${featured ? "featured" : "row"}">
  <div><h3>${escapeHtml(role.company)}</h3><p class="job-title"${langAttr(role.titleLang, c.lang)}>${escapeHtml(role.title)}</p><p class="dates">${dateHtml(role.start, c.labels)} – ${dateHtml(role.end, c.labels)}</p></div>
  <div><ul class="work${role.sentences.length > 1 ? " bullets" : ""}">${role.sentences.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul><p class="tools">${role.tools.map(escapeHtml).join(", ")}</p></div>
</article>`;

module.exports = (c) => {
  const line = timeline(c.jobs, c.side);
  const t = c.labels;
  const root = c.lang === c.languages[0] ? "" : "../";
  const [current, ...earlier] = c.jobs;
  // Labels sit above the blocks, unrotated: rotated text extracts as loose letters.
  let cursor = 0;
  const cells = line.jobs.map(({ role, left, width }) => {
    const gap = left - cursor;
    cursor = left + width;
    return {
      role,
      width,
      style: `margin-left:${gap.toFixed(2)}%;width:${width.toFixed(2)}%`,
    };
  });
  const labels = cells
    .map(
      ({ role, width, style }) =>
        `<span${width < 6 ? ' class="narrow"' : ""} style="${style}">${escapeHtml(role.company)}</span>`,
    )
    .join("");
  const blocks = cells
    .map(
      ({ role, style }) =>
        `<b${role === current ? ' class="current"' : ""} style="${style}"></b>`,
    )
    .join("");

  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<title>${escapeHtml(c.name)}, ${escapeHtml(c.role)}</title>
<meta name="description" content="${escapeHtml(c.description)}">
<link rel="stylesheet" href="${root}print.css">
</head>
<body>
<header>
  <img src="${root}miquelcompany.jpeg" alt="${t.portrait} ${escapeHtml(c.name)}">
  <div><h1>${escapeHtml(c.name)}</h1><p class="role"${langAttr("en", c.lang)}>${escapeHtml(c.role)}</p>
  <p class="contact"><span>${escapeHtml(c.place)}</span><a href="mailto:${c.email}">${c.email}</a>${c.links.map(([, url, text]) => `<a href="${url}">${text}</a>`).join("")}</p></div>
</header>
<main>
<section class="profile">${c.profile.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</section>
<div class="timeline" aria-hidden="true">
  <div class="labels">${labels}</div>
  <div class="blocks">${blocks}</div>
  ${line.side.map((s) => `<div class="side"><span style="width:${s.left.toFixed(2)}%">${escapeHtml(s.role.company)}</span><b style="width:${s.width.toFixed(2)}%"></b></div>`).join("")}
  <div class="years"><i style="width:${line.years[0].left.toFixed(2)}%"></i>${line.years.map((y) => `<span style="width:${line.yearStep.toFixed(2)}%">${y.year}</span>`).join("")}</div>
</div>
<section><h2>${t.experience}</h2>${row(c, current, true)}${earlier.map((j) => row(c, j)).join("")}</section>
<section><h2>${t.sideProjects}</h2>${c.side.map((p) => row(c, p)).join("")}</section>
<div class="tiles">
  <section class="talks"><h2>${t.talks}</h2><ul>${c.talks.map(([event, title, url]) => `<li><strong${langAttr("en", c.lang)}>${url ? `<a href="${url}">${escapeHtml(title)}</a>` : escapeHtml(title)}</strong><br>${escapeHtml(event)}</li>`).join("")}</ul></section>
  <section class="skills"><h2>${escapeHtml(t.skills)}</h2><dl>${c.skills.map(([group, tools]) => `<dt>${group}</dt><dd>${tools.map(escapeHtml).join(", ")}</dd>`).join("")}</dl></section>
  <div>
    <section><h2>${t.education}</h2><ul>${c.education.map(([what, when, where]) => `<li><strong>${escapeHtml(what)}</strong><br>${escapeHtml(where)}<br>${when}</li>`).join("")}</ul></section>
    <section class="languages"><h2>${t.spoken}</h2><ul>${c.spoken.map(([language, level]) => `<li><strong>${language}</strong> ${level}</li>`).join("")}</ul></section>
  </div>
</div>
</main>
</body>
</html>
`;
};
