export type Project = {
  title: string;
  description: string;
  url: string;
  category: 'Architecture' | 'Open source' | 'Publication';
  tags: string[];
  featured?: boolean;
};

export const profile = {
  name: 'Kay Schmitteckert',
  title: 'Principal Software Architect',
  specialization: 'Applied AI & Agent Interoperability',
  location: 'Karlsruhe, Germany',
  email: 'kay.schmitteckert@gmail.com',
  github: 'https://github.com/kay-schmitteckert',
  linkedin: 'https://www.linkedin.com/in/kayschmitteckert/',
  description:
    'Principal Software Architect at SAP. Hands-on engineering, applied AI, secure agent interoperability, and strategic technology partnerships.',
  cv: 'cv/Kay_Schmitteckert_Public_CV.pdf',
  philosophy:
    'Not every problem needs AI or agents. The real value comes from combining emerging capabilities with proven engineering patterns, and applying them to meaningful business challenges.',
};

export const projects: Project[] = [
  {
    title: 'Agentic AI & AI Agents on SAP Business AI Platform',
    description:
      'A flagship reference architecture series connecting agentic AI concepts with practical enterprise architecture and implementation patterns.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/98efa0',
    category: 'Architecture',
    tags: ['Agentic AI', 'SAP Business AI'],
    featured: true,
  },
  {
    title: 'A2A and MCP for AI Agent Interoperability at SAP',
    description:
      'Secure, standardized interoperability across agent ecosystems, grounded in enterprise integration, identity, and authorization patterns.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/76ec36',
    category: 'Architecture',
    tags: ['A2A', 'MCP', 'Security'],
    featured: true,
  },
  {
    title: 'Integrating Joule Agents into Your Ecosystem',
    description:
      'Inbound A2A integration patterns that make Joule agents accessible to external enterprise agent ecosystems.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/fe0d1d',
    category: 'Architecture',
    tags: ['Joule', 'Inbound A2A'],
  },
  {
    title: 'Google Gemini Enterprise Integration',
    description:
      'Reference architecture for connecting Google Gemini Enterprise with the SAP agent ecosystem.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/c9a3f8',
    category: 'Architecture',
    tags: ['Google', 'Integration'],
  },
  {
    title: 'Microsoft Copilot Integration',
    description:
      'Cross-platform integration patterns connecting Microsoft Copilot and SAP agents.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/a2c0f1',
    category: 'Architecture',
    tags: ['Microsoft', 'Integration'],
  },
  {
    title: 'Amazon Quick Integration',
    description:
      'Reference architecture for integrating Amazon Quick with the SAP agent ecosystem.',
    url: 'https://architecture.learning.sap.com/docs/ref-arch/b4d7e2',
    category: 'Architecture',
    tags: ['AWS', 'Integration'],
  },
  {
    title: 'Agent Interoperability Cookbook',
    description:
      'Shared open-source implementation examples and integration patterns for building interoperable enterprise agents.',
    url: 'https://github.com/SAP-samples/agent-interoperability/',
    category: 'Open source',
    tags: ['Implementation', 'A2A', 'MCP'],
    featured: true,
  },
  {
    title: 'Multi-Agent Dispute Resolution',
    description:
      'A collaboratively developed multi-agent prototype demonstrating dispute resolution through agent-to-agent collaboration.',
    url: 'https://github.com/SAP-samples/btp-a2a-dispute-resolution/',
    category: 'Open source',
    tags: ['Multi-agent', 'Prototype'],
  },
  {
    title: 'Agent-to-Agent Interoperability between AWS and SAP',
    description:
      'A co-authored AWS and SAP technical publication exploring interoperability between the two agent ecosystems.',
    url: 'https://aws.amazon.com/blogs/awsforsap/a2a-interoperability-between-aws-and-sap/',
    category: 'Publication',
    tags: ['AWS + SAP', 'Co-authored'],
  },
];

