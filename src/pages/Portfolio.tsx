import React, { useCallback, useMemo, useState } from "react";
import Footer from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import portfolioHero from "@/assets/portfolio-hero.png";

/**
 * Portfolio.tsx
 * React + TypeScript + Tailwind CSS single-file portfolio page
 * Liker's Software Solutions — Official Portfolio
 */

const GOOGLE_REVIEWS_URL =
  "https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review";

/* =========================================================
   TYPES
========================================================= */

type Category = "client" | "company" | "demo" | "upcoming";

type Tag =
  | "Website"
  | "Software"
  | "Web Application"
  | "E-Commerce"
  | "Digital Marketing"
  | "UI/UX"
  | "SEO";

type StatusKind = "Completed" | "In Development" | "Coming Soon";

type Project = {
  id: string;
  title: string;
  client?: string;
  category: Category;
  tags: Tag[];
  industry?: string;
  services?: string[];
  stack?: string[];
  status?: StatusKind;
  image?: string;
  liveUrl?: string;
  details?: string;
  comingSoon?: boolean;
  progress?: number;
};

type Testimonial = {
  id: string;
  name: string;
  company: string;
  image?: string;
  review: string;
  rating: number;
  isPlaceholder?: boolean;
};

/* =========================================================
   SAMPLE PROJECT DATA
========================================================= */

const sampleProjects: Project[] = [
  {
    id: "c1",
    title: "Corporate Website - Acme Inc.",
    client: "Acme Inc.",
    category: "client",
    tags: ["Website", "UI/UX"],
    industry: "Corporate",
    services: ["Design", "Development", "SEO"],
    stack: ["React", "Tailwind CSS", "Netlify"],
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=60",
    liveUrl: "https://example.com",
    details:
      "A fast, SEO-friendly corporate site with a headless CMS and marketing landing pages.",
  },
  {
    id: "c2",
    title: "Restaurant Website - La Table",
    client: "La Table",
    category: "client",
    tags: ["Website", "Digital Marketing"],
    industry: "Restaurant",
    services: ["Design", "Bookings", "SEO"],
    stack: ["React", "Tailwind CSS", "Cloudinary"],
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1541542684-3a6a90c5f7d1?w=1200&q=60",
    liveUrl: "https://example.com",
    details:
      "A booking-ready restaurant site with local SEO and gallery management.",
  },
  {
    id: "p1",
    title: "Online Examination & LMS",
    category: "company",
    tags: ["Software", "Web Application"],
    services: ["SaaS Product"],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=1200&q=60",
    details:
      "A scalable online exam and learning management platform for institutions.",
  },
  {
    id: "d1",
    title: "Demo - Admin Dashboard",
    category: "demo",
    tags: ["Web Application", "UI/UX"],
    stack: ["React", "Tailwind CSS"],
    status: "In Development",
    image:
      "https://images.unsplash.com/photo-1553532073-9c7f9b0d20d1?w=1200&q=60",
    details:
      "Admin dashboard with analytics widgets and role management.",
  },
  {
    id: "u1",
    title: "Inventory Automation",
    category: "upcoming",
    tags: ["Software", "Web Application"],
    comingSoon: true,
    status: "Coming Soon",
    progress: 54,
    image:
      "https://images.unsplash.com/photo-1581093588401-9a0f2d9b87d8?w=1200&q=60",
    details:
      "Smart inventory system with forecasting and reporting.",
  },
];

/* =========================================================
   TESTIMONIAL DATA
========================================================= */

const sampleTestimonials: Testimonial[] = [
  {
    id: "t1",
    name: "John Doe",
    company: "Acme Inc.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Liker's Software Solutions delivered a modern site and increased our traffic by 42%. Highly professional team.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "t2",
    name: "Jane Smith",
    company: "La Table",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Great communication and fast delivery. The booking system worked perfectly for our restaurant.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "t3",
    name: "Ravi Kumar",
    company: "Kumar Textiles",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    review:
      "Responsive team, clean code, and they actually explained things in plain language. Would hire again.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "t4",
    name: "Priya Sharma",
    company: "Sharma Clinic",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Our appointment booking software has cut no-shows significantly. Support after launch has been great too.",
    rating: 4,
    isPlaceholder: true,
  },
];

/* =========================================================
   DEVELOPMENT PROCESS
========================================================= */

