export type VizKind = "ml" | "security" | "asm" | "cloud";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  date: string;
  role: string;
  viz: VizKind;
  summary: string;
  problem: string;
  myContribution: string;
  keyDecision: string;
  metricValue: string;
  metricLabel: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  liveUrl: string | null;
  isTeam?: boolean;
}

export interface StatItem {
  value: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: "Languages" | "Frameworks" | "Databases" | "Tools";
  label: string;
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
  repoUrl: string | null;
}

export const SITE_PROFILE = {
  name: "S. Mahimaa Priyadharshini",
  role: "Software Engineer — AI/ML & Full-Stack",
  location: "Vellore, Tamil Nadu",
  email: "mahimaapriyadharshinis@gmail.com",
  status: "Seeking a software engineering internship",
  github: "https://github.com/mahimaapriyadharshinis",
  linkedin: "https://linkedin.com/in/mahimaa-priyadharshini-b58b15363",
  leetcode: "https://leetcode.com/u/monamonagasolina",
  resumePath: "/resume.pdf",
  summary:
    "Third-year Computer Science student at VIT Vellore with internship experience at Titan. Skilled in Java, Python, Data Structures and Algorithms, and Object-Oriented Programming, with hands-on work in full-stack web development, REST APIs, and LLM applications.",
};

export const SECTIONS = [
  { id: "top", index: "", label: "Home", polarity: "ink" as const },
  { id: "about", index: "01", label: "About", polarity: "ink" as const },
  { id: "work", index: "02", label: "Work", polarity: "paper" as const },
  { id: "campus", index: "03", label: "Campus", polarity: "ink" as const },
  { id: "skills", index: "04", label: "Skills", polarity: "paper" as const },
  { id: "experience", index: "05", label: "Experience", polarity: "ink" as const },
  { id: "beyond", index: "06", label: "Beyond", polarity: "paper" as const },
  { id: "contact", index: "07", label: "Contact", polarity: "ink" as const },
];

