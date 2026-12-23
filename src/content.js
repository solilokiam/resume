// The facts every language shares: names, dates, links and tools. The sentences
// and labels are in text/, one file per language. The web page, the PDF and the
// Markdown version are generated from both.
// Dates are "YYYY-MM"; an `end` of null means "Now".
const LANGUAGES = ["en", "es", "ca"]; // The first is the main one, at "/".

const role = (company, title, start, end, tools) => ({
  id: company.toLowerCase().replace(/\s+/g, "-"),
  company,
  title, // Job titles stay in English. null means text/ translates it.
  start,
  end,
  tools,
});

const facts = {
  site: "https://resume.solilokiam.com",
  name: "Miquel Company Rodriguez",
  role: "Engineering Manager",
  place: "Barcelona",
  email: "cv@solilokiam.com",
  links: [
    ["GitHub", "https://www.github.com/solilokiam", "github.com/solilokiam"],
    [
      "LinkedIn",
      "https://es.linkedin.com/in/miquel-company-rodriguez-53a40134",
      "linkedin.com/in/miquel-company-rodriguez-53a40134",
    ],
  ],
  jobs: [
    role("Ukio", "Engineering Manager", "2025-11", null, [
      "Expo",
      "React Native",
      "Elixir",
      "Phoenix",
      "Next.js",
    ]),
    role("Landbot", "Engineering Manager", "2022-10", "2025-09", [
      "React",
      "Python",
      "FastAPI",
      "GCP",
      "Terraform",
      "Kubernetes",
    ]),
    role("Tinybird", "Frontend Developer", "2022-02", "2022-09", [
      "React",
      "Redux",
      "ClickHouse",
      "GraphQL",
      "Ansible",
    ]),
    role("Kodify", "Fullstack Team Lead", "2015-10", "2022-02", [
      "React",
      "Redux",
      "Next.js",
      "GraphQL",
      "Kinesis",
      "Redshift",
      "Kubernetes",
    ]),
    role("Chicplace", "CTO", "2014-04", "2015-10", [
      "Symfony",
      "Vagrant",
      "Bootstrap",
    ]),
    role("Ofertix", "Tech Lead", "2010-06", "2014-04", [
      "Symfony",
      "RabbitMQ",
      "Capistrano",
    ]),
  ],
  side: [
    role("La Liga Pirenaica", null, "2025-05", null, [
      "Expo",
      "React Native",
      "Astro",
    ]),
  ],
  talks: [
    [
      "React Alicante 2025",
      "Local-First is the new Black",
      "https://www.youtube.com/watch?v=QBkx-oZ22Z0",
    ],
    [
      "React Alicante 2024",
      "Dude, where is my password?",
      "https://www.youtube.com/watch?v=nAED94jXPrA",
    ],
    [
      "ReactiveConf 2017",
      "React and 7.5M Daily Users",
      "https://www.slideshare.net/slideshow/react-and-75m-daily-users/81280041",
    ],
    ["DeSymfony 2015", "Symfony, React and 7.5M users"],
    ["DeSymfony 2015", "Assetic and Advanced Frontend"],
    ["Symfony BCN Meetup", "Advanced Messaging using RabbitMQ"],
  ],
  education: [
    ["2000 - 2008", "Universitat Politècnica de Catalunya"],
    ["2005", "Teknillinen korkeakoulu"],
  ],
  skills: [
    [
      "React",
      "React Native",
      "Expo",
      "Next.js",
      "Redux",
      "GraphQL",
      "Apollo",
      "Styled Components",
      "Scss",
      "Tailwind CSS",
    ],
    [
      "Node",
      "TypeScript",
      "Symfony",
      "PHP",
      "Python",
      "FastAPI",
      "Elixir",
      "Phoenix",
      "Redis",
      "RabbitMQ",
    ],
    ["Jest", "PHPUnit", "Mockery", "Playwright", "Pytest"],
    [
      "AWS",
      "GCP",
      "Vercel",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Sentry",
      "MongoDB",
      "MySQL",
      "ClickHouse",
    ],
  ],
};

// Fails the build when a translation lacks something the main language has.
function assertSameShape(main, other, where) {
  if (
    typeof main !== typeof other ||
    Array.isArray(main) !== Array.isArray(other)
  ) {
    throw new Error(`${where} is missing or has the wrong type`);
  }
  if (typeof main === "string") {
    if (!other.trim()) throw new Error(`${where} is empty`);
    return;
  }
  for (const key of new Set([...Object.keys(main), ...Object.keys(other)])) {
    assertSameShape(main[key], other[key], `${where}.${key}`);
  }
}

function content(lang) {
  const text = require(`./text/${lang}.js`);
  assertSameShape(
    require(`./text/${LANGUAGES[0]}.js`),
    text,
    `text/${lang}.js`,
  );
  const translate = (r) => {
    if (!text.sentences[r.id])
      throw new Error(`text/${lang}.js has no sentences for ${r.id}`);
    return {
      ...r,
      title: r.title ?? text.titles[r.id],
      titleLang: r.title ? "en" : lang,
      sentences: text.sentences[r.id],
    };
  };
  return {
    ...facts,
    lang,
    languages: LANGUAGES,
    labels: text.labels,
    description: text.description,
    profile: text.profile,
    jobs: facts.jobs.map(translate),
    side: facts.side.map(translate),
    education: facts.education.map(([when, where], i) => [
      text.education[i],
      when,
      where,
    ]),
    spoken: text.spoken,
    skills: facts.skills.map((tools, i) => [text.skills[i], tools]),
  };
}

module.exports = { LANGUAGES, content };
