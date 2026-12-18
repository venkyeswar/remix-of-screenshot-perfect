export const profile = {
  name: "Popuri Charan",
  firstName: "POPURI",
  lastName: "CHARAN",
  roles: ["Frontend Engineer", "React Developer", "Web Developer"],
  taglines: [
    "Building scalable web experiences.",
    "Creating beautiful interfaces.",
    "Turning ideas into products.",
  ],
  email: "popuricharan1234@gmail.com",
  phone: "+91-9676707265",
  phoneHref: "tel:+919676707265",
  github: "https://github.com/pcharan0612",
  githubLabel: "github.com/pcharan0612",
  linkedin: "https://www.linkedin.com/in/popuri-charan-439bb424b/",
  linkedinLabel: "linkedin.com/in/popuri-charan",
  location: "India",
  resumeUrl: "/downloads/Popuri_Charan_Frontend.pdf",
  resumeFile: "Popuri_Charan_Frontend.pdf",
  summary:
    "Frontend Developer with 2 years of experience designing and developing scalable web applications using React.js, Angular, Node.js, JavaScript, MongoDB, SQL, and modern frontend technologies. Experienced in building reusable UI components, integrating REST APIs, implementing authentication, optimizing performance, and delivering enterprise-grade applications in Agile environments.",
  passion: "Creating scalable, user-friendly, high-performance digital experiences.",
  mission: "Ship interfaces that feel effortless for users and stay maintainable for teams.",
  vision: "Grow into an engineer who shapes products end to end, from idea to release.",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#blog", label: "Blog" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats = [
  { value: 2, suffix: "", label: "Years of experience" },
  { value: 4, suffix: "", label: "Projects" },
  { value: 27, suffix: "", label: "Technologies" },
] as const;

export type Skill = { name: string; level: number };
export type SkillGroup = { category: string; tone: "cyan" | "purple" | "blue" | "magenta"; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    tone: "cyan",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Python", level: 70 },
    ],
  },
  {
    category: "Frontend",
    tone: "purple",
    skills: [
      { name: "React", level: 94 },
      { name: "Angular", level: 78 },
      { name: "Material UI", level: 88 },
      { name: "Semantic UI", level: 80 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 86 },
    ],
  },
  {
    category: "Backend",
    tone: "blue",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    category: "Database",
    tone: "magenta",
    skills: [
      { name: "MongoDB", level: 78 },
      { name: "SQL", level: 76 },
      { name: "PostgreSQL", level: 72 },
    ],
  },
  {
    category: "Tools",
    tone: "cyan",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "GitHub Actions", level: 74 },
      { name: "Bitbucket", level: 80 },
      { name: "VS Code", level: 94 },
      { name: "Jira", level: 86 },
      { name: "Postman", level: 86 },
      { name: "Playwright", level: 74 },
      { name: "Jest", level: 80 },
      { name: "SonarQube", level: 72 },
      { name: "Redux", level: 90 },
      { name: "Context API", level: 90 },
    ],
  },
];

export const experience = {
  company: "FissionLabs",
  role: "Frontend Engineer",
  client: "Johnson & Johnson",
  period: "Feb 2025 – Present",
  projects: [
    {
      name: "Auto Code",
      achievements: [
        "Developed scalable, reusable React components that improved development efficiency and maintainability.",
        "Implemented state management with Redux and Context API for optimized data flow.",
        "Built responsive, pixel-perfect interfaces from Figma and Adobe XD designs.",
        "Improved performance through code splitting, lazy loading and optimized rendering.",
        "Integrated RESTful APIs using modern JavaScript practices.",
        "Implemented inter-repository communication through URL parameters for seamless data sharing.",
        "Authored and maintained Jest unit test suites, reducing regression risk across releases.",
        "Used SonarQube static analysis to catch code smells, bugs, duplications and security hotspots.",
      ],
    },
    {
      name: "ORCA",
      achievements: [
        "Developed scalable, reusable React components for efficiency and maintainability.",
        "Implemented state management with Redux and Context API.",
        "Built responsive, pixel-perfect interfaces from Figma and Adobe XD designs.",
        "Integrated SonarQube static analysis to drive code quality improvements.",
      ],
    },
  ],
} as const;

