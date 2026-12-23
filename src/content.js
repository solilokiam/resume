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
  profile: [
    "Engineering Manager who still builds. Over 20 years of experience across startups and high-traffic products, from sites with 7.5M daily users to an AI software factory that takes a task from context to production. Hiring manager and conference speaker.",
  ],
  jobs: [
    role(
      "Ukio",
      "Engineering Manager",
      "2025-11",
      null,
      [
        "Lead a team of four developers responsible for guest operations and guest experience. Hiring manager for several roles.",
        "Built an AI software factory that handles the whole cycle: gathering task context, coding, QA, deployment and monitoring. It also fixes bugs found in logs and Sentry, and manages feature flags.",
        "Set up how the team works with AI day to day.",
        "Delivered a new mobile app for the operations team and an inventory module for the backoffice.",
      ],
      ["Expo", "React Native", "Elixir", "Phoenix", "Next.js"],
    ),
    role(
      "Landbot",
      "Engineering Manager",
      "2022-10",
      "2025-09",
      [
        "Moved the company from daily releases to continuous deployment with new CI/CD pipelines.",
        "Led two teams, Platform and Product, with six developers. Hiring manager for several roles.",
        "Established a company-wide observability culture, improving reliability and shortening feedback loops.",
        "Improved documentation standards and streamlined decision-making.",
      ],
      ["React", "Python", "FastAPI", "GCP", "Terraform", "Kubernetes"],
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
      ["React", "Redux", "ClickHouse", "GraphQL", "Ansible"],
    ),
    role(
      "Kodify",
      "Fullstack Team Lead",
      "2015-10",
      "2022-02",
      [
        "Led six developers on a platform with 7.5M daily users and 150M requests a day.",
        "Led the migration of a high-traffic Symfony/jQuery website (porntube.com) to a modern Node.js/React platform.",
        "Designed and implemented a high-throughput event logging system built on Node.js, AWS Kinesis, and Redshift to power internal analytics and reporting.",
        "Rebuilt Blacked.com from a React SPA into an ISR-enabled Next.js application with GraphQL, improving scalability and performance.",
      ],
      [
        "React",
        "Redux",
        "Next.js",
        "GraphQL",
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
        "Organizing the first edition of a motorcycle event in the Pyrenees, planned for 300 to 500 riders. Covers the website, progress-tracking tools, logistics and participant communication.",
      ],
      ["Expo", "React Native", "Astro"],
    ),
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
    ["Computer Science", "2000 - 2008", "Universitat Politècnica de Catalunya"],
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
    ],
    [
      "Backend",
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
        "Ansible",
        "Sentry",
        "MongoDB",
        "MySQL",
        "ClickHouse",
      ],
    ],
  ],
};
