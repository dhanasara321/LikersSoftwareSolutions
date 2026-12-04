/**
 * SAMPLE PROJECTS.
 *
 * The client asked for sample projects until real case studies are ready.
 * Every entry is marked `isSample: true` and the UI shows a small "Sample"
 * badge. Replace the objects below with real projects, set isSample to
 * false, and the badge disappears.
 *
 * No stock imagery is used. Covers are generated from type and layout.
 */

export type ProjectCategory = "Client" | "Company" | "Demo" | "Upcoming";

export type ProjectStatus =
  | "Completed"
  | "In development"
  | "Coming soon";

export type Project = {
  id: string;
  title: string;
  client?: string;
  category: ProjectCategory;
  tags: string[];
  services: string[];
  stack: string[];
  status: ProjectStatus;
  description: string;
  progress?: number;
  isSample: boolean;
  cover: "grid" | "type" | "brace" | "lines";
};

export const PROJECTS: Project[] = [
  {
    id: "corporate-website",
    title: "Corporate Website",
    client: "Acme Inc.",
    category: "Client",
    tags: ["Website", "UI/UX"],
    services: ["Design", "Development", "SEO"],
    stack: ["React", "Tailwind CSS", "Netlify"],
    status: "Completed",
    description:
      "A fast, SEO-friendly corporate site with a headless CMS and marketing landing pages.",
    isSample: true,
    cover: "grid",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    client: "La Table",
    category: "Client",
    tags: ["Website", "Digital Marketing"],
    services: ["Design", "Bookings", "SEO"],
    stack: ["React", "Tailwind CSS", "Cloudinary"],
    status: "Completed",
    description:
      "A booking-ready restaurant site with local SEO and gallery management.",
    isSample: true,
    cover: "type",
  },
  {
    id: "online-examination-lms",
    title: "Online Examination & LMS",
    category: "Company",
    tags: ["Software", "Web Application"],
    services: ["SaaS product"],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    status: "Completed",
    description:
      "A scalable online exam and learning management platform for institutions.",
    isSample: true,
    cover: "lines",
  },
  {
    id: "admin-dashboard",
    title: "Admin Dashboard",
    category: "Demo",
    tags: ["Web Application", "UI/UX"],
    services: ["Interface design", "Front-end build"],
    stack: ["React", "Tailwind CSS"],
    status: "In development",
    description:
      "An admin dashboard with analytics widgets and role management.",
    isSample: true,
    cover: "brace",
  },
  {
    id: "inventory-automation",
    title: "Inventory Automation",
    category: "Upcoming",
    tags: ["Software", "Web Application"],
    services: ["Product design", "Development"],
    stack: ["React", "Spring Boot", "MySQL"],
    status: "Coming soon",
    description: "A smart inventory system with forecasting and reporting.",
    progress: 54,
    isSample: true,
    cover: "grid",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discovery & planning",
    description:
      "We map your goals, users, and scope into a clear project plan.",
  },
  {
    step: "02",
    title: "Design & build",
    description:
      "Wireframes, visual design, and clean, maintainable code on a modern stack.",
  },
  {
    step: "03",
    title: "Test & launch",
    description:
      "Cross-device testing, performance checks, and a low-risk release.",
  },
  {
    step: "04",
    title: "Support & improve",
    description:
      "Updates, security, and improvements based on real usage.",
  },
] as const;

export const TECH_STACK = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "MySQL",
  "REST API",
  "Git",
  "GitHub",
  "SEO",
  "Digital Marketing",
] as const;