export const impact = [
  { value: '9+', label: 'years in software engineering' },
  { value: '5+', label: 'strategic technology partners' },
  { value: '15+', label: 'proofs of concept delivered' },
  { value: '50+', label: 'technical workshops & demos' },
];

export const experience = [
  {
    period: 'Jan 2024 — Present',
    role: 'Principal Software Architect',
    company: 'SAP',
    team: 'Office of the CTO · Architecture & Adoption',
    description:
      'Drive architectural direction for enterprise AI agent interoperability across 10+ projects and domains. Connect Joule with external ecosystems through A2A, MCP, OAuth 2.0, OpenID Connect, and principal propagation.',
    details:
      'Lead technical work in project teams of 5–10 people, collaborate with Google, Microsoft, AWS, and IBM, and translate architecture into implementations, workshops, and partner scenarios.',
  },
  {
    period: 'Jan 2021 — Dec 2023',
    role: 'Senior Developer',
    company: 'SAP',
    team: 'Platform Architecture & Adoption',
    description:
      'Worked directly with enterprise customers to turn business challenges into end-to-end software solutions, combining design thinking, solution architecture, and hands-on full-stack development.',
    details:
      'Built prototypes in machine learning, early generative AI, and enterprise applications; contributed to customer co-innovation with Novo Banco, Ottogi, Doosan, and Microsoft.',
  },
  {
    period: 'Nov 2019 — Dec 2020',
    role: 'Developer',
    company: 'SAP',
    team: 'Strategic Customer Engagements',
    description:
      'Promoted from Associate Developer. Built customer-specific prototypes across full-stack engineering, data science, and machine learning to validate new business and product ideas.',
  },
  {
    period: 'Jan 2016 — Oct 2019',
    role: 'Full-Stack Developer',
    company: 'ITstrategen',
    team: 'Working student',
    description:
      'Built software across the development lifecycle in a small engineering team, using Java, Scala, Python, TypeScript, Docker, and databases. Applied linear programming to optimization problems.',
  },
];

export const additionalExperience = [
  {
    period: 'Jan 2015 — Present',
    role: 'Independent Software Developer & Technical Consultant',
    description:
      'Concurrent with studies and employment. End-to-end web, mobile, and data-driven solutions, from requirements and architecture to implementation.',
  },
  {
    period: 'Apr 2014 — Aug 2014',
    role: 'Software Engineering Tutor · KIT',
    description:
      'Supported students in system design, UML, implementation, and software testing.',
  },
];

export const expertise = [
  {
    title: 'Applied AI',
    items: [
      'Generative AI',
      'Agentic & multi-agent systems',
      'Machine learning',
      'Deep reinforcement learning',
    ],
  },
  {
    title: 'Interoperability',
    items: [
      'Agent2Agent (A2A)',
      'Model Context Protocol (MCP)',
      'OAuth 2.0 & OpenID Connect',
      'Principal propagation',
    ],
  },
  {
    title: 'Engineering',
    items: [
      'Python · TypeScript · Java · Scala',
      'React Native · Docker',
      'Full-stack development',
      'Enterprise security & integration',
    ],
  },
  {
    title: 'Technical leadership',
    items: [
      'Enterprise architecture',
      'Technical strategy',
      'Partner engineering',
      'Customer co-innovation',
    ],
  },
];

export const education = [
  {
    degree: 'M.Sc. Computer Science',
    school: 'Karlsruhe Institute of Technology',
    period: '2016 — 2019',
    detail:
      'With distinction · Grade 1.1 (German scale). Thesis at Fraunhofer IOSB: deep reinforcement learning (PPO, TRPO) and game theory for security patrol optimization, benchmarked against classical linear programming.',
  },
  {
    degree: 'B.Sc. Computer Science',
    school: 'Karlsruhe Institute of Technology',
    period: '2013 — 2016',
    detail: '',
  },
];
