import {
  Layout,
  Code2,
  AppWindow,
  ShoppingCart,
  Search,
  Megaphone,
  GraduationCap,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

// ============================================================
// SERVICE IMAGES
// ============================================================

import staticWebsite from "@/assets/services/static-website-development.webp";
import dynamicWebsite from "@/assets/services/dynamic-website-development.webp";
import webApplication from "@/assets/services/web-application-development.webp";
import ecommerceWebsite from "@/assets/services/ecommerce-website-development.webp";
import seoServices from "@/assets/services/seo-services.webp";
import digitalMarketing from "@/assets/services/digital-marketing-services.webp";
import softwareTraining from "@/assets/services/software-training.webp";
import websiteMaintenance from "@/assets/services/website-maintenance.webp";

// ============================================================
// SERVICES DATA
// ============================================================

const services = [
  {
    icon: Layout,
    title: "Static Website Development",
    desc: "Fast, responsive websites for businesses, portfolios and landing pages.",
    image: staticWebsite,
    alt: "Professional static website development and responsive business website design",
  },
  {
    icon: Code2,
    title: "Dynamic Website Development",
    desc: "Scalable websites with databases, dashboards and powerful business features.",
    image: dynamicWebsite,
    alt: "Dynamic website development with database and business dashboard",
  },
  {
    icon: AppWindow,
    title: "Web Application Development",
    desc: "Custom web applications designed around your business requirements.",
    image: webApplication,
    alt: "Custom web application development and modern business software interface",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Website",
    desc: "Modern online stores with products, payments, orders and management.",
    image: ecommerceWebsite,
    alt: "E-commerce website development with online shopping and payment features",
  },
  {
    icon: Search,
    title: "SEO Services",
    desc: "Improve your Google visibility, rankings and organic traffic.",
    image: seoServices,
    alt: "SEO services with search engine optimization and website analytics",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Social media and digital campaigns focused on reach and conversions.",
    image: digitalMarketing,
    alt: "Digital marketing services with social media and online advertising strategy",
  },
  {
    icon: GraduationCap,
    title: "Software Training",
    desc: "Practical technology training to improve digital skills and productivity.",
    image: softwareTraining,
    alt: "Software training and IT training with computer programming education",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    desc: "Updates, security, improvements and reliable technical support.",
    image: websiteMaintenance,
    alt: "Website maintenance and technical support for business websites",
  },
];

// ============================================================
// SERVICES COMPONENT
// ============================================================

export const Services = () => {
  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        bg-white
        py-10
        sm:py-12
        md:py-14
        lg:py-16
      "
    >
      {/* ======================================================
          BACKGROUND DECORATION
      ======================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            -right-32
            top-0
            h-72
            w-72
            rounded-full
            bg-blue-100/40
            blur-3xl
          "
        />

        <div
          className="
            absolute
            -left-32
            bottom-0
            h-72
            w-72
            rounded-full
            bg-blue-50/60
            blur-3xl
          "
        />

        {/* Subtle center glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-96
            w-96
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-blue-50/30
            blur-3xl
          "
        />
      </div>

      {/* ======================================================
          MAIN CONTAINER
      ======================================================= */}

      <div className="container relative z-10">
        {/* ====================================================
            SECTION HEADER
        ===================================================== */}

        <div
          className="
            mx-auto
            mb-8
            max-w-2xl
            text-center
            animate-services-header
            sm:mb-10
            md:mb-12
          "
        >
          {/* Badge */}

          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-blue-100
              bg-blue-50
              px-3
              py-1
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#1546B0]
              sm:text-[11px]
            "
          >
            What We Do
          </span>

          {/* Heading */}

          <h2
            className="
              mt-3
              font-display
              text-2xl
              font-extrabold
              leading-[1.12]
              tracking-tight
              text-[#081F5C]
              sm:text-3xl
              md:text-4xl
              lg:text-[42px]
            "
          >
            Digital solutions built
            <span className="block text-[#1546B0]">
              for your business
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-3
              max-w-xl
              text-xs
              leading-5
              text-slate-500
              sm:text-sm
              sm:leading-6
            "
          >
            From websites and web applications to SEO and digital marketing,
            we build practical digital solutions designed for growth.
          </p>
        </div>

        {/* ====================================================
            SERVICES GRID
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
            lg:gap-5
          "
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="
                  service-card
                  group
                  relative
                  flex
                  min-h-0
                  flex-col
                  overflow-hidden
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  shadow-[0_4px_18px_rgba(8,31,92,0.06)]
                  transition-all
                  duration-500
                  ease-out
                  hover:-translate-y-1.5
                  hover:border-blue-200
                  hover:shadow-[0_16px_38px_rgba(8,31,92,0.13)]
                "
                style={{
                  animationDelay: `${index * 90}ms`,
                }}
              >
                {/* =================================================
                    IMAGE AREA
                ================================================== */}

                <div
                  className="
                    relative
                    flex
                    h-40
                    w-full
                    items-center
                    justify-center
                    overflow-hidden
                    bg-[#F8FAFC]
                    sm:h-44
                    md:h-40
                    lg:h-36
                  "
                >
                  {/* Soft background glow */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      -right-12
                      -top-12
                      z-0
                      h-32
                      w-32
                      rounded-full
                      bg-blue-100/50
                      blur-2xl
                      transition-all
                      duration-500
                      group-hover:bg-blue-200/70
                    "
                  />

                  {/* Bottom soft gradient */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-x-0
                      bottom-0
                      z-10
                      h-16
                      bg-gradient-to-t
                      from-white/20
                      to-transparent
                    "
                  />

                  {/* =================================================
                      FULL IMAGE
                      object-contain = entire image remains visible
                  ================================================== */}

                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    decoding="async"
                    className="
                      relative
                      z-[1]
                      block
                      h-full
                      w-full
                      object-contain
                      object-center
                      p-1
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.04]
                      sm:p-1
                      md:p-1
                      lg:p-1
                    "
                  />

                  {/* =================================================
                      IMAGE SHINE ANIMATION
                  ================================================== */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      z-10
                      -translate-x-full
                      bg-gradient-to-r
                      from-transparent
                      via-white/20
                      to-transparent
                      transition-transform
                      duration-1000
                      group-hover:translate-x-full
                    "
                  />

                  {/* =================================================
                      SERVICE NUMBER
                  ================================================== */}

                  <span
                    className="
                      absolute
                      right-2.5
                      top-2.5
                      z-20
                      rounded-full
                      border
                      border-white/80
                      bg-[#081F5C]/90
                      px-2.5
                      py-1
                      text-[9px]
                      font-bold
                      tracking-wider
                      text-white
                      shadow-md
                      backdrop-blur-sm
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* =================================================
                      SERVICE ICON
                  ================================================== */}

                  <div
                    className="
                      absolute
                      bottom-2.5
                      left-2.5
                      z-20
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      border
                      border-white
                      bg-white
                      text-[#1546B0]
                      shadow-md
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:-rotate-3
                    "
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                {/* =================================================
                    CARD CONTENT
                ================================================== */}

                <div
                  className="
                    flex
                    flex-1
                    flex-col
                    p-4
                    sm:p-4
                  "
                >
                  {/* Title */}

                  <h3
                    className="
                      font-display
                      text-[15px]
                      font-bold
                      leading-snug
                      text-[#081F5C]
                      transition-colors
                      duration-300
                      group-hover:text-[#1546B0]
                      sm:text-base
                    "
                  >
                    {service.title}
                  </h3>

                  {/* Description */}

                  <p
                    className="
                      mt-1.5
                      line-clamp-3
                      text-[11px]
                      leading-[1.55]
                      text-slate-500
                      sm:text-xs
                    "
                  >
                    {service.desc}
                  </p>

                  {/* Learn More */}

                  <a
                    href="#contact"
                    className="
                      mt-3
                      inline-flex
                      w-fit
                      items-center
                      gap-1
                      text-[11px]
                      font-bold
                      text-[#1546B0]
                      transition-all
                      duration-300
                      group-hover:gap-2
                      sm:text-xs
                    "
                  >
                    Learn more

                    <ArrowUpRight
                      className="
                        h-3.5
                        w-3.5
                        transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </a>
                </div>

                {/* =================================================
                    ANIMATED BOTTOM BORDER
                ================================================== */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-[2px]
                    w-0
                    bg-gradient-to-r
                    from-[#081F5C]
                    via-[#1546B0]
                    to-[#2F80ED]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </article>
            );
          })}
        </div>

        {/* ====================================================
            BOTTOM CTA
        ===================================================== */}

        <div
          className="
            mt-7
            flex
            flex-col
            items-center
            justify-between
            gap-3
            rounded-xl
            border
            border-blue-100
            bg-[#F7FAFF]
            px-4
            py-4
            text-center
            sm:flex-row
            sm:px-5
            sm:text-left
          "
        >
          <div>
            <h3
              className="
                text-sm
                font-bold
                text-[#081F5C]
                sm:text-base
              "
            >
              Have a project in mind?
            </h3>

            <p
              className="
                mt-0.5
                text-[11px]
                text-slate-500
                sm:text-xs
              "
            >
              Let&apos;s build something powerful together.
            </p>
          </div>

          <a
            href="#contact"
            className="
              inline-flex
              items-center
              gap-2
              rounded-lg
              bg-[#081F5C]
              px-4
              py-2
              text-xs
              font-semibold
              text-white
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#1546B0]
              hover:shadow-md
            "
          >
            Start Your Project

            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* ======================================================
          ANIMATIONS
      ======================================================= */}

      <style>{`
        @keyframes servicesHeaderIn {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes serviceCardIn {
          0% {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-services-header {
          animation: servicesHeaderIn 0.7s ease-out both;
        }

        .service-card {
          animation: serviceCardIn 0.65s ease-out both;
        }

        /* Mobile optimization */
        @media (max-width: 640px) {
          .service-card {
            animation-duration: 0.5s;
          }
        }

        /* Reduce animations for accessibility */
        @media (prefers-reduced-motion: reduce) {
          .animate-services-header,
          .service-card {
            animation: none !important;
          }

          .service-card,
          .service-card img,
          .service-card div,
          .service-card span {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};