export type VizKind = "ml" | "security" | "asm" | "cloud";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  date: string;
  role: string;
  viz: VizKind;
  accentColor: string;
  summary: string;
  metricValue: string;
  metricLabel: string;
  stack: string[];
  highlights: string[];
  architectureNote: string;
  repoUrl: string | null;
  repoNote?: string;
  liveUrl: string | null;
  isTeam?: boolean;
}

export interface StatItem {
  value: string;
  numericTarget: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: "Languages" | "Frameworks" | "Databases" | "Tools";
  index: string;
  label: string;
  color: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  stack: string[];
  description: string;
  metric: string;
  repoUrl: string | null;
}

export interface BeyondCodeItem {
  id: string;
  index: string;
  category: string;
  title: string;
  status: string;
  summary: string;
  detail: string;
  accent: string;
}

export interface InterludeChapter {
  index: string;
  eyebrow: string;
  title: string;
  accentWord: string;
  body: string;
  meta: string;
  color: string;
}

export const SITE_PROFILE = {
  name: "S. Mahimaa Priyadharshini",
  firstName: "S. Mahimaa",
  lastName: "Priyadharshini",
  shortWordmark: "Mahimaa",
  role: "Software Engineer: AI/ML & Full-Stack",
  marqueePrimary: "VIT Vellore '28",
  location: "Vellore, Tamil Nadu",
  email: "mahimaapriyadharshinis@gmail.com",
  status: "Seeking a software engineering internship",
  github: "https://github.com/mahimaapriyadharshinis",
  linkedin: "https://linkedin.com/in/mahimaa-priyadharshini-b58b15363",
  leetcode: "https://leetcode.com/u/monamonagasolina",
  resumePath: "/resume.pdf",
};

export const NAV_ITEMS = [
  { id: "work", index: "01", label: "Work" },
  { id: "campus", index: "02", label: "Campus" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "contact", index: "05", label: "Contact" },
] as const;

export const HERO_MARQUEE_ITEMS = [
  "Algorithmic Thinker",
  "Full-Stack Builder",
  "Systems Thinker",
  "AI Engineer in the Making",
  "Relentless Debugger",
  "Product-Minded Developer",
];

export const STATS: StatItem[] = [
  {
    value: "9.24",
    numericTarget: 9.24,
    decimals: 2,
    suffix: "/10",
    label: "CGPA",
    detail: "B.Tech CSE, VIT Vellore",
  },
  {
    value: "0.729",
    numericTarget: 0.729,
    decimals: 3,
    suffix: "",
    label: "Recall@8",
    detail: "RepoMind (up from 0.589 BM25)",
  },
  {
    value: "13,000",
    numericTarget: 13000,
    decimals: 0,
    suffix: "+",
    label: "Records Searchable",
    detail: "Saree Chatbot at Titan",
  },
  {
    value: "50",
    numericTarget: 50,
    decimals: 0,
    suffix: "+",
    label: "Automated Tests",
    detail: "HaLeeCo platform",
  },
];

