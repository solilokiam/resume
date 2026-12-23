// The plain text version, for AI agents and anyone who prefers text.
const { dateText } = require("./format.js");

const role = (r) => `### ${r.title}, ${r.company}

${dateText(r.start)} to ${dateText(r.end)}

${r.sentences.map((s) => `- ${s}`).join("\n")}

Tools: ${r.tools.join(", ")}
`;

module.exports = (c) => `# ${c.name}

${c.role}, ${c.place}

- Email: ${c.email}
${c.links.map(([name, url]) => `- ${name}: ${url}`).join("\n")}

## Profile

${c.profile.join("\n\n")}

## Experience

${c.jobs.map(role).join("\n")}
## Side Projects

${c.side.map(role).join("\n")}
## Talks

${c.talks.map(([event, title, url]) => `- ${title} (${event})${url ? `: ${url}` : ""}`).join("\n")}

## Skills & Tools

${c.skills.map(([group, tools]) => `- ${group}: ${tools.join(", ")}`).join("\n")}

## Education

${c.education.map(([what, when, where]) => `- ${what}, ${where} (${when})`).join("\n")}

## Languages

${c.languages.map(([language, level]) => `- ${language}: ${level}`).join("\n")}
`;
