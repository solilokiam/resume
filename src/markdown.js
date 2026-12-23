// The plain text version, for AI agents and anyone who prefers text.
const { dateText } = require("./format.js");

const role = (c) => (r) =>
  `### ${r.title}, ${r.company}

${dateText(r.start, c.labels)} ${c.labels.to} ${dateText(r.end, c.labels)}

${r.sentences.map((s) => `- ${s}`).join("\n")}

${c.labels.tools}: ${r.tools.join(", ")}
`;

module.exports = (c) => `# ${c.name}

${c.role}, ${c.place}

- ${c.labels.email}: ${c.email}
${c.links.map(([name, url]) => `- ${name}: ${url}`).join("\n")}

## ${c.labels.profile}

${c.profile.join("\n\n")}

## ${c.labels.experience}

${c.jobs.map(role(c)).join("\n")}
## ${c.labels.sideProjects}

${c.side.map(role(c)).join("\n")}
## ${c.labels.talks}

${c.talks.map(([event, title, url]) => `- ${title} (${event})${url ? `: ${url}` : ""}`).join("\n")}

## ${c.labels.skills}

${c.skills.map(([group, tools]) => `- ${group}: ${tools.join(", ")}`).join("\n")}

## ${c.labels.education}

${c.education.map(([what, when, where]) => `- ${what}, ${where} (${when})`).join("\n")}

## ${c.labels.spoken}

${c.spoken.map(([language, level]) => `- ${language}: ${level}`).join("\n")}
`;