const developmentProcess = [
  {
    step: "01",
    title: "Discovery & Planning",
    description:
      "We map your goals, users, and scope into a clear project plan.",
    icon: "mdi:compass-outline",
  },
  {
    step: "02",
    title: "UI/UX Design",
    description:
      "Wireframes and visual design tuned to your brand and audience.",
    icon: "mdi:palette-outline",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Clean, maintainable code built on a modern, scalable stack.",
    icon: "mdi:code-tags",
  },
  {
    step: "04",
    title: "Testing & QA",
    description:
      "Cross-device testing to catch issues before they reach users.",
    icon: "mdi:clipboard-check-outline",
  },
  {
    step: "05",
    title: "Deployment",
    description:
      "Smooth, low-risk release to production with monitoring in place.",
    icon: "mdi:rocket-launch-outline",
  },
  {
    step: "06",
    title: "Support & Optimization",
    description:
      "Ongoing improvements based on real usage and performance data.",
    icon: "mdi:chart-line",
  },
];

const mindMapPositions = [
  { x: 50, y: 10 },
  { x: 85, y: 30 },
  { x: 85, y: 70 },
  { x: 50, y: 90 },
  { x: 15, y: 70 },
  { x: 15, y: 30 },
];

/* =========================================================
   TECHNOLOGIES
========================================================= */

const techStack: { name: string; icon: string }[] = [
  {
    name: "HTML5",
    icon: "simple-icons:html5",
  },
  {
    name: "CSS3",
    icon: "simple-icons:css3",
  },
  {
    name: "JavaScript",
    icon: "simple-icons:javascript",
  },
  {
    name: "TypeScript",
    icon: "simple-icons:typescript",
  },
  {
    name: "React",
    icon: "simple-icons:react",
  },
  {
    name: "Tailwind CSS",
    icon: "simple-icons:tailwindcss",
  },
  {
    name: "Java",
    icon: "mdi:language-java",
  },
  {
    name: "Spring Boot",
    icon: "simple-icons:springboot",
  },
  {
    name: "MySQL",
    icon: "simple-icons:mysql",
  },
  {
    name: "REST API",
    icon: "mdi:api",
  },
  {
    name: "Git",
    icon: "simple-icons:git",
  },
  {
    name: "GitHub",
    icon: "simple-icons:github",
  },
  {
    name: "SEO",
    icon: "mdi:magnify-scan",
  },
  {
    name: "Digital Marketing",
    icon: "mdi:bullhorn-outline",
  },
];

const iconUrl = (icon: string) =>
  `https://api.iconify.design/${icon}.svg?color=%231546B0`;

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const statusStyles: Record<StatusKind, string> = {
  Completed:
    "bg-emerald-50 text-emerald-700 border border-emerald-200",

  "In Development":
    "bg-blue-50 text-[#1546B0] border border-blue-200",

  "Coming Soon":
    "bg-amber-50 text-amber-700 border border-amber-200",
};

const StatusBadge: React.FC<{ status: StatusKind }> = ({
  status,
}) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
  >
    {status}
  </span>
);

