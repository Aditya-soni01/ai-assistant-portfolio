// Start of the first software role (Infosys). Years of experience are derived
// from this date so the site never shows a stale number.
const SOFTWARE_CAREER_START = new Date(2022, 5, 13);

const fullYearsSince = (start) => {
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years -= 1;
  return years;
};

const yearsOfExperience = fullYearsSince(SOFTWARE_CAREER_START);

const resumes = {
  ai: {
    label: "Download Resume",
    shortLabel: "Python & AI resume",
    href: "/resume-aditya-soni.pdf",
  },
  dotnet: {
    label: ".NET full-stack resume",
    shortLabel: ".NET full-stack resume",
    href: "/resume-aditya-soni-dotnet.pdf",
  },
};

export const personalInfo = {
  name: "Aditya Soni",
  role: "AI Engineer / Full-Stack Software Developer",
  title: "AI Engineer | Full-Stack Developer | SaaS Builder",
  tagline: "Building AI-powered full-stack systems that scale.",
  subheadline: `I'm Aditya Soni, a Full-Stack Software Developer with ${yearsOfExperience}+ years of experience in .NET, Python, FastAPI, SQL, and cloud APIs - now building AI products, LLM-powered workflows, and intelligent automation systems.`,
  about:
    "I began my career in civil engineering and moved into software in 2022. Since then I have worked as a full-stack developer across .NET backends and frontend interfaces with React + Vite, alongside REST APIs, SQL Server, authentication, and enterprise systems. Over time, I moved deeper into performance optimization, clean architecture, API design, and scalable full-stack workflows. Recently, I have been building AI-powered SaaS products and tools such as RoleGenie, Nebula, and Stock Analysis API, where I combine full-stack engineering with LLMs, automation, and real-world product thinking.",
  yearsOfExperience,
  currently: "Freelance Software & AI Engineer",
  availability: "Open to remote roles, immediate joiner",
  location: "Jabalpur, India",
  email: "adityasoni011997@gmail.com",
  resumes,
  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/Aditya-soni01",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/aditya-soni-66829722b/",
    },
  ],
  cta: {
    primary: {
      label: "View Projects",
      scrollTarget: "systems",
    },
    secondary: {
      label: resumes.ai.label,
      href: resumes.ai.href,
      external: true,
    },
  },
};

export const skillCategories = [
  {
    id: "backend",
    category: "Backend",
    description: "API-first backend development for reliable SaaS products.",
    skills: [
      "C#",
      ".NET Core",
      "ASP.NET Web API",
      "Python",
      "FastAPI",
      "REST APIs",
      "Microservices concepts",
      "Entity Framework Core",
    ],
  },
  {
    id: "ai-llm",
    category: "AI / LLM",
    description: "Practical AI product building using LLMs, agents, and automation.",
    skills: [
      "LLM APIs",
      "AI Agents",
      "Prompt Engineering",
      "Resume Analysis",
      "Workflow Automation",
      "AI-assisted Insights",
      "RAG concepts",
      "Real-time AI apps",
    ],
  },
  {
    id: "database",
    category: "Database",
    description: "Data modeling, query performance, and operational reliability.",
    skills: [
      "SQL Server",
      "PostgreSQL",
      "Stored Procedures",
      "SQL Optimization",
      "Data Modeling",
    ],
  },
  {
    id: "architecture",
    category: "Architecture",
    description: "Structured design patterns for maintainable and scalable systems.",
    skills: [
      "Clean Architecture",
      "SOLID Principles",
      "OOP",
      "Repository Pattern",
      "Unit of Work",
      "API Security",
    ],
  },
  {
    id: "cloud-tools",
    category: "Cloud / Tools",
    description: "Deployment-ready engineering workflows and team delivery practices.",
    skills: [
      "Azure App Services",
      "Azure Functions",
      "Azure DevOps",
      "Git",
      "GitHub",
      "CI/CD",
      "Agile/Scrum",
    ],
  },
  {
    id: "frontend-supporting",
    category: "Frontend / Supporting",
    description: "Supporting frontends with fast integrations and clean API contracts.",
    skills: [
      "React",
      "Angular",
      "API Integration",
      "JSON Serialization",
      "Debugging",
      "Performance Tuning",
    ],
  },
];

export const experience = [
  {
    id: "freelance",
    company: "Mindrift, Handshake AI (remote)",
    role: "Freelance Software & AI Engineer",
    period: "April 2026 - Present",
    highlights: [
      "Write and review coding tasks used to evaluate AI coding agents: each task ships with a realistic repository, acceptance tests, and a grading rubric that must hold up under independent review.",
      "Built a terminal-based evaluation task for code-repair agents with reproducible, test-backed pass criteria.",
      "Build and run my own AI products and automations alongside contract work, including RoleGenie, a live SaaS product.",
    ],
  },
  {
    id: "podtech",
    company: "PODTECH",
    role: "Software Developer",
    period: "June 2025 - April 2026",
    highlights: [
      "Optimized backend APIs and database calls, reducing response time by around 50% using stored procedure consolidation and improved query flow.",
      "Designed, maintained, and enhanced production APIs with focus on scalability, reliability, and clean code.",
      "Integrated backend services with React-based dashboards and data visualizations.",
      "Worked with cross-functional stakeholders to troubleshoot issues, deliver improvements, and support release timelines.",
    ],
  },
  {
    id: "taritas",
    company: "Taritas Software Solutions",
    role: "Software Developer",
    period: "Nov 2022 - May 2025",
    highlights: [
      "Developed secure backend services and business APIs using ASP.NET Core Web API.",
      "Implemented JWT authentication and role-based access control.",
      "Built and supported RESTful APIs using Python frameworks like FastAPI and Django.",
      "Worked extensively with SQL databases, validation, serialization, backend logic, and API integrations.",
      "Participated in Agile development, debugging, maintenance, and performance improvement.",
    ],
  },
  {
    id: "infosys",
    company: "Infosys Limited",
    role: "System Engineer",
    period: "June 2022 - Oct 2022",
    highlights: [
      "Completed Microsoft .NET training.",
      "Strengthened OOP, software design, and backend development fundamentals.",
      "Built CRUD-based applications and REST APIs with validation and structured debugging.",
    ],
  },
  {
    id: "pwd",
    company: "MP PWD (PIU), Seoni",
    role: "Civil Engineering Consultant",
    period: "2019 - 2021",
    highlights: [
      "Worked as a consultant engineer on public works projects for 1.5 years before moving into software development.",
    ],
  },
];

