import { Quote, Star, ArrowUpRight } from "lucide-react";

import dhanaLakshmi from "@/assets/team/blank profile.webp";
import karthikeyan from "@/assets/team/karthikeyan.webp";
import santhoshKumar from "@/assets/team/santhosh.webp";

const testimonials = [
  {
    name: "*",
    role: "Founder",
    image: dhanaLakshmi,
    highlight: "True visionary leader",
    text: "Rare gift for taking complex, abstract ideas and translating them into tangible, successful realities.",
  },
  {
    name: "Karthikeyan",
    role: "Developer",
    image: karthikeyan,
    highlight: "High performance",
   text: "Focused on building clean, scalable, and efficient software solutions that deliver a seamless user experience.",
  },
    {
    name: "Santhosh Kumar",
    role: "Software Tester",
    image: santhoshKumar,
    highlight: "Quality focused",
    text: "Focused on quality, testing, reliability, and delivering software experiences that work smoothly for users.",
  },  
  {
    name: "Dhana Lakshmi",
    role: "Docent",
    image: dhanaLakshmi,
    highlight: "Passionate educator",
    text: "Passionate and engaging education Docent with 4+ years of experience, educational material creation, and differentiated instruction.",
  },

];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-white
        px-4
        py-12
        sm:px-6
        sm:py-14
        md:py-16
        lg:px-8
        lg:py-20
      "
    >
      <div className="container mx-auto">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div
          className="
            mx-auto
            mb-8
            max-w-2xl
            text-center
            sm:mb-10
            md:mb-12
          "
        >
          {/* Badge */}

          <span
            className="
              inline-flex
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
            Our Team
          </span>

          {/* Heading */}

          <h2
            className="
              mt-3
              font-display
              text-2xl
              font-extrabold
              leading-tight
              tracking-tight
              text-[#081F5C]
              sm:text-3xl
              md:text-4xl
              lg:text-[42px]
            "
          >
            Meet the people
            <span className="block text-[#1546B0]">
              behind Liker&apos;s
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
            A passionate team of developers, testers, educators and
            technology professionals working together to create better
            digital solutions.
          </p>
        </div>

{/* TEAM / TESTIMONIAL CARDS */}
<div
  className="
    grid
    grid-cols-1
    gap-4
    sm:grid-cols-2
    lg:grid-cols-4
    lg:gap-4
  "
>
  {testimonials.map((person, index) => (
    <article
      key={`${person.name}-${person.role}`}
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-[0_4px_18px_rgba(8,31,92,0.06)]
        transition-all
        duration-500
        hover:-translate-y-1.5
        hover:border-blue-200
        hover:shadow-[0_14px_30px_rgba(8,31,92,0.12)]

        /* Desktop compact */
        lg:p-4
        xl:p-5
      "
      style={{
        animation: "teamCardIn 0.6s ease-out both",
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Hover glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-14
          -top-14
          h-28
          w-28
          rounded-full
          bg-blue-100/60
          opacity-0
          blur-3xl
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* TOP */}
      <div className="relative z-10 flex items-start justify-between">

        {/* Profile */}
        <div className="relative">

          <div
            className="
              absolute
              -inset-1
              rounded-full
              bg-gradient-to-br
              from-[#1546B0]
              via-[#3B82F6]
              to-[#60A5FA]
              opacity-70
              transition-all
              duration-500
              group-hover:scale-105
              group-hover:opacity-100
            "
          />

          <div
            className="
              relative
              h-14
              w-14
              overflow-hidden
              rounded-full
              border-2
              border-white
              bg-slate-100
              shadow-md

              lg:h-12
              lg:w-12

              xl:h-14
              xl:w-14
            "
          >
            <img
              src={person.image}
              alt={`${person.name} - ${person.role}`}
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-500
                group-hover:scale-105
              "
              loading="lazy"
            />
          </div>
        </div>

        {/* Quote */}
        <div
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-lg
            bg-[#EAF2FF]
            text-[#1546B0]
            transition-all
            duration-300
            group-hover:bg-[#1546B0]
            group-hover:text-white
          "
        >
          <Quote className="h-4 w-4" />
        </div>
      </div>

      {/* STARS */}
      <div className="relative z-10 mt-4 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="
              h-3.5
              w-3.5
              fill-[#FBBF24]
              text-[#FBBF24]
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />
        ))}
      </div>

      {/* TITLE */}
      <h3
        className="
          relative
          z-10
          mt-3
          font-display
          text-base
          font-bold
          leading-tight
          text-[#081F5C]
          transition-colors
          duration-300
          group-hover:text-[#1546B0]

          lg:text-[15px]
          xl:text-base
        "
      >
        {person.highlight}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="
          relative
          z-10
          mt-2
          text-xs
          leading-[1.55]
          text-slate-500

          lg:min-h-[76px]
          xl:min-h-[82px]
        "
      >
        &quot;{person.text}&quot;
      </p>

      {/* PERSON */}
      <div
        className="
          relative
          z-10
          mt-4
          flex
          items-center
          justify-between
          border-t
          border-slate-100
          pt-3
        "
      >
        <div>
          <div
            className="
              font-display
              text-sm
              font-bold
              text-[#081F5C]
            "
          >
            {person.name}
          </div>

          <div
            className="
              mt-0.5
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.12em]
              text-slate-400
            "
          >
            {person.role}
          </div>
        </div>

        {/* Arrow */}
        <div
          className="
            flex
            h-7
            w-7
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            text-slate-400
            transition-all
            duration-300
            group-hover:translate-x-0.5
            group-hover:border-blue-200
            group-hover:bg-[#EAF2FF]
            group-hover:text-[#1546B0]
          "
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Bottom animation */}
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
          to-[#3B82F6]
          transition-all
          duration-500
          group-hover:w-full
        "
      />
    </article>
  ))}
</div>

        {/* =====================================================
            BOTTOM TRUST LINE
        ====================================================== */}

        <div
          className="
            mt-7
            flex
            items-center
            justify-center
            gap-2
            text-center
          "
        >
          <div className="h-1.5 w-1.5 rounded-full bg-[#1546B0]" />

          <p
            className="
              text-[10px]
              font-medium
              text-slate-400
              sm:text-xs
            "
          >
            People • Technology • Quality • Growth
          </p>

          <div className="h-1.5 w-1.5 rounded-full bg-[#1546B0]" />
        </div>
      </div>

      {/* =====================================================
          ANIMATION
      ====================================================== */}

      <style>{`
        @keyframes teamCardIn {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          article {
            animation: none !important;
          }

          article,
          article * {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};