export const INTERLUDE_CHAPTERS: InterludeChapter[] = [
  {
    index: "01",
    eyebrow: "Intelligence",
    title: "Grounded retrieval &",
    accentWord: "language models.",
    body: "From RepoMind's citation-enforced hybrid search (0.729 Recall@8) to a GPT-style transformer trained from scratch where RoPE cut validation loss from 2.84 to 2.04.",
    meta: "PyTorch · LangGraph · Qdrant · Gemini",
    color: "#ff5a1f",
  },
  {
    index: "02",
    eyebrow: "Systems",
    title: "Compilers, protocols &",
    accentWord: "reliability.",
    body: "Built Parse Bench in C99 with a DFA lexer, LL(1) parser, x86-64 back end, and COFF writer (65 tests), plus CARESync cutting hospital sync traffic by 31.6%.",
    meta: "C99 · x86-64 · SDN · FastAPI",
    color: "#2f6bff",
  },
  {
    index: "03",
    eyebrow: "Product",
    title: "Full-stack interfaces",
    accentWord: "built to ship.",
    body: "Web apps, browser extensions, multilingual fragrance advisors, and natural-language search across 13,000+ records—secured with JWT, AES-256-GCM, and automated tests.",
    meta: "React · TypeScript · Express · Django REST",
    color: "#7c5cff",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "repomind",
    index: "01",
    title: "RepoMind",
    subtitle: "Code Q&A with Citations",
    date: "Dec 2026",
    role: "Solo Project",
    viz: "ml",
    accentColor: "#ff5a1f",
    summary:
      "Answers repository questions with line-level citations and explicitly refuses to answer when supporting evidence is missing.",
    metricValue: "0.729",
    metricLabel: "Recall@8 (vs 0.589 BM25)",
    stack: ["Python", "FastAPI", "Qdrant"],
    highlights: [
      "Engineered a code question-answering system returning exact line-level citations or refusing without evidence.",
      "Raised Recall@8 from 0.589 (BM25 baseline) to 0.729 using hybrid search.",
      "Evaluated retrieval performance across 28 held-out questions.",
    ],
    architectureNote:
      "Hybrid retrieval combining lexical BM25 signals with vector search in Qdrant behind a FastAPI service, designed around strict evidence gating so answers never invent unsupported code lines.",
    repoUrl: "https://github.com/mahimaapriyadharshinis/RepoMind",
    liveUrl: null,
  },
  {
    id: "haleeco",
    index: "02",
    title: "HaLeeCo",
    subtitle: "Coding Flashcard Platform",
    date: "Aug – Dec 2026",
    role: "Web App & Extension",
    viz: "security",
    accentColor: "#7c5cff",
    summary:
      "Web app and browser extension turning coding problems into SM-2 spaced-repetition review cards with verified Gemini quizzes.",
    metricValue: "50+",
    metricLabel: "Automated tests",
    stack: ["React", "TypeScript", "Express"],
    highlights: [
      "Built a web app and browser extension that convert coding problems into SM-2 review cards.",
      "Integrated two-step verified AI quizzes powered by Google Gemini.",
      "Secured user data with JWT authentication, AES-256-GCM encryption, and rate limiting.",
      "Backed the platform with 50+ automated tests.",
    ],
    architectureNote:
      "Paired a React + TypeScript web client and browser extension with an Express API handling spaced-repetition scheduling, encrypted storage, rate-limited endpoints, and two-step quiz verification.",
    repoUrl: "https://github.com/mahimaapriyadharshinis/Super-HaLeeCo",
    liveUrl: "https://haleeco.onrender.com",
  },
  {
    id: "parse-bench",
    index: "03",
    title: "Parse Bench",
    subtitle: "Compiler for a C-like Language",
    date: "Aug – Sep 2026",
    role: "Systems & Compilers",
    viz: "asm",
    accentColor: "#0f9d6b",
    summary:
      "Compiler for a C-like language featuring a DFA lexer, LL(1) parser, semantic analysis, x86-64 back end, and COFF object writer.",
    metricValue: "65",
    metricLabel: "Automated tests",
    stack: ["C99", "x86-64"],
    highlights: [
      "Implemented a DFA lexer and an LL(1) parser with computed FIRST and FOLLOW sets.",
      "Constructed semantic analysis, intermediate code generation, and an x86-64 back end.",
      "Wrote a COFF object-file writer alongside 65 automated tests.",
    ],
    architectureNote:
      "Structured as a multi-stage compiler pipeline in portable C99—from lexical DFA scanning and table-driven LL(1) parsing through IR generation to native x86-64 COFF output.",
    repoUrl: "https://github.com/mahimaapriyadharshinis/Parse_Bench",
    liveUrl: null,
  },
  {
    id: "caresync",
    index: "04",
    title: "CARESync",
    subtitle: "Hospital Resource Sync",
    date: "Aug – Oct 2026",
    role: "Team Project",
    viz: "cloud",
    accentColor: "#2f6bff",
    summary:
      "Urgency-based synchronization of hospital resource data engineered to cut redundant network traffic in simulation.",
    metricValue: "31.6%",
    metricLabel: "Fewer messages vs continuous",
    stack: ["Python", "FastAPI", "SDN"],
    highlights: [
      "Co-developed urgency-based synchronization of hospital resource data.",
      "Cut message volume by 31.6% compared with continuous synchronization in simulation.",
    ],
    architectureNote:
      "Combined FastAPI services with Software-Defined Networking (SDN) simulation to prioritize urgent state updates over unnecessary continuous polling.",
    repoUrl: "https://github.com/mahimaapriyadharshinis/caresync",
    liveUrl: null,
    isTeam: true,
  },
];

