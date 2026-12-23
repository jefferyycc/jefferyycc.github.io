export const projects = [
  {
    id: 1,
    name: 'Train Train',
    subtitle: 'AI Fitness Coach',
    year: 2026,
    description:
      'Hackathon-built AI fitness coach that turns training goals into structured lifting plans.',
    role: 'Built the product end to end at the Vercel × Google DeepMind Hackathon and demoed it live to judges.',
    highlights: [
      'Used Gemini 2.5 Flash with Zod schemas so the model returns validated, structured workouts instead of free-form chat.',
      'Built the full stack in Next.js and TypeScript with the Vercel AI SDK.',
      'Prototyped squat feedback and explored MediaPipe-based pose analysis.',
    ],
    tags: ['Next.js', 'TypeScript', 'Gemini', 'Vercel AI SDK', 'Zod', 'MediaPipe'],
    demoUrl: 'https://youtu.be/DHIldujLmE4',
  },
]

export const experience = [
  {
    id: 1,
    company: 'Oracle',
    role: 'Senior Software Engineer, Analytics Cloud',
    dates: 'Apr 2025 – Jun 2026',
    highlights: [
      'Added an internal debugging tool used by about 50 engineers. It joins three diagnostic sources behind a single backend API call, reducing a 5-step debugging flow to one click.',
      'Set up an agentic on-call workflow by configuring Codex CLI with MCP servers. It cut my own triage on long-discussion tickets from 45–60 minutes to about 10, and I documented the setup.',
      'Delivered backend API and workflow changes across 8 tracked features for a multi-tenant analytics cloud, including Private Endpoint APIs, pod lifecycle, and delete workflows, shipped through gated and progressive rollouts.',
      'Ran production operations, from on-call and incident triage to root-cause follow-up, diagnosing failures in batch execution, pod placement, and Kubernetes lifecycle workflows.',
    ],
    skills: ['Java', 'REST APIs', 'Kubernetes (OKE)', 'Oracle Cloud (OCI)', 'MCP', 'Agent Workflows', 'Incident Response'],
  },
  {
    id: 2,
    company: 'Oracle',
    role: 'Senior Software Engineer, Cloud Infrastructure',
    dates: 'Jan 2021 – Apr 2025',
    highlights: [
      'Automated fleet lifecycle operations across 60+ sites: OS patching, SSL rotation, VM decommissioning, private network connectivity, and Terraform-based provisioning.',
      'Technical owner for migrating a large bare-metal fleet to Oracle’s modern cloud platform across 6 regions, working in a team of four across two time zones and using canary-first rollouts to reduce risk.',
      'Owned the internal monitoring, alerting, and ticketing platform for site operations, and ran front-line on-call across networking, portal, and site-management systems.',
      'Mentored 3 junior engineers, wrote runbooks and design docs, and took part in 20+ hiring interviews.',
    ],
    skills: ['Python', 'Terraform', 'Linux', 'Oracle Cloud (OCI)', 'Infrastructure Automation', 'Networking', 'Observability'],
  },
  {
    id: 3,
    company: 'Splunk',
    role: 'Software Engineer, ML Toolkit Performance',
    dates: 'Sep 2019 – Dec 2020',
    highlights: [
      'Refactored a shared Python library and migrated 20+ performance test cases from on-prem to cloud, improving automated testing for the Splunk ML Toolkit.',
    ],
    skills: ['Python', 'Performance Engineering', 'Machine Learning', 'Test Automation'],
  },
  {
    id: 4,
    company: 'HTC',
    role: 'Senior Software Engineer, System Power and Performance',
    dates: 'Jun 2013 – Jul 2016',
    highlights: [
      'Improved HTC 10 battery life by 10–15% through adaptive CPU scaling, and filed a patent on the approach.',
      'Coordinated battery life, thermal, and performance optimization across 10+ teams for HTC flagship devices.',
    ],
    skills: ['C/C++', 'Linux', 'Android', 'Power & Thermal Management'],
  },
]

export const education = [
  {
    id: 1,
    institution: 'UC Berkeley',
    degree: 'Master of Information Management and Systems (MIMS)',
  },
  {
    id: 2,
    institution: 'National Tsing Hua University',
    degree: 'M.S. and B.S. in Computer Science',
  },
]

export const aboutParagraphs = [
  `I'm Jeffery, a San Francisco-based engineer working on infrastructure, backend systems, and developer tooling. At Oracle, I've worked on fleet automation, cloud migration, and analytics-platform APIs; at Splunk, on ML performance engineering; and at HTC, on power and performance for smartphones.`,
  `What ties that work together is making complex platforms more reliable and easier to operate. More recently, I've been applying that to AI-assisted engineering workflows. I'm looking for senior roles in AI infrastructure, developer experience, and platform engineering.`,
]

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/jefferyycc',
    icon: 'github',
    label: 'github.com/jefferyycc',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jefferyycc/',
    icon: 'linkedin',
    label: 'linkedin.com/in/jefferyycc',
  },
]
