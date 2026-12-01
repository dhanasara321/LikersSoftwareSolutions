import {
  Users,
  Zap,
  Search,
  BadgeDollarSign,
  Headphones,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Team",
    text: "Senior developers, designers, and strategists working on your project.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    text: "Agile sprints and clear timelines — we ship on schedule, every time.",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    text: "Built-in technical SEO so your site ranks higher from day one.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    text: "Transparent packages designed to fit startups and enterprises alike.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    text: "Real humans ready to help across email, phone, and live chat.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    text: "Industry-standard security, regular backups, and 99.9% uptime.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section
      id="why"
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
      <div className="container relative mx-auto">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div
          className="
            mx-auto
            mb-8
            max-w-2xl
            text-center
            why-header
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
            Why Choose Us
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
            What makes us
            <span className="block text-[#1546B0]">
              different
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
            Six reasons clients trust Liker&apos;s to build, launch,
            and grow their digital products.
          </p>
        </div>

        {/* =====================================================
            PREMIUM CARDS
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
            lg:grid-cols-3
            lg:gap-4
          "
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="
                  why-card
                  group
                  relative
                  overflow-hidden
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  p-4
                  shadow-[0_4px_18px_rgba(8,31,92,0.06)]
                  transition-all
                  duration-500
                  ease-out
                  hover:-translate-y-1.5
                  hover:border-blue-200
                  hover:shadow-[0_16px_35px_rgba(8,31,92,0.12)]
                  sm:p-5
                "
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
              >
                {/* =================================================
                    CARD TOP LIGHT EFFECT
                ================================================== */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-32
                    w-32
                    rounded-full
                    bg-blue-100/60
                    opacity-0
                    blur-3xl
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* =================================================
                    ICON + NUMBER
                ================================================== */}

                <div className="relative z-10 flex items-center justify-between">
                  {/* Icon */}

                  <div
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-lg
                      bg-[#EAF2FF]
                      text-[#1546B0]
                      transition-all
                      duration-500
                      group-hover:scale-110
                      group-hover:bg-[#1546B0]
                      group-hover:text-white
                      group-hover:shadow-[0_8px_20px_rgba(21,70,176,0.25)]
                    "
                  >
                    <Icon
                      className="
                        h-5
                        w-5
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                    />
                  </div>

                  {/* Number */}

                  <span
                    className="
                      text-[10px]
                      font-bold
                      tracking-widest
                      text-slate-300
                      transition-colors
                      duration-300
                      group-hover:text-[#1546B0]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* =================================================
                    TITLE
                ================================================== */}

                <h3
                  className="
                    relative
                    z-10
                    mt-4
                    font-display
                    text-[15px]
                    font-bold
                    leading-tight
                    text-[#081F5C]
                    transition-colors
                    duration-300
                    group-hover:text-[#1546B0]
                    sm:text-base
                  "
                >
                  {feature.title}
                </h3>

                {/* =================================================
                    DESCRIPTION
                ================================================== */}

                <p
                  className="
                    relative
                    z-10
                    mt-2
                    text-[11px]
                    leading-[1.6]
                    text-slate-500
                    sm:text-xs
                  "
                >
                  {feature.text}
                </p>

                {/* =================================================
                    BOTTOM LINK
                ================================================== */}

                <div
                  className="
                    relative
                    z-10
                    mt-4
                    flex
                    items-center
                    justify-between
                  "
                >
                  <span
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-slate-400
                      transition-colors
                      duration-300
                      group-hover:text-[#1546B0]
                    "
                  >
                    Liker&apos;s Advantage
                  </span>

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
                      group-hover:translate-x-1
                      group-hover:border-blue-200
                      group-hover:bg-[#EAF2FF]
                      group-hover:text-[#1546B0]
                    "
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* =================================================
                    ANIMATED BLUE LINE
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
                    to-[#3B82F6]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </article>
            );
          })}
        </div>

        {/* =====================================================
            TRUST MESSAGE
        ====================================================== */}

        <div
          className="
            mx-auto
            mt-6
            flex
            max-w-2xl
            items-center
            justify-center
            gap-2
            text-center
          "
        >
          <ShieldCheck
            className="
              h-4
              w-4
              shrink-0
              text-[#1546B0]
            "
          />

          <p
            className="
              text-[10px]
              font-medium
              text-slate-500
              sm:text-xs
            "
          >
            Reliable technology · Transparent communication ·
            Long-term partnership
          </p>
        </div>
      </div>

      {/* =====================================================
          ANIMATIONS
      ====================================================== */}

      <style>{`
        @keyframes whyHeaderAnimation {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes whyCardAnimation {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .why-header {
          animation: whyHeaderAnimation 0.7s ease-out both;
        }

        .why-card {
          animation: whyCardAnimation 0.6s ease-out both;
        }

        @media (max-width: 640px) {
          .why-card {
            animation-duration: 0.45s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-header,
          .why-card {
            animation: none !important;
          }

          .why-card,
          .why-card * {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};