/**
 * Each project has a short `tag` and zero or more `links`. When there is
 * nothing public to link to, `note` says so instead of a dead link.
 */
export const projects = [
  {
    id: "rolegenie",
    title: "RoleGenie - AI Resume Optimization SaaS",
    tag: "Live product",
    links: [{ label: "Visit rolegenieai.com", url: "https://rolegenieai.com/" }],
    description:
      "An AI-powered resume and career platform that analyzes resumes against job descriptions, identifies gaps, improves alignment, and generates stronger ATS-friendly resume output.",
    impact: "Built as a practical SaaS product focused on measurable job-readiness outcomes.",
    techStack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "LLM APIs",
      "Resume Parsing",
      "AI Workflow Automation",
    ],
    highlights: [
      "Resume optimization based on job descriptions",
      "ATS-focused improvement suggestions",
      "AI-powered content analysis",
      "Practical SaaS product thinking",
    ],
  },
  {
    id: "dotnet-secure-api",
    title: "Secure .NET API - ASP.NET Core Security Patterns",
    tag: "Open source",
    links: [{ label: "Source on GitHub", url: "https://github.com/Aditya-soni01/dotnet-secure-api" }],
    description:
      "A REST API built with ASP.NET Core (.NET 8) that demonstrates production-style API security patterns in a layered Controllers / Services / Repositories design.",
    impact: "Shows authentication, throttling, logging, and schema versioning set up together in one readable codebase.",
    techStack: ["C#", "ASP.NET Core", ".NET 8", "Entity Framework Core", "JWT", "Serilog", "SQL Server"],
    highlights: [
      "JWT token issuance and validation middleware",
      "Per-client rate limiting to prevent abuse",
      "Structured logging with Serilog (console + rolling file)",
      "Versioned schema changes with EF Core migrations",
    ],
  },
  {
    id: "stock-analysis-api",
    title: "Stock Analysis API - AI-assisted Market Insight Backend",
    tag: "Open source",
    links: [{ label: "Source on GitHub", url: "https://github.com/Aditya-soni01/stock-ai-agent" }],
    description:
      "A backend service for stock analysis and trading insights using Python and FastAPI with modular APIs and third-party market data integrations.",
    impact: "Created a clean, extensible backend foundation for intelligent market analysis workflows.",
    techStack: ["Python", "FastAPI", "APIs", "AI-assisted analysis", "Modular Backend Architecture"],
    highlights: [
      "Market data integration",
      "AI-assisted insight generation",
      "Clean service structure",
      "Designed for future automation features",
    ],
  },
  {
    id: "nebula",
    title: "Nebula - AI App Builder on OpenClaw",
    tag: "Private build",
    links: [],
    note: "Code is private. Walkthrough available on request.",
    description:
      "A platform built on top of OpenClaw that enables rapid creation of AI-powered applications using agent workflows, LLM orchestration, and automation pipelines.",
    impact: "Reduced manual setup and accelerated delivery for AI application development cycles.",
    techStack: [
      "Python",
      "FastAPI",
      "LLM APIs",
      "OpenClaw",
      "Agent Frameworks",
      "Workflow Automation",
    ],
    highlights: [
      "Built on top of OpenClaw agent system",
      "Enables building AI apps with minimal manual coding",
      "Supports multi-agent workflows and orchestration",
      "Focused on reducing development time for AI applications",
      "Designed as a scalable AI application framework",
    ],
  },
  {
    id: "enterprise-api-optimization",
    title: "Enterprise API Optimization System",
    tag: "Client work",
    links: [],
    note: "Built during employment; the code is not public.",
    description:
      "Backend optimization work where API response time was reduced by around 50% through SQL stored procedure consolidation, improved query flow, and backend performance tuning. I built a RAG chatbot to retrieve application data quickly and concisely using FastAPI.",
    impact: "Delivered around 50% faster response times for production API workflows.",
    techStack: [
      ".NET Core",
      "SQL Server",
      "Stored Procedures",
      "REST APIs",
      "FastAPI",
      "RAG Chatbot",
      "React Dashboard Integration",
    ],
    highlights: [
      "50% response time improvement",
      "SQL optimization",
      "Backend scalability",
      "Dashboard API integration",
    ],
  },
];

export const education = [
  {
    id: "be-ggct",
    degree: "B.E., Civil Engineering",
    institution: "Gyan Ganga College of Technology, Jabalpur",
    period: "2015 - 2019",
  },
];
