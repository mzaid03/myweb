export type Site = {
  name: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
};

export const SITE: Site = {
  name: "Mohammed Zaid",
  tagline: "Mathematics & Computer Science @ UC San Diego • Full-Stack + ML • Builder",
  location: "San Diego, CA",
  email: "mdyasinzaidabir@gmail.com",
  phone: "(562) 417-5854",
  github: "https://github.com/mzaid03",
  linkedin: "https://www.linkedin.com/in/mohammed-zaid",
};

export type Education = {
  school: string;
  degree: string;
  meta: string;
  coursework: string[];
};

export const EDUCATION: Education = {
  school: "University of California, San Diego",
  degree: "B.S. in Mathematics & Computer Science",
  meta: "GPA: 3.90 • Dean’s Honors • Expected Graduation: June 2026",
  coursework: [
    "Algorithmic Design and Analysis",
    "Computer Systems Organization",
    "Operating Systems",
    "Software Engineering",
    "Networks and Communications",
    "Digital Architecture",
    "Computation and Hardware Acceleration",
  ],
};

export type ExperienceItem = {
  org: string;
  title: string;
  location: string;
  dates: string;
  bullets: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "Muslim Tech Collaborative",
    title: "Vice President",
    location: "La Jolla, CA",
    dates: "Sep 2022 — Present",
    bullets: [
      "Taught 150+ students C++ + core dev tools (Git, Valgrind, gdb, JUnit, Unix architecture).",
      "Built 10+ full-stack apps using React/Node.js and agile sprints to grow member engineering skill.",
      "Developed ML pipelines with TensorFlow, streamlining preprocessing/training to reach ~99% accuracy.",
    ],
  },
  {
    org: "VEX Robotics",
    title: "Founder & President",
    location: "Lake Elsinore, CA",
    dates: "Aug 2021 — Jun 2022",
    bullets: [
      "Formed a 100+ member org; mentored teams and led end-to-end robot builds.",
      "Used data-driven tuning to boost robotic precision by 50% and cut errors by 30% (C).",
      "Troubleshot embedded control systems and optimized performance for high-speed operation.",
    ],
  },
];

export type ProjectLinkSet = {
  repo: string;
  live: string;
};

export type Project = {
  name: string;
  dates: string;
  description: string;
  highlights: string[];
  tags: string[];
  links: ProjectLinkSet;
};

export const PROJECTS: Project[] = [
  {
    name: "Task Manager",
    dates: "Aug 2025 — Present",
    description:
      "Team-built student productivity app combining to-do + calendar for assignment tracking with fast, clean UX.",
    highlights: [
      "Full-stack focus with HTML/CSS + JavaScript for dynamic interaction",
      "Agile weekly sprint planning; decomposed features into sprint backlogs",
    ],
    tags: ["JavaScript", "HTML/CSS", "Agile", "Team of 3"],
    links: {
      repo: "",
      live: "",
    },
  },
  {
    name: "IoT Botnet Detection System",
    dates: "Aug 2025 — Sep 2025",
    description:
      "Scalable ML pipeline on the UCI N-BaIoT dataset (7M+ records) to detect device-specific cyberattacks.",
    highlights: [
      "Removed 157K+ duplicates; corrected class imbalance to improve fairness by 92%",
      "Decision Tree achieved 99.96% accuracy with 86 misclassifications on 205K samples",
    ],
    tags: ["Python", "Scikit-learn", "Pandas", "ML", "Security"],
    links: { repo: "", live: "" },
  },
  {
    name: "FIFA Rankings & Political Corruption Analysis",
    dates: "Mar 2025 — Jun 2025",
    description:
      "Data pipeline across 106 countries analyzing links between governance indices and FIFA performance.",
    highlights: [
      "Automated 1M+ transformations across CPI, press freedom, and GDP data",
      "Built 25+ visualizations + 3 K-Means clusters to uncover statistical patterns",
    ],
    tags: ["Python", "Clustering", "Data Viz", "K-Means"],
    links: { repo: "", live: "" },
  },
];

export type Skills = {
  languages: string[];
  frameworks: string[];
  cloud: string[];
  db: string[];
  practices: string[];
  certs: string[];
};

export const SKILLS: Skills = {
  languages: ["Python", "Java", "JavaScript", "TypeScript", "C++", "C", "Go", "MATLAB"],
  frameworks: ["React", "Next.js 14", "Node.js", "Tailwind", "Redis", "Prisma", "TensorFlow", "Scikit-learn"],
  cloud: ["AWS (EC2, S3, Lambda)", "Docker", "CI/CD", "Linux", "Microservices", "Railway"],
  db: ["PostgreSQL", "SQL", "NoSQL"],
  practices: ["Agile", "SDLC", "Debugging", "Distributed Systems", "Operational Excellence"],
  certs: ["HackerRank: Advanced Python, Advanced JavaScript, Basic SQL, Basic Go, Software Engineer"],
};

export type NavItem = {
  id: string;
  label: string;
};

export const NAV: NavItem[] = [
  { id: "top", label: "Top" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