export const projectFilters = [
  "All",
  "React",
  "Node",
  "JavaScript",
  "Python",
  "Full Stack",
  "Frontend",
  "Backend",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  categories: ProjectFilter[];
  challenge: string;
  solution: string;
  features: string[];
  github?: string;
  live?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    title: "Auto Code",
    description: "Enterprise React application built for Johnson & Johnson at FissionLabs.",
    tech: ["React", "Redux", "Context API", "REST APIs", "Jest", "SonarQube"],
    categories: ["React", "JavaScript", "Frontend"],
    challenge: "Keeping a large enterprise app fast, consistent and safe to change across releases.",
    solution: "Reusable components, code splitting and lazy loading, backed by Jest suites and SonarQube analysis.",
    features: ["Pixel-perfect UI from Figma and Adobe XD", "Data sharing between repositories via URL parameters", "Optimized rendering"],
    note: "Private client work",
  },
  {
    title: "ORCA",
    description: "Enterprise React application built for Johnson & Johnson at FissionLabs.",
    tech: ["React", "Redux", "Context API", "SonarQube"],
    categories: ["React", "JavaScript", "Frontend"],
    challenge: "Delivering responsive screens that match the designs exactly while staying maintainable.",
    solution: "A reusable component approach with Redux and Context API for a clean data flow.",
    features: ["Reusable React components", "Responsive, pixel-perfect UI", "SonarQube quality checks"],
    note: "Private client work",
  },
  {
    title: "ML-Based Stroke Risk Prediction",
    description: "A predictive model that flags health risk from medical attributes to support early diagnosis.",
    tech: ["Python", "Flask", "NumPy", "Pandas", "HTML", "CSS"],
    categories: ["Python", "Full Stack", "Backend"],
    challenge: "Turning raw medical attributes into a reliable prediction.",
    solution: "Data preparation with NumPy and Pandas, a train/test split and a Logistic Regression model served through Flask.",
    features: ["Logistic Regression model", "Train and test evaluation", "Web interface for predictions"],
    github: "https://github.com/pcharan0612",
  },
  {
    title: "Food Munch Website",
    description: "A responsive food website with user-friendly, interactive pages.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    categories: ["JavaScript", "Frontend"],
    challenge: "Making one layout work well on every screen size.",
    solution: "Bootstrap's grid for responsiveness and JavaScript to update page elements on interaction.",
    features: ["Responsive grid layout", "Interactive page elements", "Mobile-friendly design"],
    github: "https://github.com/pcharan0612",
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    university: "NRI Institute of Technology",
    achievements: ["CGPA: 7.4"],
  },
];

export const certifications = [
  { title: "React: The Complete Guide", issuer: "Online course", year: "2024", code: "RX" },
  { title: "JavaScript Algorithms and Data Structures", issuer: "Online course", year: "2023", code: "JS" },
  { title: "Node.js and Express Essentials", issuer: "Online course", year: "2023", code: "ND" },
  { title: "Agile Foundations", issuer: "Online course", year: "2024", code: "AG" },
];

export const articles = [
  {
    title: "Redux or Context API? How I choose state tools in enterprise React apps",
    excerpt:
      "Lessons from shipping a large React codebase: where global stores earn their keep, and where Context is all you need.",
    readTime: "7 min read",
    tags: ["React", "Redux", "Architecture"],
    featured: true,
  },
  {
    title: "Designing reusable React components that teams actually reuse",
    excerpt: "Naming, props and composition habits that keep a component library healthy.",
    readTime: "5 min read",
    tags: ["React", "Design systems"],
    featured: false,
  },
  {
    title: "Practical performance wins for React apps",
    excerpt: "Memoisation, code splitting and measuring before you optimise.",
    readTime: "6 min read",
    tags: ["Performance", "JavaScript"],
    featured: false,
  },
  {
    title: "End-to-end testing with Playwright: a starter guide",
    excerpt: "Reliable locators, fast feedback and tests that survive refactors.",
    readTime: "4 min read",
    tags: ["Testing", "Playwright"],
    featured: false,
  },
];
export const mediumUrl = "https://medium.com/";
