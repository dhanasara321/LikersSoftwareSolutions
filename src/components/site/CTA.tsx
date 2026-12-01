import { Calendar, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ctaBackground from "@/assets/cta-background2.webp";

export const CTA = () => {
  return (
    <section
      className="
        bg-white
        px-4
        py-8
        sm:px-6
        sm:py-10
        lg:px-8
        lg:py-12
      "
    >
      <div className="container mx-auto">

        {/* =====================================================
            PREMIUM CTA CARD
        ====================================================== */}

        <div
          className="
            group
            relative
            isolate
            overflow-hidden
            rounded-2xl
            border
            border-[#1D4ED8]/30
            shadow-[0_15px_45px_rgba(8,31,92,0.18)]
            transition-all
            duration-700
            hover:shadow-[0_22px_60px_rgba(8,31,92,0.25)]
          "
        >

          {/* =================================================
              BACKGROUND IMAGE
          ================================================= */}

          <div className="absolute inset-0 -z-20">
            <img
              src={ctaBackground}
              alt=""
              className="
                h-full
                w-full
                object-cover
                object-center
                transition-transform
                duration-[1200ms]
                group-hover:scale-105
              "
              loading="lazy"
            />
          </div>

          {/* =================================================
              DARK BLUE OVERLAY
          ================================================= */}

          <div
            className="
              absolute
              inset-0
              -z-10
              bg-gradient-to-r
              from-[#061A4A]/95
              via-[#081F5C]/10
              to-[#1546B0]/75
            "
          />

          {/* =================================================
              ANIMATED LIGHT EFFECTS
          ================================================= */}

          <div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-64
              w-64
              rounded-full
              bg-blue-400/20
              blur-3xl
              animate-pulse
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-24
              -left-16
              h-56
              w-56
              rounded-full
              bg-cyan-300/10
              blur-3xl
              animate-pulse
            "
            style={{
              animationDelay: "700ms",
            }}
          />

          {/* =================================================
              CONTENT
          ================================================= */}

          <div
            className="
              relative
              grid
              items-center
              gap-7
              px-5
              py-7

              sm:px-7
              sm:py-8

              md:px-9
              md:py-9

              lg:grid-cols-[1fr_auto]
              lg:gap-10
              lg:px-11
              lg:py-10
            "
          >

            {/* LEFT CONTENT */}

            <div className="max-w-2xl">

              {/* Badge */}

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-3
                  py-1.5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-blue-100
                  backdrop-blur-md

                  sm:text-[11px]
                "
              >
                <Sparkles
                  className="
                    h-3.5
                    w-3.5
                    text-blue-300
                    animate-pulse
                  "
                />

                Free Business Consultation
              </div>

              {/* Heading */}

              <h2
                className="
                  mt-4
                  font-display
                  text-2xl
                  font-extrabold
                  leading-[1.15]
                  tracking-tight
                  text-white

                  sm:text-3xl

                  md:text-4xl

                  lg:text-[40px]
                "
              >
                Ready to take your business
                <span
                  className="
                    block
                    bg-gradient-to-r
                    from-blue-200
                    via-blue-300
                    to-cyan-300
                    bg-clip-text
                    text-transparent
                  "
                >
                  to the next level?
                </span>
              </h2>

              {/* Description */}

              <p
                className="
                  mt-3
                  max-w-xl
                  text-xs
                  leading-5
                  text-blue-100/85

                  sm:text-sm
                  sm:leading-6

                  lg:text-[15px]
                "
              >
                From websites and web applications to digital marketing
                and software solutions, we turn your ideas into reliable
                digital experiences built for growth.
              </p>

              {/* Benefits */}

              <div
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-x-5
                  gap-y-2
                "
              >
                {[
                  "Free consultation",
                  "Transparent pricing",
                  "Professional support",
                ].map((item) => (
                  <div
                    key={item}
                    className="
                      flex
                      items-center
                      gap-1.5
                      text-[10px]
                      font-medium
                      text-blue-100

                      sm:text-xs
                    "
                  >
                    <CheckCircle2
                      className="
                        h-3.5
                        w-3.5
                        text-cyan-300
                      "
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* =================================================
                RIGHT CTA
            ================================================= */}

            <div
              className="
                flex
                w-full
                lg:w-auto
                lg:justify-end
              "
            >
              <Button
                asChild
                className="
                  group/button
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-white/10
                  bg-white
                  px-5
                  text-sm
                  font-bold
                  text-[#081F5C]
                  shadow-xl
                  transition-all
                  duration-300

                  hover:-translate-y-1
                  hover:bg-blue-50
                  hover:shadow-2xl

                  sm:h-12
                  sm:w-auto
                  sm:px-6
                "
              >
                <a href="#contact">
                  <Calendar className="mr-2 h-4 w-4" />

                  Get Free Consultation

                  <ArrowRight
                    className="
                      ml-2
                      h-4
                      w-4
                      transition-transform
                      duration-300
                      group-hover/button:translate-x-1
                    "
                  />
                </a>
              </Button>
            </div>
          </div>

          {/* =================================================
              PREMIUM BOTTOM LINE
          ================================================= */}

          <div
            className="
              absolute
              bottom-0
              left-0
              h-[2px]
              w-0
              bg-gradient-to-r
              from-blue-400
              via-cyan-300
              to-blue-500
              transition-all
              duration-700
              group-hover:w-full
            "
          />
        </div>
      </div>
    </section>
  );
};