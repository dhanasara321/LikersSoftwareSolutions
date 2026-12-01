import {
  CheckCircle2,
  Target,
  Lightbulb,
  ArrowUpRight,
  Users,
  Headphones,
  Layers3,
  TrendingUp,
} from "lucide-react";

const points = [
  {
    icon: Target,
    title: "Mission-driven",
    text: "Aligned with your business goals from day one.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-led",
    text: "Modern technology and future-ready architecture.",
  },
  {
    icon: CheckCircle2,
    title: "Client success",
    text: "Long-term partnerships and measurable results.",
  },
];

const stats = [
  {
    icon: Layers3,
    value: "8+",
    label: "Solution Types",
  },
  {
    icon: Users,
    value: "4+",
    label: "Expert Team",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Client Retention",
  },
  {
    icon: Headphones,
    value: "24/7",
    label: "Support",
  },
];

export const About = () => {
  return (
    <section
      id="about"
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
      {/* =========================================
          BACKGROUND DECORATION
      ========================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            -left-32
            top-20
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
            -right-32
            bottom-10
            h-72
            w-72
            rounded-full
            bg-blue-50/70
            blur-3xl
          "
        />

        {/* Small decorative dots */}

        <div
          className="
            absolute
            right-[12%]
            top-[18%]
            h-2
            w-2
            rounded-full
            bg-[#2F80ED]/40
          "
        />

        <div
          className="
            absolute
            left-[8%]
            bottom-[20%]
            h-2
            w-2
            rounded-full
            bg-[#1546B0]/30
          "
        />
      </div>

      {/* =========================================
          MAIN CONTAINER
      ========================================== */}

      <div
        className="
          container
          relative
          z-10
        "
      >
        <div
          className="
            grid
            items-center
            gap-8
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-12
            xl:gap-16
          "
        >

          {/* =====================================
              LEFT — ABOUT CONTENT
          ====================================== */}

          <div className="about-content">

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
              About Liker&apos;s
            </span>

            {/* Heading */}

            <h2
              className="
                mt-3
                max-w-2xl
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
              Building digital products
              <span className="block text-[#1546B0]">
                that drive real growth
              </span>
            </h2>

            {/* Intro */}

            <p
              className="
                mt-4
                max-w-2xl
                text-sm
                leading-6
                text-slate-600
                sm:text-base
              "
            >
              Liker&apos;s Software Solution is a Chennai-based software
              company helping startups and businesses build reliable,
              scalable and modern digital products.
            </p>

            <p
              className="
                mt-2.5
                max-w-2xl
                text-xs
                leading-5
                text-slate-500
                sm:text-sm
                sm:leading-6
              "
            >
              From websites and web applications to custom software and
              digital growth solutions, we combine strategy, design and
              technology to turn ideas into practical solutions.
            </p>

            {/* =====================================
                KEY POINTS
            ====================================== */}

            <div className="mt-6 space-y-3">
              {points.map((point, index) => {
                const Icon = point.icon;

                return (
                  <div
                    key={point.title}
                    className="
                      about-point
                      group
                      flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-slate-100
                      bg-white
                      p-3
                      shadow-[0_3px_15px_rgba(8,31,92,0.05)]
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:border-blue-100
                      hover:shadow-[0_8px_25px_rgba(8,31,92,0.09)]
                    "
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    {/* Icon */}

                    <div
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-gradient-to-br
                        from-[#081F5C]
                        to-[#2167D5]
                        text-white
                        shadow-sm
                        transition-all
                        duration-300
                        group-hover:scale-105
                        group-hover:rotate-2
                      "
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Text */}

                    <div className="min-w-0">
                      <h3
                        className="
                          text-sm
                          font-bold
                          text-[#081F5C]
                          sm:text-[15px]
                        "
                      >
                        {point.title}
                      </h3>

                      <p
                        className="
                          mt-0.5
                          text-[11px]
                          leading-4
                          text-slate-500
                          sm:text-xs
                        "
                      >
                        {point.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}

            <a
              href="#services"
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-lg
                bg-[#081F5C]
                px-4
                py-2.5
                text-xs
                font-semibold
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-[#1546B0]
                hover:shadow-md
                sm:text-sm
              "
            >
              Explore Our Solutions

              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* =====================================
              RIGHT — STATS PANEL
          ====================================== */}

          <div className="relative">

            {/* Glow */}

            <div
              className="
                absolute
                -inset-4
                rounded-3xl
                bg-blue-100/40
                blur-2xl
              "
            />

            {/* Main card */}

            <div
              className="
                relative
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-[#F8FAFF]
                p-4
                shadow-[0_12px_40px_rgba(8,31,92,0.08)]
                sm:p-5
              "
            >

              {/* Top heading */}

              <div className="mb-4">
                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-[#1546B0]
                  "
                >
                  Why businesses choose us
                </span>

                <h3
                  className="
                    mt-1.5
                    font-display
                    text-xl
                    font-bold
                    leading-tight
                    text-[#081F5C]
                    sm:text-2xl
                  "
                >
                  Technology built around
                  <span className="text-[#1546B0]">
                    {" "}your goals.
                  </span>
                </h3>

                <p
                  className="
                    mt-1.5
                    max-w-md
                    text-xs
                    leading-5
                    text-slate-500
                  "
                >
                  We focus on practical solutions, clean development and
                  long-term business value.
                </p>
              </div>

              {/* =================================
                  STATS GRID
              ================================== */}

              <div
                className="
                  grid
                  grid-cols-2
                  gap-3
                "
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="
                        stats-card
                        group
                        relative
                        overflow-hidden
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        p-3
                        shadow-sm
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:border-blue-200
                        hover:shadow-[0_10px_25px_rgba(8,31,92,0.10)]
                        sm:p-4
                      "
                      style={{
                        animationDelay: `${index * 100 + 150}ms`,
                      }}
                    >
                      {/* Glow */}

                      <div
                        className="
                          absolute
                          -right-6
                          -top-6
                          h-16
                          w-16
                          rounded-full
                          bg-blue-100/60
                          opacity-0
                          blur-xl
                          transition-opacity
                          duration-300
                          group-hover:opacity-100
                        "
                      />

                      <div className="relative">

                        {/* Icon */}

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
                          <Icon className="h-4 w-4" />
                        </div>

                        {/* Number */}

                        <div
                          className="
                            mt-2
                            font-display
                            text-2xl
                            font-extrabold
                            tracking-tight
                            text-[#081F5C]
                            sm:text-3xl
                          "
                        >
                          {stat.value}
                        </div>

                        {/* Label */}

                        <div
                          className="
                            mt-0.5
                            text-[10px]
                            font-medium
                            text-slate-500
                            sm:text-xs
                          "
                        >
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* =================================
                  PROMISE BOX
              ================================== */}

              <div
                className="
                  mt-3
                  rounded-xl
                  bg-gradient-to-r
                  from-[#081F5C]
                  to-[#1546B0]
                  p-4
                  text-white
                  shadow-lg
                "
              >
                <div
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.15em]
                    text-blue-200
                  "
                >
                  Our Promise
                </div>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    leading-5
                    sm:text-base
                  "
                >
                  On-time delivery, transparent communication and
                  technology you can rely on.
                </p>

                {/* Animated line */}

                <div
                  className="
                    mt-3
                    h-1
                    w-16
                    overflow-hidden
                    rounded-full
                    bg-white/20
                  "
                >
                  <div
                    className="
                      h-full
                      w-1/2
                      rounded-full
                      bg-white
                      animate-pulse
                    "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            BOTTOM MINI STATEMENT
        ========================================== */}

        <div
          className="
            mx-auto
            mt-8
            max-w-3xl
            border-t
            border-slate-100
            pt-5
            text-center
          "
        >
          <p
            className="
              text-xs
              font-medium
              leading-5
              text-slate-500
              sm:text-sm
            "
          >
            Strategy <span className="text-[#1546B0]">•</span> Design
            <span className="text-[#1546B0]"> • </span>
            Development
            <span className="text-[#1546B0]"> • </span>
            Growth
          </p>
        </div>
      </div>

      {/* =========================================
          ANIMATIONS
      ========================================== */}

      <style>{`
        @keyframes aboutFadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes aboutCardIn {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .about-content {
          animation: aboutFadeUp 0.7s ease-out both;
        }

        .about-point {
          animation: aboutCardIn 0.55s ease-out both;
        }

        .stats-card {
          animation: aboutCardIn 0.55s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-content,
          .about-point,
          .stats-card {
            animation: none;
          }

          * {
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  );
};