export const STATS: StatItem[] = [
  {
    value: "0.729",
    suffix: "",
    label: "Recall@8",
    detail: "RepoMind hybrid search (vs 0.589 BM25)",
  },
  {
    value: "13,000",
    suffix: "+",
    label: "Records Searchable",
    detail: "Saree Chatbot inventory search",
  },
  {
    value: "50",
    suffix: "+",
    label: "Automated Tests",
    detail: "HaLeeCo platform",
  },
  {
    value: "65",
    suffix: "",
    label: "Compiler Tests",
    detail: "Parse Bench C99 pipeline",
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
    summary:
      "Answers repository questions with line-level citations and explicitly refuses to answer when supporting evidence is missing.",
    problem:
      "Standard code Q&A tools often hallucinate plausible-sounding explanations or reference lines that do not exist in the repository.",
    myContribution:
      "Designed and implemented the ingestion pipeline, hybrid retrieval experiments across 7 setups on psf/requests, Qdrant vector indexing, FastAPI service, and refusal gating end to end.",
    keyDecision:
      "Enforced strict evidence gating over hybrid BM25 + dense retrieval so questions without sufficient supporting context return a refusal instead of a guessed answer—raising Recall@8 from 0.589 to 0.729 on 28 held-out questions.",
    metricValue: "0.729",
    metricLabel: "Recall@8 (vs 0.589 BM25)",
    stack: ["Python", "FastAPI", "Qdrant"],
    highlights: [
      "Returns exact file and line-level citations or refuses when evidence is insufficient.",
      "Raised Recall@8 from 0.589 (BM25 baseline) to 0.729 with hybrid search.",
      "Evaluated across 28 held-out questions on the psf/requests codebase.",
    ],
    repoUrl: "https://github.com/mahimaapriyadharshinis/RepoMind",
    liveUrl: null,
  },
  {
    id: "haleeco",
    index: "02",
    title: "HaLeeCo",
    subtitle: "Coding Flashcard Platform",
    date: "Aug – Dec 2026",
    role: "Solo Full-Stack & Extension",
    viz: "security",
    summary:
      "Web app and browser extension turning coding problems into SM-2 spaced-repetition review cards with verified Gemini quizzes.",
    problem:
      "Solving coding problems once rarely builds long-term recall of patterns, edge cases, and time/space trade-offs during interviews.",
    myContribution:
      "Built the React + TypeScript web app, browser extension, Express API, SM-2 review scheduler, two-step Gemini quiz verifier, JWT/AES-256-GCM security layer, and 50+ automated tests.",
    keyDecision:
      "Used a two-step verification pass for Gemini-generated quizzes and encrypted sensitive user data with AES-256-GCM behind JWT auth and rate limiting instead of trusting raw single-shot LLM output.",
    metricValue: "50+",
    metricLabel: "Automated tests",
    stack: ["React", "TypeScript", "Express"],
    highlights: [
      "Web app and browser extension convert coding problems into SM-2 review cards.",
      "Integrated two-step verified AI quizzes powered by Google Gemini.",
      "Secured user data with JWT, AES-256-GCM encryption, and rate limiting; wrote 50+ automated tests.",
    ],
    repoUrl: "https://github.com/mahimaapriyadharshinis/Super-HaLeeCo",
    liveUrl: "https://haleeco.onrender.com",
  },
  {
    id: "parse-bench",
    index: "03",
    title: "Parse Bench",
    subtitle: "Compiler for a C-like Language",
    date: "Aug – Sep 2026",
    role: "Solo Systems Project",
    viz: "asm",
    summary:
      "Complete compiler pipeline in C99 featuring a DFA lexer, LL(1) parser, semantic analysis, x86-64 back end, and COFF object writer.",
    problem:
      "Most toy parsers stop at an AST and skip the harder compiler phases—symbol semantics, code generation, and binary object emission.",
    myContribution:
      "Implemented every stage in C99: DFA scanner, LL(1) parser with computed FIRST/FOLLOW sets and parse table, semantic analyzer, three-address IR generator, x86-64 back end, COFF writer, and 65 automated tests.",
    keyDecision:
      "Built an explicit FIRST/FOLLOW and LL(1) table construction pass with dual error recovery so grammar conflicts are proven upfront and invalid programs produce useful diagnostics.",
    metricValue: "65",
    metricLabel: "Automated tests",
    stack: ["C99", "x86-64"],
    highlights: [
      "Implemented a DFA lexer and LL(1) parser with computed FIRST and FOLLOW sets.",
      "Constructed semantic analysis, intermediate code generation, and an x86-64 back end.",
      "Wrote a COFF object-file writer and 65 automated tests.",
    ],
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
    summary:
      "Adaptive SDN framework synchronizing emergency hospital resource data under communication constraints with 31.6% fewer messages.",
    problem:
      "Continuous polling across multiple hospitals wastes bandwidth during constrained network conditions when most resource updates are not urgent.",
    myContribution:
      "Co-developed the urgency-based synchronization logic and FastAPI simulation services comparing event-driven updates against continuous synchronization baselines.",
    keyDecision:
      "Prioritized state pushes by clinical urgency thresholds instead of fixed-interval broadcasting, cutting total simulated message volume by 31.6%.",
    metricValue: "31.6%",
    metricLabel: "Fewer messages vs continuous",
    stack: ["Python", "FastAPI", "SDN"],
    highlights: [
      "Co-developed urgency-based synchronization of ICU, ER, and ventilator resource data.",
      "Cut message volume by 31.6% versus continuous synchronization in simulation.",
    ],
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
  cgpa: "9.22",
  cgpaMax: "/10",
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Computer Networks",
  ],
  schooling: [
    { label: "Class XII", score: "92%", note: "Senior Secondary" },
    { label: "Class X", score: "94%", note: "Secondary" },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "Languages",
    label: "Languages",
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
    label: "Frameworks",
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
    label: "Databases",
    items: ["PostgreSQL", "SQLite", "MongoDB", "Qdrant"],
  },
  {
    id: "Tools",
    label: "Tools",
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
      "Designed a 9-node LangGraph fragrance recommender with Tamil and Hindi input support.",
    metric: "9-node workflow",
    repoUrl: "https://github.com/mahimaapriyadharshinis/AI-fragrance-advisor",
  },
  {
    id: "gpt-from-scratch",
    index: "02",
    title: "GPT-Style Language Model",
    stack: ["Python", "PyTorch"],
    description:
      "Trained a decoder-only transformer built from scratch; RoPE cut validation loss from 2.84 to 2.04 in ablations.",
    metric: "Loss 2.84 → 2.04",
    repoUrl: "https://github.com/mahimaapriyadharshinis/Llm_M",
  },
  {
    id: "virtual-try-on",
    index: "03",
    title: "Virtual Try-On",
    stack: ["FastAPI", "Google Gemini"],
    description:
      "Developed an API and web app to automate photorealistic outfit draping.",
    metric: "Web app & API",
    repoUrl: null,
  },
  {
    id: "saree-chatbot",
    index: "04",
    title: "Saree Chatbot",
    stack: ["n8n", "Gemini API", "JavaScript"],
    description:
      "Enabled natural-language search over 13,000+ spreadsheet records with keyword and price filtering.",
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
      "Submitted a paper on grip control using contact and vision sensing with a UR5e arm and DexHand v2 in ROS 2 and Gazebo.",
    detail: "19/20 simulated picks",
    repoUrl: "https://github.com/mahimaapriyadharshinis/ur_gz_apple_gripper",
  },
  {
    id: "gssoc-2026",
    index: "02",
    category: "Open Source",
    title: "GirlScript Summer of Code",
    status: "2026 Contributor",
    summary:
      "Delivered real-time chat and analytics features for open-source web apps using JavaScript.",
    detail: "JavaScript · Real-time & Analytics",
    repoUrl: null,
  },
  {
    id: "tams-club",
    index: "03",
    category: "Leadership",
    title: "TAMS (AI & ML Club)",
    status: "Senior Core Member",
    summary:
      "Supported club events at the graVITas expo and mentored junior students at VIT Vellore.",
    detail: "VIT Vellore · graVITas Expo",
    repoUrl: null,
  },
];