const TechBadge: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <span
    className="
      rounded-md
      bg-[#EAF2FF]
      px-2.5 py-1
      text-xs
      font-medium
      text-[#1546B0]
    "
  >
    {children}
  </span>
);

const categoryLabel: Record<Category, string> = {
  client: "Client Project",
  company: "Company Product",
  demo: "Demo Project",
  upcoming: "Upcoming",
};

/* =========================================================
   GOOGLE ICON
========================================================= */

const GoogleGIcon: React.FC<{
  className?: string;
}> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    aria-hidden="true"
  >
    <path
      fill="#FFC107"
      d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
    />
    <path
      fill="#FF3D00"
      d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.5 0 10.4-1.9 14.3-5.1l-6.6-5.6c-2 1.5-4.6 2.7-7.7 2.7-5.2 0-9.6-3.3-11.3-7.9l-6.6 5.1C9.6 39.6 16.3 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4 5.6l6.6 5.6C41.5 36 44 30.5 44 24c0-1.3-.1-2.7-.4-3.5z"
    />
  </svg>
);

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Portfolio(): JSX.Element {
  const [filter, setFilter] =
    useState<string>("All Projects");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const categories = [
    "All Projects",
    "Client Projects",
    "Company Projects",
    "Demo Projects",
    "Upcoming Projects",
  ];

  /* =========================================================
     FILTER PROJECTS
  ========================================================= */

  const filteredProjects = useMemo(() => {
    if (filter === "Client Projects") {
      return sampleProjects.filter(
        (p) => p.category === "client"
      );
    }

    if (filter === "Company Projects") {
      return sampleProjects.filter(
        (p) => p.category === "company"
      );
    }

    if (filter === "Demo Projects") {
      return sampleProjects.filter(
        (p) => p.category === "demo"
      );
    }

    if (filter === "Upcoming Projects") {
      return sampleProjects.filter(
        (p) => p.category === "upcoming"
      );
    }

    return sampleProjects;
  }, [filter]);

  /* =========================================================
     SCROLL
  ========================================================= */

  const scrollToId = useCallback((id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, []);

  /* =========================================================
     PROJECT DETAILS
  ========================================================= */

  const handleViewDetails = useCallback(
    (project: Project) => {
      setSelectedProject(project);

      setTimeout(() => {
        document
          .getElementById("project-details")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    },
    []
  );

  /* =========================================================
     TESTIMONIAL MARQUEE
  ========================================================= */

  const marqueeTestimonials = useMemo(
    () => [
      ...sampleTestimonials,
      ...sampleTestimonials,
    ],
    []
  );

  return (
    <main className="min-h-screen bg-white text-[#0F172A]">
      <Navbar />

      {/* =====================================================
          PORTFOLIO HERO
      ===================================================== */}

      <section
        className="
          relative isolate
          flex items-center
          min-h-[380px]
          sm:min-h-[410px]
          lg:min-h-[430px]
          overflow-hidden
          bg-[#050F2E]
          px-4
          sm:px-6
          py-16
          sm:py-20
        "
      >
        {/* Background Image */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-30
            bg-cover
            bg-center
          "
          style={{
            backgroundImage: `url(${portfolioHero})`,
          }}
        />

        {/* Dark Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-20
            bg-[#050F2E]/65
          "
        />

        {/* Gradient Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-10
            bg-gradient-to-r
            from-[#050F2E]/95
            via-[#081F5C]/80
            to-[#0B2E7A]/55
          "
        />

        {/* Subtle Grid */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-10
            opacity-[0.035]
          "
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(255,255,255,0.5) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(255,255,255,0.5) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* Top Right Glow */}
        <div
          aria-hidden="true"
          className="
            absolute
            -z-10
            -right-40
            -top-40
            h-80
            w-80
            rounded-full
            bg-blue-500/15
            blur-[100px]
          "
        />

        {/* Bottom Left Glow */}
        <div
          aria-hidden="true"
          className="
            absolute
            -z-10
            -bottom-40
            -left-40
            h-80
            w-80
            rounded-full
            bg-cyan-400/10
            blur-[100px]
          "
        />

        {/* Hero Content */}
        <div
          className="
            relative
            z-10
            mx-auto
            w-full
            max-w-5xl
          "
        >
          <div
            className="
              mx-auto
              max-w-2xl
              text-center
              animate-[fadeInUp_0.7s_ease-out]
            "
          >
            {/* Badge */}
            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-white/15
                bg-white/10
                px-3
                py-1.5
                text-[10px]
                sm:text-[11px]
                font-semibold
                uppercase
                tracking-[0.15em]
                text-blue-200
                backdrop-blur-md
              "
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="
                    absolute
                    inset-0
                    animate-ping
                    rounded-full
                    bg-blue-400
                    opacity-70
                  "
                />

                <span
                  className="
                    relative
                    h-2
                    w-2
                    rounded-full
                    bg-blue-400
                  "
                />
              </span>

              Our Work
            </div>

            {/* Main Title */}
            <h1
              className="
                mt-4
                text-4xl
                sm:text-5xl
                lg:text-[56px]
                font-bold
                leading-[1.05]
                tracking-tight
                text-white
              "
            >
              Our{" "}
              <span
                className="
                  bg-gradient-to-r
                  from-blue-200
                  via-blue-400
                  to-cyan-300
                  bg-clip-text
                  text-transparent
                "
              >
                Works
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="
                mt-3
                text-sm
                sm:text-base
                lg:text-lg
                font-medium
                text-white/90
              "
            >
              Digital solutions designed to create real
              business impact.
            </p>

            {/* Description */}
            <p
              className="
                mx-auto
                mt-2
                max-w-xl
                text-xs
                sm:text-sm
                leading-5
                sm:leading-6
                text-blue-100/75
              "
            >
              Explore websites, web applications, software
              products, and digital solutions created by
              Liker&apos;s Software Solutions.
            </p>

            {/* CTA Buttons */}
            <div
              className="
                mt-5
                flex
                flex-col
                items-center
                justify-center
                gap-2.5
                sm:flex-row
              "
            >
              <button
                onClick={() =>
                  scrollToId("projects")
                }
                className="
                  w-full
                  sm:w-auto
                  rounded-lg
                  bg-white
                  px-5
                  py-2.5
                  text-xs
                  sm:text-sm
                  font-semibold
                  text-[#081F5C]
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-blue-50
                  hover:shadow-xl
                  active:scale-[0.98]
                "
              >
                Explore Projects
              </button>

              <button
                onClick={() =>
                  scrollToId("contact")
                }
                className="
                  w-full
                  sm:w-auto
                  rounded-lg
                  border
                  border-white/25
                  bg-white/5
                  px-5
                  py-2.5
                  text-xs
                  sm:text-sm
                  font-semibold
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-white/50
                  hover:bg-white/10
                  active:scale-[0.98]
                "
              >
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PORTFOLIO PROJECTS
      ===================================================== */}

      <section
        id="projects"
        className="
          bg-white
          px-4
          py-14
          sm:px-6
          lg:px-8
        "
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span
              className="
                inline-flex
                rounded-full
                bg-[#EAF2FF]
                px-3
                py-1
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.14em]
                text-[#1546B0]
              "
            >
              Our Portfolio
            </span>

            <h2
              className="
                mt-3
                text-2xl
                font-bold
                tracking-tight
                text-[#081F5C]
                sm:text-3xl
              "
            >
              Explore Our Latest Projects
            </h2>

            <p
              className="
                mt-2
                max-w-xl
                text-sm
                leading-6
                text-slate-500
              "
            >
              Discover websites, web applications,
              software solutions and digital projects
              developed to solve real business challenges.
            </p>
          </div>

          {/* Category Filters */}
          <div
            className="
              mt-6
              flex
              flex-wrap
              gap-2
            "
          >
            {categories.map((category) => {
              const active = filter === category;

              return (
                <button
                  key={category}
                  onClick={() =>
                    setFilter(category)
                  }
                  aria-pressed={active}
                  className={`
                    rounded-lg
                    border
                    px-4
                    py-2
                    text-xs
                    sm:text-sm
                    font-semibold
                    transition-all
                    ${
                      active
                        ? "border-[#081F5C] bg-[#081F5C] text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-600 hover:border-[#1546B0] hover:bg-blue-50/50 hover:text-[#1546B0]"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}

            <span
              className="
                ml-auto
                self-center
                text-xs
                text-slate-400
              "
            >
              {filteredProjects.length} projects
            </span>
          </div>

          {/* Project Cards */}
          <div
            className="
              mt-8
              grid
              grid-cols-1
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="
                  group
                  flex
                  flex-col
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-200
                  hover:shadow-xl
                "
              >
                {/* Image */}
                <div
                  className="
                    relative
                    h-48
                    overflow-hidden
                    bg-slate-100
                  "
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-[1.04]
                    "
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-[#081F5C]/20
                      via-transparent
                      to-transparent
                      opacity-0
                      transition-opacity
                      group-hover:opacity-100
                    "
                  />

                  {project.status && (
                    <div className="absolute left-3 top-3">
                      <StatusBadge
                        status={project.status}
                      />
                    </div>
                  )}

                  <span
                    className="
                      absolute
                      right-3
                      top-3
                      rounded-md
                      bg-[#081F5C]/90
                      px-2.5
                      py-1
                      text-[10px]
                      font-semibold
                      text-white
                      backdrop-blur-md
                    "
                  >
                    {categoryLabel[
                      project.category
                    ]}
                  </span>
                </div>

                {/* Content */}
                <div
                  className="
                    flex
                    flex-1
                    flex-col
                    p-5
                  "
                >
                  <h3
                    className="
                      text-base
                      font-bold
                      leading-snug
                      text-[#081F5C]
                      transition-colors
                      group-hover:text-[#1546B0]
                    "
                  >
                    {project.title}
                  </h3>

                  {project.client && (
                    <p
                      className="
                        mt-1
                        text-xs
                        font-medium
                        text-[#1546B0]
                      "
                    >
                      {project.client}
                    </p>
                  )}

                  <p
                    className="
                      mt-3
                      line-clamp-2
                      text-sm
                      leading-6
                      text-slate-500
                    "
                  >
                    {project.details ||
                      "Professional digital solution developed to improve business performance and online presence."}
                  </p>

                  {project.stack && (
                    <div
                      className="
                        mt-4
                        flex
                        flex-wrap
                        gap-1.5
                      "
                    >
                      {project.stack
                        .slice(0, 3)
                        .map((technology) => (
                          <TechBadge
                            key={technology}
                          >
                            {technology}
                          </TechBadge>
                        ))}

                      {project.stack.length > 3 && (
                        <span
                          className="
                            rounded-md
                            bg-slate-100
                            px-2
                            py-1
                            text-[10px]
                            font-medium
                            text-slate-500
                          "
                        >
                          +
                          {project.stack.length -
                            3}
                        </span>
                      )}
                    </div>
                  )}

                  {project.progress !== undefined && (
                    <div className="mt-4">
                      <div
                        className="
                          mb-1.5
                          flex
                          items-center
                          justify-between
                        "
                      >
                        <span
                          className="
                            text-[10px]
                            font-medium
                            text-slate-400
                          "
                        >
                          Development Progress
                        </span>

                        <span
                          className="
                            text-[10px]
                            font-semibold
                            text-[#1546B0]
                          "
                        >
                          {project.progress}%
                        </span>
                      </div>

                      <div
                        className="
                          h-1.5
                          overflow-hidden
                          rounded-full
                          bg-slate-100
                        "
                      >
                        <div
                          className="
                            h-full
                            rounded-full
                            bg-[#1546B0]
                          "
                          style={{
                            width: `${project.progress}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Buttons */}
                  <div
                    className="
                      mt-auto
                      flex
                      gap-2
                      pt-5
                    "
                  >
                    <button
                      onClick={() =>
                        handleViewDetails(
                          project
                        )
                      }
                      className="
                        flex-1
                        rounded-lg
                        border
                        border-slate-200
                        bg-white
                        px-3
                        py-2.5
                        text-xs
                        font-semibold
                        text-[#081F5C]
                        transition-all
                        hover:border-[#081F5C]
                        hover:bg-[#081F5C]
                        hover:text-white
                      "
                    >
                      View Details
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex-1
                          rounded-lg
                          bg-[#1546B0]
                          px-3
                          py-2.5
                          text-center
                          text-xs
                          font-semibold
                          text-white
                          transition-all
                          hover:bg-[#0B2E7A]
                        "
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div
              className="
                mt-10
                rounded-2xl
                border
                border-dashed
                border-slate-300
                bg-slate-50
                px-6
                py-14
                text-center
              "
            >
              <h3
                className="
                  text-sm
                  font-semibold
                  text-[#081F5C]
                "
              >
                No Projects Found
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  text-slate-500
                "
              >
                Try another category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          SELECTED PROJECT DETAILS
      ===================================================== */}

      {selectedProject && (
        <section
          id="project-details"
          className="
            scroll-mt-20
            bg-[#F8FAFC]
            px-4
            py-14
            sm:px-6
            lg:px-8
          "
        >
          <div className="mx-auto max-w-6xl">
            <div
              className="
                mb-6
                flex
                items-start
                justify-between
                gap-5
              "
            >
              <div>
                <span
                  className="
                    inline-flex
                    rounded-full
                    bg-[#EAF2FF]
                    px-3
                    py-1
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.15em]
                    text-[#1546B0]
                  "
                >
                  Project Details
                </span>

                <h2
                  className="
                    mt-3
                    text-2xl
                    font-bold
                    text-[#081F5C]
                    md:text-3xl
                  "
                >
                  {selectedProject.title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {
                    categoryLabel[
                      selectedProject.category
                    ]
                  }
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedProject(null)
                }
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-200
                  bg-white
                  text-lg
                  text-slate-400
                  transition-all
                  hover:border-[#081F5C]
                  hover:text-[#081F5C]
                "
                aria-label="Close project details"
              >
                ×
              </button>
            </div>

            <div
              className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-lg
              "
            >
              <div className="grid lg:grid-cols-2">
                {/* Project Image */}
                <div
                  className="
                    relative
                    min-h-[280px]
                    overflow-hidden
                    bg-slate-100
                    sm:min-h-[350px]
                    lg:min-h-[500px]
                  "
                >
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                    "
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-[#081F5C]/30
                      via-transparent
                      to-transparent
                    "
                  />

                  {selectedProject.status && (
                    <div className="absolute left-4 top-4">
                      <StatusBadge
                        status={
                          selectedProject.status
                        }
                      />
                    </div>
                  )}

                  <span
                    className="
                      absolute
                      right-4
                      top-4
                      rounded-lg
                      bg-[#081F5C]/90
                      px-3
                      py-1.5
                      text-xs
                      font-semibold
                      text-white
                      backdrop-blur-md
                    "
                  >
                    {
                      categoryLabel[
                        selectedProject.category
                      ]
                    }
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 lg:p-10">
                  {selectedProject.client && (
                    <div className="mb-6">
                      <p
                        className="
                          text-[10px]
                          font-semibold
                          uppercase
                          tracking-[0.14em]
                          text-slate-400
                        "
                      >
                        Client
                      </p>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-semibold
                          text-[#1546B0]
                        "
                      >
                        {selectedProject.client}
                      </p>
                    </div>
                  )}

                  {/* About */}
                  <div>
                    <h3
                      className="
                        text-sm
                        font-bold
                        text-[#081F5C]
                      "
                    >
                      About The Project
                    </h3>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-slate-600
                      "
                    >
                      {selectedProject.details ||
                        "A professional digital solution designed to improve user experience, online visibility and overall business performance."}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div className="mt-6">
                    <h3
                      className="
                        text-sm
                        font-bold
                        text-[#081F5C]
                      "
                    >
                      Business Challenge
                    </h3>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-slate-600
                      "
                    >
                      The project required a modern,
                      responsive and business-focused
                      digital experience that provides
                      excellent usability across desktop,
                      tablet and mobile devices.
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="mt-6">
                    <h3
                      className="
                        text-sm
                        font-bold
                        text-[#081F5C]
                      "
                    >
                      Solution Delivered
                    </h3>

                    <div
                      className="
                        mt-3
                        grid
                        grid-cols-1
                        gap-2
                        sm:grid-cols-2
                      "
                    >
                      {[
                        "Responsive UI/UX",
                        "Mobile Friendly",
                        "Performance Optimized",
                        "SEO Ready",
                      ].map((item) => (
                        <div
                          key={item}
                          className="
                            flex
                            items-center
                            gap-2
                            rounded-lg
                            border
                            border-slate-100
                            bg-slate-50
                            px-3
                            py-2.5
                            text-xs
                            font-medium
                            text-slate-600
                          "
                        >
                          <span
                            className="
                              h-1.5
                              w-1.5
                              shrink-0
                              rounded-full
                              bg-[#1546B0]
                            "
                          />

                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  {selectedProject.stack && (
                    <div className="mt-6">
                      <h3
                        className="
                          text-sm
                          font-bold
                          text-[#081F5C]
                        "
                      >
                        Technologies Used
                      </h3>

                      <div
                        className="
                          mt-3
                          flex
                          flex-wrap
                          gap-2
                        "
                      >
                        {selectedProject.stack.map(
                          (technology) => (
                            <span
                              key={technology}
                              className="
                                rounded-md
                                bg-[#EAF2FF]
                                px-3
                                py-1.5
                                text-xs
                                font-medium
                                text-[#1546B0]
                              "
                            >
                              {technology}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* Progress */}
                  {selectedProject.progress !==
                    undefined && (
                    <div className="mt-6">
                      <div
                        className="
                          mb-2
                          flex
                          items-center
                          justify-between
                        "
                      >
                        <h3
                          className="
                            text-sm
                            font-bold
                            text-[#081F5C]
                          "
                        >
                          Project Progress
                        </h3>

                        <span
                          className="
                            text-xs
                            font-semibold
                            text-[#1546B0]
                          "
                        >
                          {selectedProject.progress}%
                        </span>
                      </div>

                      <div
                        className="
                          h-2
                          overflow-hidden
                          rounded-full
                          bg-slate-100
                        "
                      >
                        <div
                          className="
                            h-full
                            rounded-full
                            bg-gradient-to-r
                            from-[#0B2E7A]
                            to-[#1546B0]
                            transition-all
                            duration-700
                          "
                          style={{
                            width: `${selectedProject.progress}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Details CTA */}
                  <div
                    className="
                      mt-8
                      flex
                      flex-col
                      gap-3
                      border-t
                      border-slate-100
                      pt-6
                      sm:flex-row
                    "
                  >
                    {selectedProject.liveUrl && (
                      <a
                        href={
                          selectedProject.liveUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          rounded-lg
                          bg-[#081F5C]
                          px-5
                          py-2.5
                          text-center
                          text-sm
                          font-semibold
                          text-white
                          transition-all
                          hover:-translate-y-0.5
                          hover:bg-[#0B2E7A]
                        "
                      >
                        View Live Project
                      </a>
                    )}

                    <button
                      onClick={() =>
                        scrollToId("contact")
                      }
                      className="
                        rounded-lg
                        border
                        border-[#081F5C]
                        bg-white
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-[#081F5C]
                        transition-all
                        hover:bg-[#EAF2FF]
                      "
                    >
                      Start Similar Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          TECHNOLOGY STACK
      ===================================================== */}

      <section
        className="
          px-4
          py-14
          sm:px-6
          lg:px-8
        "
      >
        <div className="mx-auto max-w-6xl">
          <h3
            className="
              text-2xl
              font-bold
              text-[#081F5C]
            "
          >
            Technologies We Use
          </h3>

          <p
            className="
              mt-1
              text-sm
              text-[#64748B]
            "
          >
            Modern, production-ready technologies
            behind our projects.
          </p>

          <div
            className="
              mt-6
              grid
              grid-cols-3
              gap-3
              sm:grid-cols-4
              lg:grid-cols-7
            "
          >
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="
                  flex
                  flex-col
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[#E2E8F0]
                  bg-white
                  p-4
                  shadow-sm
                  transition-all
                  hover:-translate-y-0.5
                  hover:border-[#1546B0]
                "
              >
                <img
                  src={iconUrl(tech.icon)}
                  alt={tech.name}
                  loading="lazy"
                  className="h-8 w-8"
                />

                <div
                  className="
                    text-center
                    text-[11px]
                    font-medium
                    text-[#0F172A]
                    sm:text-xs
                  "
                >
                  {tech.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          DEVELOPMENT PROCESS
      ===================================================== */}

      <section
        className="
          overflow-hidden
          bg-[#F8FAFC]
          px-4
          py-14
          sm:px-6
          lg:px-8
        "
      >
        <div className="mx-auto max-w-4xl">
          <h3
            className="
              text-center
              text-2xl
              font-bold
              text-[#081F5C]
            "
          >
            How We Build Successful Digital Solutions
          </h3>

          <p
            className="
              mt-1
              text-center
              text-sm
              text-[#64748B]
            "
          >
            Six connected steps, one process.
          </p>

          {/* Mind Map */}
          <div
            className="
              relative
              mx-auto
              mt-10
              aspect-square
              w-full
              max-w-md
              sm:max-w-lg
            "
          >
            <svg
              viewBox="0 0 100 100"
              className="
                absolute
                inset-0
                h-full
                w-full
              "
              preserveAspectRatio="none"
            >
              {mindMapPositions.map(
                (pos, i) => (
                  <line
                    key={i}
                    x1={50}
                    y1={50}
                    x2={pos.x}
                    y2={pos.y}
                    stroke="#93C5FD"
                    strokeWidth={0.6}
                    strokeLinecap="round"
                    className="mindmap-line"
                    style={{
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                )
              )}
            </svg>

            {/* Center */}
            <div
              className="
                mindmap-center
                absolute
                left-1/2
                top-1/2
                flex
                h-20
                w-20
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                bg-[#081F5C]
                px-2
                text-center
                text-[11px]
                font-bold
                leading-tight
                text-white
                shadow-lg
                sm:h-24
                sm:w-24
                sm:text-xs
              "
            >
              Our
              <br />
              Process
            </div>

            {/* Process Nodes */}
            {developmentProcess.map(
              (s, i) => {
                const pos =
                  mindMapPositions[i];

                return (
                  <div
                    key={s.step}
                    title={s.description}
                    className="
                      mindmap-node
                      absolute
                      flex
                      -translate-x-1/2
                      -translate-y-1/2
                      flex-col
                      items-center
                      gap-1.5
                    "
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      animationDelay: `${
                        0.3 + i * 0.15
                      }s`,
                    }}
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-full
                        border-2
                        border-[#1546B0]
                        bg-white
                        shadow-md
                        sm:h-14
                        sm:w-14
                      "
                    >
                      <img
                        src={iconUrl(s.icon)}
                        alt=""
                        className="
                          h-5
                          w-5
                          sm:h-6
                          sm:w-6
                        "
                      />
                    </div>

                    <span
                      className="
                        w-20
                        text-center
                        text-[10px]
                        font-semibold
                        leading-tight
                        text-[#081F5C]
                        sm:w-24
                        sm:text-[11px]
                      "
                    >
                      {s.step}. {s.title}
                    </span>
                  </div>
                );
              }
            )}
          </div>

          {/* Process Descriptions */}
          <div
            className="
              mt-10
              grid
              grid-cols-1
              gap-3
              sm:grid-cols-2
            "
          >
            {developmentProcess.map((s) => (
              <div
                key={s.step}
                className="
                  flex
                  items-start
                  gap-3
                  rounded-lg
                  border
                  border-slate-200
                  bg-white
                  p-3
                "
              >
                <span
                  className="
                    flex
                    h-6
                    w-6
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-[#EAF2FF]
                    text-[11px]
                    font-bold
                    text-[#1546B0]
                  "
                >
                  {s.step}
                </span>

                <div>
                  <div
                    className="
                      text-sm
                      font-semibold
                      text-[#081F5C]
                    "
                  >
                    {s.title}
                  </div>

                  <div
                    className="
                      mt-0.5
                      text-xs
                      text-slate-500
                    "
                  >
                    {s.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .mindmap-line {
            stroke-dasharray: 60;
            stroke-dashoffset: 60;
            animation: drawLine 0.8s ease forwards;
          }

          @keyframes drawLine {
            to {
              stroke-dashoffset: 0;
            }
          }

          .mindmap-node {
            opacity: 0;
            transform-origin: center;
            animation: popIn 0.5s ease forwards;
          }

          @keyframes popIn {
            0% {
              opacity: 0;
              transform:
                translate(-50%, -50%)
                scale(0.4);
            }

            100% {
              opacity: 1;
              transform:
                translate(-50%, -50%)
                scale(1);
            }
          }

          .mindmap-center {
            animation:
              pulseGlow
              2.4s
              ease-in-out
              infinite;
          }

          @keyframes pulseGlow {
            0%,
            100% {
              box-shadow:
                0 0 0 0
                rgba(21, 70, 176, 0.35);
            }

            50% {
              box-shadow:
                0 0 0 10px
                rgba(21, 70, 176, 0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .mindmap-line,
            .mindmap-node,
            .mindmap-center {
              animation: none !important;
              opacity: 1 !important;
              stroke-dashoffset: 0 !important;
            }
          }
        `}</style>
      </section>

      {/* =====================================================
          TESTIMONIALS
      ===================================================== */}

      <section
        className="
          overflow-hidden
          px-4
          py-14
          sm:px-6
          lg:px-8
        "
      >
        <div className="mx-auto max-w-6xl">
          <div
            className="
              flex
              flex-col
              gap-3
              sm:flex-row
              sm:items-end
              sm:justify-between
            "
          >
            <div>
              <h3
                className="
                  text-2xl
                  font-bold
                  text-[#081F5C]
                "
              >
                Client Testimonials
              </h3>

              <p
                className="
                  mt-1
                  text-sm
                  text-[#64748B]
                "
              >
                What clients say — verified on
                Google.
              </p>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-[#1546B0]
                hover:underline
              "
            >
              <GoogleGIcon className="h-4 w-4" />
              See all reviews on Google
            </a>
          </div>

          {/* Marquee */}
          <div
            className="
              group
              mt-8
              [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]
            "
          >
            <div
              className="
                marquee-track
                flex
                w-max
                gap-6
                group-hover:[animation-play-state:paused]
              "
            >
              {marqueeTestimonials.map(
                (t, i) => (
                  <blockquote
                    key={`${t.id}-${i}`}
                    className="
                      relative
                      w-72
                      shrink-0
                      rounded-2xl
                      border
                      border-[#E2E8F0]
                      bg-white
                      p-5
                      shadow-sm
                      sm:w-80
                    "
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="
                          h-11
                          w-11
                          rounded-full
                          object-cover
                        "
                        loading="lazy"
                      />

                      <div>
                        <div
                          className="
                            text-sm
                            font-semibold
                            text-[#081F5C]
                          "
                        >
                          {t.name}
                        </div>

                        <div
                          className="
                            text-xs
                            text-[#64748B]
                          "
                        >
                          {t.company}
                        </div>
                      </div>

                      <span
                        className="
                          ml-auto
                          inline-flex
                          items-center
                          gap-1
                          rounded-full
                          border
                          border-slate-200
                          bg-slate-50
                          px-2
                          py-0.5
                          text-[10px]
                          font-medium
                          text-slate-500
                        "
                      >
                        <GoogleGIcon className="h-3 w-3" />
                        Google
                      </span>
                    </div>

                    <p
                      className="
                        mt-3
                        line-clamp-3
                        text-sm
                        text-slate-600
                      "
                    >
                      {t.review}
                    </p>

                    <div
                      className="
                        mt-3
                        text-sm
                        text-amber-500
                      "
                    >
                      {"★".repeat(t.rating)}
                      {"☆".repeat(5 - t.rating)}
                    </div>
                  </blockquote>
                )
              )}
            </div>
          </div>
        </div>

        <style>{`
          .marquee-track {
            animation:
              marqueeScroll
              32s
              linear
              infinite;
          }

          @keyframes marqueeScroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-50%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
            }
          }
        `}</style>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section
        id="contact"
        className="
          px-4
          py-14
          sm:px-6
          lg:px-8
        "
        style={{
          background:
            "linear-gradient(135deg, #081F5C, #0B2E7A, #1546B0)",
        }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <h3
            className="
              text-2xl
              font-bold
              text-white
              md:text-3xl
            "
          >
            Have a Project in Mind?
          </h3>

          <p
            className="
              mt-3
              text-blue-100
            "
          >
            Let&apos;s transform your idea into a
            professional digital solution designed
            to support your business growth.
          </p>

          <div
            className="
              mt-7
              flex
              flex-wrap
              items-center
              justify-center
              gap-3
            "
          >
            <a
              href="#contact"
              className="
                rounded-lg
                bg-white
                px-6
                py-3
                font-semibold
                text-[#081F5C]
                transition-colors
                hover:bg-blue-50
              "
            >
              Start Your Project
            </a>

            <a
              href="#contact"
              className="
                rounded-lg
                border
                border-white
                px-6
                py-3
                font-semibold
                text-white
                transition-colors
                hover:bg-white/10
              "
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />
    </main>
  );
}