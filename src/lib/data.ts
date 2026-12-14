/**
 * Single source of truth for all portfolio content.
 * Editing your resume? You (almost) only ever need to touch this file.
 */

import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Sparkles,
  Trophy,
  Users,
  Gamepad2,
  Dribbble,
  Globe,
  FlaskConical,
  Medal,
} from "lucide-react";

export const PROFILE = {
  name: "Shwetanshu Sood",
  email: "shwetanshusood9102001@gmail.com",
  phone: "+91 7807253647",
  location: "Mandi, India",
  socials: {
    github: "https://github.com/711GHOST",
    linkedin: "https://www.linkedin.com/in/shwetanshu-sood",
    resume: "/resume.pdf",
  },
};

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "MBA",
    field: "Data Science & Artificial Intelligence",
    institution: "Indian Institute of Technology, Mandi",
    location: "Mandi, India",
    duration: "2025 - 2027",
    gpa: "8.43 / 10",
  },
  {
    degree: "B.E.",
    field: "Computer Science & Engineering (AI & ML)",
    institution: "Chandigarh University",
    location: "Chandigarh, India",
    duration: "2020 - 2024",
    gpa: "8.59 / 10",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      "Python",
      "C / C++",
      "TypeScript",
      "JavaScript",
      "Java",
      "SQL",
      "Data structures & algorithms",
    ],
  },
  {
    category: "Web development",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Flask",
      "FastAPI",
      "Tailwind CSS",
      "Three.js",
    ],
  },
  {
    category: "Data Science & ML",
    items: [
      "TensorFlow",
      "PyTorch",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "EDA",
      "Feature Engineering",
      "Statistical Analysis",
      "Model Evaluation",
      "Recommendation Systems",
    ],
  },
  {
    category: "Generative AI",
    items: [
      "RAG",
      "LangChain",
      "LLMs",
      "Sentence Transformers",
      "Qdrant",
      "Gemini",
      "Cohere",
    ],
  },
  {
    category: "BI & Visualization",
    items: ["Power BI", "Tableau", "Matplotlib", "Plotly", "Streamlit"],
  },
  {
    category: "Databases",
    items: ["SQL Server", "MySQL", "MongoDB", "Oracle", "Azure Synapse"],
  },
  {
    category: "Cloud & Tools",
    items: [
      "GCP",
      "Microsoft Azure",
      "Azure Blob Storage",
      "Git",
      "REST APIs",
      "Docker",
    ],
  },
  {
    category: "Business & Analytics",
    items: [
      "Advanced Excel",
      "KPI Tracking",
      "Forecasting",
      "Market Research",
      "Dashboarding",
    ],
  },
];

interface Job {
  company: string;
  role: string;
  location: string;
  duration: string;
  award: string;
  points: string[];
  stack: string[];
  stats?: { value: number; suffix: string; label: string }[];
}

export const EXPERIENCE: Job = {
  company: "Tata Consultancy Services (TCS)",
  role: "Software Engineer",
  location: "Noida, Uttar Pradesh",
  duration: "June 2024 - July 2025",
  award: "TCS Gems Award",
  points: [
    "I automated statistical reporting with Python, python-docx and openpyxl. I cleaned and validated data from SQL Server and Azure Synapse before it reached business teams.",
    "My scripts handled multiple report formats and cut manual work by about 60%.",
  ],
  stats: [
    { value: 40, suffix: "%", label: "Reporting efficiency" },
    { value: 60, suffix: "%", label: "Less manual work" },
    { value: 95, suffix: "%", label: "Data accuracy" },
  ],
  stack: [
    "Python",
    "SQL Server",
    "Azure Synapse",
    "Excel Automation",
    "Data Pipelines",
    "Data Analytics",
    "Reporting Automation",
  ],
};

