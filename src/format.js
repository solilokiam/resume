// Helpers shared by the page, print and Markdown templates.
const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const dateText = (date, labels) =>
  date
    ? `${labels.months.split(" ")[Number(date.slice(5)) - 1]} ${date.slice(0, 4)}`
    : labels.now;

const dateHtml = (date, labels) =>
  date
    ? `<time datetime="${date}">${dateText(date, labels)}</time>`
    : labels.now;

// Marks text that is not in the page's language, so screen readers switch voice.
const langAttr = (lang, pageLang) =>
  lang === pageLang ? "" : ` lang="${lang}"`;

const monthIndex = (date) =>
  Number(date.slice(0, 4)) * 12 + Number(date.slice(5)) - 1;

// Scales the career to percentages, from the first job until the build date.
function timeline(jobs, side) {
  const today = new Date();
  const end = today.getFullYear() * 12 + today.getMonth() + 1;
  const start = Math.min(...jobs.map((job) => monthIndex(job.start)));
  const percent = (months) => (months / (end - start)) * 100;

  const place = (role, next) => {
    const from = monthIndex(role.start);
    let to = role.end ? monthIndex(role.end) + 1 : end;
    // Two jobs can share a month; let the later one win so blocks never overlap.
    if (next) to = Math.min(to, monthIndex(next.start));
    return { role, left: percent(from - start), width: percent(to - from) };
  };

  const oldestFirst = [...jobs].reverse();
  const years = [];
  for (let y = Math.ceil(start / 12); y * 12 < end - 6; y += 2) {
    years.push({ year: y, left: percent(y * 12 - start) });
  }

  return {
    jobs: oldestFirst.map((job, i) => place(job, oldestFirst[i + 1])),
    side: side.map((project) => place(project)),
    years,
    yearStep: percent(24),
  };
}

module.exports = { escapeHtml, dateText, dateHtml, langAttr, timeline };
