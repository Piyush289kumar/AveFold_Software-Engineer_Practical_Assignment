export type Link = { label: string; href: string };
export type Experience = {
  kind: string;
  dates: string;
  title: string;
  company: string;
  location: string;
  detail: string;
};
export const profile = {
  name: "Piyush Shailendra Kumar Raikwar",
  role: "Software Engineer | Banking Domain & Full-Stack",
  location: "Indore, India",
  email: "piyushraikwar289@gmail.com",
  phone: "+91 88177-62774",
  linkedin: "https://linkedin.com/in/piyushkumar289",
  github: "https://github.com/Piyush289kumar",
  website: "https://piyushraikwar.dev",
  bio: "Building scalable enterprise backend systems, microservices, and REST APIs in the Banking Domain (TCS BaNCS GSP 2.0 for CTBC Bank Taiwan).",
  skills: ["Spring Boot", "Node.js", "Next.js", "C++"],
  badges: [
    { title: "LeetCode Knight", detail: "2018 · Top 2.35%", gold: true },
    { title: "AWS Certified", detail: "GEN-AI Dev & SA", gold: true },
    { title: "Claude Certified", detail: "Architect & Developer", gold: false },
  ],
  stats: [
    { value: 350, label: "DSA Solved", suffix: "+" },
    { value: 25, label: "CRM Modules", suffix: "+" },
    { value: 2018, label: "LC Peak", suffix: "" },
  ],
  experience: [
    {
      kind: "MNC",
      dates: "Mar 2026 – Present",
      title: "Product Engineer",
      company: "TCSL",
      location: "Indore",
      detail:
        "Banking Domain (TCS BaNCS GSP 2.0, CTBC Bank Taiwan). Java Spring Boot microservices.",
    },
    {
      kind: "Startup",
      dates: "Feb 2025 – Mar 2026 (1 Year)",
      title: "Software Engineer",
      company: "Vipprow Digital",
      location: "Jabalpur",
      detail: "Next.js, Node.js, Laravel, AWS, Docker, Redis, CI/CD.",
    },
  ],
  projects: [
    {
      title: "Beauty & Salon Management",
      tags: ["Next.js", "Node.js", "Razorpay", "PWA"],
    },
    {
      title: "CRM Business Management Platform",
      tags: ["Laravel", "MySQL", "25+ modules"],
    },
  ],
  links: [
    { label: "LinkedIn", href: "https://linkedin.com/in/piyushkumar289" },
    { label: "GitHub", href: "https://github.com/Piyush289kumar" },
  ] satisfies Link[],
};
