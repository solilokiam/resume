// The web page. Every role is in the HTML; app.js turns the timeline into tabs
// on wide screens. Without JavaScript the timeline is a list of links.
const { escapeHtml, dateHtml, timeline } = require("./format.js");

// Matches "Fast Api" in a role with "FastAPI" in the skills list.
const toolKey = (tool) => tool.toLowerCase().replace(/[^a-z]/g, "");

const panel = (role) => `
<div class="panel" role="group" id="${role.id}" aria-labelledby="${role.id}-name" data-tools="${role.tools.map(toolKey).join(" ")}">
  <p class="dates">${dateHtml(role.start)} <span aria-hidden="true">–</span><span class="visually-hidden">to</span> ${dateHtml(role.end)}</p>
  <h3 id="${role.id}-name">${escapeHtml(role.company)}</h3>
  <p class="job-title">${escapeHtml(role.title)}</p>
  <ul class="work${role.sentences.length < 3 ? " short" : ""}">${role.sentences.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
  <ul class="tools" aria-label="Tools">${role.tools.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
</div>`;

const block = ({ role, left, width }, isSide) =>
  `<a class="block${isSide ? " side" : ""}${width < 10 ? " thin" : ""}" id="tab-${role.id}" href="#${role.id}" style="left:${left.toFixed(2)}%;width:calc(${width.toFixed(2)}% - 3px)"><span>${escapeHtml(role.company)}</span></a>`;

const jsonLd = (c) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: c.name,
    jobTitle: c.role,
    email: `mailto:${c.email}`,
    description: c.description,
    address: { "@type": "PostalAddress", addressLocality: c.place },
    sameAs: c.links.map(([, url]) => url),
    worksFor: { "@type": "Organization", name: c.jobs[0].company },
    alumniOf: c.education.map(([, , school]) => ({
      "@type": "CollegeOrUniversity",
      name: school,
    })),
    knowsLanguage: c.languages.map(([language]) => language),
    knowsAbout: c.skills.flatMap(([, tools]) => tools),
  },
});

module.exports = (c) => {
  const line = timeline(c.jobs, c.side);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Miquel Company | CV</title>
<meta name="description" content="${escapeHtml(c.description)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="stylesheet" href="style.css">
<link rel="alternate" type="text/markdown" href="resume.md" title="Resume as Markdown">
<link rel="alternate" type="application/pdf" href="resume.pdf" title="Resume as PDF">
<script type="application/ld+json">${JSON.stringify(jsonLd(c)).replace(/</g, "\\u003c")}</script>
<script src="motion.js" defer></script>
<script src="app.js" defer></script>
</head>
<body>
<a class="skip" href="#experience">Skip to experience</a>
<main>
<section class="tile about" aria-label="About">
  <div class="identity">
    <img src="miquelcompany.jpeg" alt="Portrait of ${escapeHtml(c.name)}" width="537" height="640">
    <div><h1>${escapeHtml(c.name)}</h1><p class="role">${escapeHtml(c.role)}</p></div>
  </div>
  <div class="bio">${c.profile.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>
  <ul class="links">
    <li>${escapeHtml(c.place)}</li>
    <li><a href="mailto:${c.email}">${c.email}</a></li>
    ${c.links.map(([name, url]) => `<li><a href="${url}">${name}</a></li>`).join("")}
    <li><a class="button" href="resume.pdf">Download PDF</a></li>
  </ul>
</section>
<section class="tile experience" id="experience" aria-labelledby="experience-title">
  <h2 id="experience-title" class="visually-hidden">Experience</h2>
  ${c.jobs.map(panel).join("")}
  <h2 class="side-title">Side Projects</h2>
  ${c.side.map(panel).join("")}
</section>
<section class="tile career" aria-labelledby="career-title">
  <h2 id="career-title">Pick a role</h2>
  <div class="track">
    <nav class="blocks" aria-labelledby="career-title">${line.jobs.map((b) => block(b)).join("")}${line.side.map((b) => block(b, true)).join("")}</nav>
    <div class="years" aria-hidden="true">${line.years.map((y) => `<span style="left:${y.left.toFixed(2)}%">${y.year}</span>`).join("")}</div>
  </div>
</section>
<section class="tile skills" aria-labelledby="skills-title">
  <h2 id="skills-title">Skills &amp; Tools</h2>
  <dl>${c.skills.map(([group, tools]) => `<dt>${group}</dt><dd><ul>${tools.map((t) => `<li data-tool="${toolKey(t)}">${escapeHtml(t)}</li>`).join("")}</ul></dd>`).join("")}</dl>
</section>
<section class="tile talks" aria-labelledby="talks-title">
  <h2 id="talks-title">Talks</h2>
  <ul>${c.talks.map(([event, title, url]) => `<li><strong>${url ? `<a href="${url}">${escapeHtml(title)}</a>` : escapeHtml(title)}</strong> <span>${escapeHtml(event)}</span></li>`).join("")}</ul>
</section>
<section class="tile background" aria-labelledby="education-title">
  <h2 id="education-title">Education</h2>
  <ul>${c.education.map(([what, when, where]) => `<li><strong>${escapeHtml(what)}</strong> <span>${escapeHtml(where)}, <span class="nowrap">${when}</span></span></li>`).join("")}</ul>
  <h2>Languages</h2>
  <dl>${c.languages.map(([language, level]) => `<div><dt>${language}</dt><dd>${level}</dd></div>`).join("")}</dl>
</section>
</main>
<footer><a href="resume.md">Plain text version</a> <a href="https://github.com/solilokiam/resume">View source</a></footer>
</body>
</html>
`;
};
