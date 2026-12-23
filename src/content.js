// All resume content lives here. The web page, the PDF and the Markdown version
// are generated from it, so edit text in this file only.
// Dates are "YYYY-MM"; an `end` of null means "Now".
const role = (company, title, start, end, sentences, tools) => ({
  id: company.toLowerCase().replace(/\s+/g, "-"),
  company,
  title,
  start,
  end,
  sentences,
  tools,
});
module.exports = {
  name: "Miquel Company Rodriguez",
  role: "Engineering Manager",
  description:
    "Engineering Manager with expertise in web development, cloud, and high-performing team leadership.",
  personal: ["Feb 1982", "One wife, two kids and one dog"],
  place: "Barcelona",
  links: [
    ["GitHub", "https://www.github.com/solilokiam", "github.com/solilokiam"],
    [
      "LinkedIn",
      "https://es.linkedin.com/in/miquel-company-rodriguez-53a40134",
      "linkedin.com/in/miquel-company-rodriguez-53a40134",
    ],
  ],
  profile: [
    "I love building things—especially in the digital world. My journey began years ago with web development, and I still enjoy it just as much today. Over the years, I’ve worked across the full stack, from frontend development to system administration. What drives me most is learning new technologies and applying them to create better solutions.",
    "I believe that a good job is one done with care and excellence, and I bring that mindset to everything I do.",
  ],
  jobs: [
    role(
      "Ukio",
      "Engineering Manager",
      "2025-11",
      null,
      [
        "Lead the team responsible for guest operations and guest experience.",
        "Delivered a new mobile app for the operations team, an inventory module for the backoffice, and AI-assisted improvements to the team’s workflow.",
      ],
      ["Expo/React Native", "Elixir", "Phoenix", "Next.js"],
    ),
    role(
      "Landbot",
      "Engineering Manager",
      "2022-10",
      "2025-09",
      [
        "Led two teams simultaneously (Platform and Product), driving collaboration and alignment by fostering a culture of knowledge sharing, training, and continuous improvement.",
        "Enhanced documentation standards and streamlined decision-making processes.",
        "Designed and implemented new CI/CD pipelines, moving the company from once-a-day releases to continuous deployment.",
        "Established and scaled a company-wide observability culture, improving reliability and shortening feedback loops.",
      ],
      ["React", "Python", "Fast Api", "GCP", "Terraform", "Kubernetes"],
    ),
    role(
      "Tinybird",
      "Frontend Developer",
      "2022-02",
      "2022-09",
      [
        "Developed new features to optimize query and endpoint performance through materialization.",
        "Enhanced the online query editor with intelligent hints and clearer error highlighting, making it easier to use and quicker to debug.",
      ],
      ["React", "Redux", "ClickHouse", "Graphql", "Ansible"],
    ),
    role(
      "Kodify",
      "Fullstack Team Lead",
      "2015-10",
      "2022-02",
      [
        "Led the migration of a high-traffic Symfony/jQuery website (porntube.com) to a modern Node.js/React platform.",
        "Designed and implemented a high-throughput event logging system built on Node.js, AWS Kinesis, and Redshift to power internal analytics and reporting.",
        "Rebuilt Blacked.com from a React SPA into an ISR-enabled Next.js application with GraphQL, improving scalability and performance.",
      ],
      [
        "React",
        "Redux",
        "Next.js",
        "Graphql",
        "Kinesis",
        "Redshift",
        "Kubernetes",
      ],
    ),
    role(
      "Chicplace",
      "CTO",
      "2014-04",
      "2015-10",
      [
        "Led a team of four developers in refactoring and modernizing the platform’s codebase.",
        "Improved the system architecture by introducing autoscaling and migrating services to AWS, significantly boosting performance and enabling the company’s market expansion into LATAM.",
      ],
      ["Symfony", "Vagrant", "Bootstrap"],
    ),
    role(
      "Ofertix",
      "Tech Lead",
      "2010-06",
      "2014-04",
      [
        "Developed backend and frontend for all of the company’s platforms (Ofertix.com, NiceAndCrazy.com, NiceAndCrazy.fr, Primeriti.es).",
        "Also built supporting infrastructure, including a custom deployment system inspired by Capistrano and a Redis-based HTTP cache library for Symfony.",
      ],
      ["Symfony", "RabbitMQ", "Capistrano"],
    ),
  ],
  side: [
    role(
      "La Liga Pirenaica",
      "Jack of all trades",
      "2025-05",
      null,
      [
        "Planned and managed a large-scale motorcycle event in the Pyrenees, coordinating website development, progress-tracking tools, logistics, and participant communication to ensure an efficient, well-organized, and successful experience.",
      ],
      ["Expo/React Native", "Astro"],
    ),
  ],
  talks: [
    ["React Alicante 2025", "Local-First is the new Black"],
    ["React Alicante 2024", "Dude, where is my password?"],
    ["ReactiveConf 2017", "React and 7.4M Users"],
    ["DeSymfony 2015", "Symfony, React and 7,5M users"],
    ["DeSymfony 2015", "Assetic and Advanced Frontend"],
    ["Symfony BCN Meetup", "Advanced Messaging using RabbitMQ"],
  ],
  education: [
    ["Computer Science", "2000 - 2008", "Universitat Politécnica de Catalunya"],
    ["Erasmus Grant", "2005", "Teknillinen korkeakoulu"],
  ],
  languages: [
    ["Spanish", "Native"],
    ["Catalan", "Native"],
    ["English", "Fluent"],
  ],
  skills: [
    [
      "Frontend",
      [
        "React",
        "Next.js",
        "Redux",
        "Apollo",
        "Styled Components",
        "Scss",
        "Tailwindcss",
      ],
    ],
    [
      "Backend",
      [
        "Node",
        "Typescript",
        "Symfony",
        "PHP",
        "Python",
        "FastApi",
        "Elixir",
        "Phoenix",
      ],
    ],
    ["Testing", ["Jest", "PHPUnit", "Mockery", "Playwright", "Pytest"]],
    [
      "Infrastructure",
      [
        "AWS",
        "GCP",
        "Vercel",
        "Kubernetes",
        "Terraform",
        "MongoDB",
        "MySQL",
        "Clickhouse",
      ],
    ],
  ],
};