export const INTERNSHIP: Job = {
  company: "Agile Capital Services",
  role: "Marketing & Finance Intern",
  location: "Remote",
  duration: "May 2026 - July 2026",
  award: "Best Presentation Award",
  points: [
    "I used customer and market data to identify audiences for investment plans and delivered training on finance and portfolio management.",
  ],
  stack: [
    "Market Research",
    "Sales Strategy",
    "Portfolio Management",
    "Financial Analysis",
  ],
};

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  featured?: boolean;
  github?: string;
  demo?: string;
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "truthlayer",
    title: "TruthLayer",
    tagline: "Checking the numbers behind business reports",
    description:
      "TruthLayer compares claims in reports with the files behind them. Reviewers can trace a discrepancy to the original data and see how the audit reached its verdict.",
    tech: ["Next.js", "FastAPI", "SQLAlchemy", "Python"],
    featured: true,
    highlights: [
      "A rules-based engine calculates each verdict independently of AI suggestions.",
      "Saved audits include claim-level evidence and exports to PDF, CSV and Excel.",
    ],
  },
  {
    id: "jobpilot",
    title: "JobPilot AI",
    tagline: "Job matching and application tracking in one place",
    description:
      "JobPilot brings jobs from public feeds and manual imports into one workspace. Candidates can see why a role matches their experience and tailor a résumé using facts they have verified.",
    tech: ["Next.js", "FastAPI", "Redis", "Celery", "SQLAlchemy"],
    featured: true,
    highlights: [
      "Match scores distinguish requirements from preferences and explain skill gaps.",
      "Recurring searches and application timelines help candidates track follow-ups. Candidates review and submit applications themselves.",
    ],
  },
  {
    id: "moodwave",
    title: "MoodWave Music Matcher",
    tagline: "A soundtrack that responds to facial expressions",
    description:
      "MoodWave uses a convolutional neural network to estimate emotion from facial expressions, then recommends songs based on that prediction. The project also led to a paper published on IEEE Xplore.",
    tech: ["TensorFlow", "React", "Node.js", "MongoDB", "CNN"],
    featured: true,
    github: "https://github.com/711GHOST/MoodWave-MusicMatcher",
    demo: "https://moodwave-iota.vercel.app/",
    highlights: [
      "Real-time facial expression classification feeds a music recommendation engine.",
      "The web app connects model predictions to a personalized listening experience.",
    ],
  },
  {
    id: "jarvis",
    title: "JARVIS",
    tagline: "A voice-controlled desktop assistant for Windows",
    description:
      "JARVIS listens for a wake word, transcribes speech with Whisper and uses a language model to choose tools for desktop tasks. A browser interface displays the transcript and system activity.",
    tech: ["Python", "Whisper", "Ollama", "FastAPI", "SQLite", "WebSockets"],
    featured: true,
    highlights: [
      "Switches between a local model and a cloud provider.",
      "Keeps conversation history in SQLite and streams updates to the interface.",
    ],
  },
  {
    id: "research-agent",
    title: "Research Scholar Agent",
    tagline: "Literature reviews with traceable citations",
    description:
      "A research assistant that searches academic literature and turns relevant papers into a structured review. Readers can follow citations back to the sources.",
    tech: [
      "Semantic Scholar",
      "Gemini",
      "React",
      "Node.js",
      "MongoDB",
      "Python",
    ],
    github: "https://github.com/711GHOST/Research-Scholar-Agent",
    demo: "https://research-scholar-agent-delta.vercel.app",
    highlights: [
      "Searches for papers through Semantic Scholar.",
      "Organizes related findings and citations into one review.",
    ],
  },
  {
    id: "rag-system",
    title: "RAG Studio",
    tagline: "Question answering over uploaded documents",
    description:
      "A document search tool that retrieves related passages and uses them to generate answers. Readers can check the supporting context alongside each answer.",
    tech: ["FastAPI", "Qdrant", "Gemini", "Cohere", "RAG"],
    github: "https://github.com/711GHOST/Assessment_Track_B",
    demo: "https://rag-application-kohl.vercel.app",
    highlights: [
      "Indexes document embeddings for semantic retrieval.",
      "Re-ranks passages before sending context to the language model.",
    ],
  },
  {
    id: "followback",
    title: "FollowBack",
    tagline: "Private analysis of Instagram data exports",
    description:
      "FollowBack reads an Instagram export in the browser, shows mutual and one-way relationships, and compares snapshots over time. Relationship data stays on the device.",
    tech: ["React", "TypeScript", "Web Workers", "IndexedDB", "Vite"],
    highlights: [
      "Parses ZIP or JSON files in a background worker.",
      "Supports local snapshots, filtering, and CSV exports without asking for an Instagram login.",
    ],
  },
  {
    id: "latex",
    title: "LaTeX2Word AI",
    tagline: "From an Overleaf project to an editable Word document",
    description:
      "A conversion pipeline that compiles LaTeX projects and reconstructs the document in Word. The compiled PDF provides a reference for checking layout fidelity.",
    tech: ["Next.js", "FastAPI", "Celery", "PostgreSQL", "Docker"],
    highlights: [
      "Handles equations, tables, figures and references in multi-file projects.",
      "Uses an intermediate document model to separate parsing from Word rendering.",
    ],
  },
  {
    id: "elf-calculator",
    title: "The Elf Calculator",
    tagline: "Shorter arithmetic programs for 1,000 Kaggle puzzles",
    description:
      "For Kaggle’s Santa 2026 challenge, I built a local toolkit that searches for shorter arithmetic programs under strict limits on instructions, registers and intermediate values.",
    tech: ["Python", "C++", "OR-Tools", "CP-SAT"],
    highlights: [
      "Combines original search experiments with attributed public starting solutions.",
      "Two independent validators replay every program to check each calculation and constraint.",
    ],
  },
  {
    id: "brain-tumor",
    title: "Brain Tumor Detection & Segmentation",
    tagline: "Classifying MRI scans and mapping tumor regions",
    description:
      "An experimental computer vision pipeline for classifying brain MRI scans and generating pixel-level segmentation masks.",
    tech: ["U-Net", "CNN", "Python", "Medical imaging"],
    github:
      "https://github.com/711GHOST/Brain-Tumor-Detection-with-Segmentation",
    highlights: [
      "Preprocesses scans for training and evaluation.",
      "Explores separate classifiers and a joint classification and segmentation model.",
    ],
  },
  {
    id: "smart-ats",
    title: "Smart ATS Resume Checker",
    tagline: "Comparing a résumé with a job description",
    description:
      "A résumé analysis tool that compares the language in a résumé against a role’s requirements and suggests areas to clarify.",
    tech: ["NLP", "Generative AI", "Python", "Streamlit"],
    highlights: [
      "Identifies relevant experience through semantic matching.",
      "Surfaces missing keywords for the candidate to review.",
    ],
  },
  {
    id: "whatsapp-analysis",
    title: "WhatsApp Chat Analysis",
    tagline: "Exploring activity patterns in chat exports",
    description:
      "An interactive dashboard that parses WhatsApp exports and visualizes when a group is active, how participants contribute and which emoji they use most.",
    tech: ["Python", "Pandas", "NLP", "Streamlit"],
    highlights: [
      "Compares message frequency over time.",
      "Summarizes sentiment and emoji usage for individual participants.",
    ],
  },
  {
    id: "himchaal",
    title: "HimChaal",
    tagline: "Researching the commute to and from IIT Mandi",
    description:
      "For this MBA venture project, I studied where transport options fell short for people travelling to IIT Mandi. Interviews, a survey and competitor research informed a proposal for a cab service.",
    tech: [
      "Market research",
      "User interviews",
      "Market sizing",
      "Product strategy",
    ],
    highlights: [
      "Surveyed 121 people and compared Ola, Uber, Rapido and HRTC.",
      "Found a ₹250–₹5,500 fare range and a schedule mismatch for 62% of respondents.",
    ],
  },
];