export const CAMPUS_INFO = {
  institution: "Vellore Institute of Technology",
  shortName: "VIT Vellore",
  location: "Vellore, Tamil Nadu",
  degree: "B.Tech in Computer Science and Engineering",
  expected: "Expected 2028",
  cgpa: "9.24",
  cgpaMax: "/10",
  coursework: [
    "Data Structures and Algorithms",
    "Design and Analysis of Algorithms",
    "Object-Oriented Programming",
    "Web Programming",
    "Theory of Computation",
    "Computer Architecture and Organization",
    "Discrete Mathematics and Graph Theory",
    "Probability and Statistics",
  ],
  involvement: {
    role: "Senior Core Member, TAMS (AI and ML Club)",
    detail: "Mentored junior students and supported club events at the graVITas expo.",
  },
  schooling: [
    { label: "Class XII", score: "92%", note: "Senior Secondary" },
    { label: "Class X", score: "94%", note: "Secondary" },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "Languages",
    index: "01",
    label: "Languages",
    color: "#2f6bff",
    items: [
      "Java",
      "Python",
      "C",
      "C++",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "Frameworks",
    index: "02",
    label: "Frameworks",
    color: "#7c5cff",
    items: [
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "Django REST",
      "PyTorch",
      "LangGraph",
    ],
  },
  {
    id: "Databases",
    index: "03",
    label: "Databases",
    color: "#0f9d6b",
    items: ["PostgreSQL", "SQLite", "MongoDB", "Qdrant"],
  },
  {
    id: "Tools",
    index: "04",
    label: "Tools",
    color: "#ff5a1f",
    items: [
      "Git",
      "GitHub",
      "REST APIs",
      "Docker",
      "ROS 2",
      "Gazebo",
      "n8n",
      "Figma",
    ],
  },
];

export const EXPERIENCE_META = {
  role: "Software Development Intern",
  company: "Titan Company Limited",
  location: "Bengaluru",
  period: "May – Aug 2026",
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "ai-scent-advisor",
    index: "01",
    title: "AI Scent Advisor",
    stack: ["Django REST", "LangGraph", "MongoDB", "Sarvam AI"],
    description:
      "9-node LangGraph recommender with Tamil and Hindi input support.",
    metric: "9-node workflow",
    repoUrl: "https://github.com/mahimaapriyadharshinis/AI-fragrance-advisor",
  },
  {
    id: "gpt-from-scratch",
    index: "02",
    title: "GPT-Style Language Model",
    stack: ["Python", "PyTorch"],
    description:
      "GPT-style transformer built from scratch; RoPE cut validation loss from 2.84 to 2.04 in ablations.",
    metric: "Loss 2.84 → 2.04",
    repoUrl: "https://github.com/mahimaapriyadharshinis/Llm_M",
  },
  {
    id: "virtual-try-on",
    index: "03",
    title: "Virtual Try-On",
    stack: ["FastAPI", "Gemini"],
    description:
      "Web app and API automating photorealistic outfit draping.",
    metric: "Web app & API",
    repoUrl: null,
  },
  {
    id: "saree-chatbot",
    index: "04",
    title: "Saree Chatbot",
    stack: ["n8n", "Gemini", "JavaScript"],
    description:
      "Natural-language search over 13,000+ spreadsheet records with keyword and price filtering.",
    metric: "13,000+ records",
    repoUrl: "https://github.com/mahimaapriyadharshinis/saree-chatbot",
  },
];

export const BEYOND_CODE: BeyondCodeItem[] = [
  {
    id: "apple-picking-paper",
    index: "01",
    category: "Research",
    title: "Robotic Apple Picking",
    status: "Under review",
    summary:
      "Research paper on grip control using contact and vision sensing.",
    detail: "19/20 simulated picks",
    accent: "#ff5a1f",
  },
  {
    id: "gssoc-2026",
    index: "02",
    category: "Open Source",
    title: "GSSoC 2026 Contributor",
    status: "2026",
    summary:
      "Delivered real-time chat and analytics features for open-source web apps using JavaScript.",
    detail: "JavaScript · Real-time & Analytics",
    accent: "#0f9d6b",
  },
  {
    id: "tams-club",
    index: "03",
    category: "Leadership",
    title: "TAMS AI & ML Club",
    status: "Senior Core Member",
    summary:
      "Supported club events at the graVITas expo and mentored junior students at VIT Vellore.",
    detail: "VIT Vellore · graVITas Expo",
    accent: "#7c5cff",
  },
];