export interface Achievement {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: Trophy,
    title: "Top 30 - Amazon ML Challenge",
    description:
      "Ranked in the top 30 among thousands of participants in Amazon's flagship machine-learning competition.",
  },
  {
    icon: Sparkles,
    title: "National Hackathon Representative",
    description:
      "Represented the university across multiple national-level hackathons, shipping under intense time pressure.",
  },
  {
    icon: Brain,
    title: "Machine Learning Champion",
    description:
      "Recognized as a Machine Learning Champion for consistent excellence in applied ML projects.",
  },
  {
    icon: Globe,
    title: "IMUN Conference - Verbal Commendation",
    description:
      "Awarded a Verbal Commendation at the 2022 IMUN Conference for strong communication and case-based reasoning.",
  },
  {
    icon: FlaskConical,
    title: "State-Level Science Exhibition",
    description:
      "Qualified for the State-Level Science Exhibition (2019) - an early marker of research and innovation aptitude.",
  },
  {
    icon: Medal,
    title: "School Topper - CBSE",
    description:
      "Finished as school topper in both the Class 10 and Class 12 CBSE board examinations.",
  },
];

export interface Publication {
  title: string;
  venue: string;
  description: string;
  url: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    title:
      "MoodWave Music Matcher: An Exploration of AI-Driven Music Curation Based on Facial Analysis",
    venue: "IEEE Xplore",
    description:
      "Peer-reviewed research on AI-driven music curation that reads facial emotion to personalize recommendations in real time.",
    url: "https://ieeexplore.ieee.org/document/10730321",
  },
  {
    title: "Smart Security in Conjunction with IoT and Deep Learning",
    venue: "ResearchGate",
    description:
      "Research on an intelligent security system that pairs IoT sensing with deep-learning-based detection for smarter, automated monitoring.",
    url: "https://www.researchgate.net/publication/360890031_Smart_Security_in_Conjunction_with_IOT_And_Deep_Learning",
  },
];

export interface LeadershipItem {
  role: string;
  org: string;
  duration: string;
  detail: string;
  icon: LucideIcon;
}

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Coordinator - Industry Interaction Cell",
    org: "IIT Mandi",
    duration: "2025 - Present",
    detail:
      "Organize industry talks with business leaders and liaise with senior management to shape collaboration initiatives.",
    icon: Users,
  },
  {
    role: "IEEE Representative",
    org: "Chandigarh University · Delhi Section",
    duration: "2020 - 2024",
    detail:
      "Elected for leadership and technical contribution. Led a team of five through the B.E. capstone project.",
    icon: Users,
  },
  {
    role: "Training & Pre-Placements Class Representative",
    org: "Chandigarh University",
    duration: "2024 - 2025",
    detail:
      "Coordinated peer career readiness and placement preparation with senior management.",
    icon: Users,
  },
];

export interface Pursuit {
  label: string;
  detail: string;
  icon: LucideIcon;
}

export const PURSUITS: Pursuit[] = [
  {
    label: "Basketball",
    detail: "District & State-level player through high school.",
    icon: Dribbble,
  },
  {
    label: "E-Sports",
    detail: "Representative player - Call of Duty: Mobile (Asia Region).",
    icon: Gamepad2,
  },
];

export interface CodingProfile {
  label: string;
  url: string;
}

export const CODING_PROFILES: CodingProfile[] = [
  {
    label: "LeetCode",
    url: "https://leetcode.com/u/shwetanshu_sood",
  },
  {
    label: "Codeforces",
    url: "https://codeforces.com/profile/shwetanshusood",
  },
  {
    label: "CodeChef",
    url: "https://www.codechef.com/users/shwetanshu_12",
  },
  {
    label: "Kaggle",
    url: "https://www.kaggle.com/shwetanshusood",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#publications" },
];
