import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export const Hero = () => {
  const words = "Liker's Software Solutions";

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  /* ==========================================
     TYPEWRITER ANIMATION
  ========================================== */
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < words.length) {
      timeout = setTimeout(() => {
        setDisplayText(words.slice(0, displayText.length + 1));
      }, 90);
    } else if (!isDeleting && displayText.length === words.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(words.slice(0, displayText.length - 1));
      }, 45);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 600);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  return (
    <section
      id="home"
      className="
        relative
        min-h-[100svh]
        w-full
        overflow-hidden
        flex
        items-center
        bg-[#061A3A]
      "
    >

      {/* =====================================================
          FULL SCREEN BACKGROUND VIDEO
      ====================================================== */}
      <div className="absolute inset-0 z-0">

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            object-center
          "
        >
          <source
            src="/hero-video.mp4"
            type="video/mp4"
          />

          Your browser does not support the video tag.
        </video>

        {/* Dark blue overlay */}
        <div
          className="
            absolute
            inset-0
            bg-[#061A3A]/30
          "
        />

        {/* Gradient overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-[#04142F]/95
            via-[#081F5C]/70
            to-[#081F5C]/45
          "
        />

        {/* Bottom gradient */}
        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-48
            bg-gradient-to-t
            from-[#061A3A]
            to-transparent
          "
        />

      </div>


      {/* =====================================================
          PREMIUM LIGHT EFFECTS
      ====================================================== */}

      <div
        className="
          absolute
          -top-32
          -right-32
          w-96
          h-96
          rounded-full
          bg-blue-500/20
          blur-3xl
          animate-pulse
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -bottom-32
          -left-32
          w-96
          h-96
          rounded-full
          bg-cyan-400/10
          blur-3xl
          pointer-events-none
        "
      />


      {/* =====================================================
          HERO CONTENT
      ====================================================== */}

      <div
        className="
          container
          relative
          z-10
          w-full
          pt-28
          pb-20
          sm:pt-32
          sm:pb-24
          lg:pt-36
          lg:pb-28
        "
      >

      <div
  className="
    max-w-2xl
    lg:max-w-[680px]
    text-center
    lg:text-left
    animate-fade-in-up
  "
>

          {/* =================================================
              BADGE
          ================================================= */}

          <div
            className="
              inline-flex
              items-center
              gap-2
              px-3
              sm:px-4
              py-1.5
              rounded-full
              bg-white/10
              backdrop-blur-md
              border
              border-white/20
              text-white/90
              text-xs
              sm:text-sm
              font-medium
              mb-5
            "
          >
            <Sparkles
              className="
                h-4
                w-4
                text-blue-300
              "
            />

            Trusted IT Solutions Partner
          </div>


          {/* =================================================
              MAIN HEADING
          ================================================= */}

          <h1
  className="
    font-display
    font-extrabold
    tracking-tight
    leading-[1.08]
    text-white

    text-[2.3rem]
    sm:text-4xl
    md:text-5xl
    lg:text-[3.4rem]
    xl:text-[3.8rem]

    min-h-[90px]
    sm:min-h-[100px]
    md:min-h-[110px]
    lg:min-h-[120px]

    mb-4
  "
>
  <span
    className="
      bg-gradient-to-r
      from-white
      via-blue-200
      to-blue-400
      bg-clip-text
      text-transparent
    "
  >
    {displayText}
  </span>

  <span className="ml-1 text-blue-400 animate-pulse">
    |
  </span>
</h1>


          {/* =================================================
              TAGLINE
          ================================================= */}

         <p
  className="
    text-base
    sm:text-lg
    md:text-xl
    lg:text-[1.25rem]
    font-semibold
    text-white/90
    mb-3
  "
>
  Build Your Digital Presence With Us
</p>


          {/* =================================================
              DESCRIPTION
          ================================================= */}

<p
  className="
    max-w-xl
    mx-auto
    lg:mx-0
    text-sm
    sm:text-[15px]
    md:text-base
    lg:text-[16px]
    text-blue-100/75
    leading-6
    mb-6
  "
>
  We create modern websites, powerful web applications, custom software
  and digital solutions that help businesses grow, connect and succeed online.
</p>


          {/* =================================================
              CTA BUTTONS
          ================================================= */}

<div
  className="
    flex
    flex-col
    sm:flex-row
    items-center
    justify-center
    lg:justify-start
    gap-3
  "
>
  <Button
    asChild
    variant="hero"
    size="xl"
    className="
      w-full
      sm:w-auto
      min-w-[145px]
      h-11
      px-5
      text-sm
      shadow-xl
      shadow-blue-950/40
      hover:scale-105
      transition-transform
    "
  >
    <a href="#services">
      Get Started
      <ArrowRight className="h-4 w-4" />
    </a>
  </Button>

  <Button
    asChild
    variant="outline-light"
    size="xl"
    className="
      w-full
      sm:w-auto
      min-w-[145px]
      h-11
      px-5
      text-sm
      backdrop-blur-md
      bg-white/5
      hover:bg-white/10
    "
  >
    <a href="#contact">
      Contact Us
    </a>
  </Button>
</div>


          {/* =================================================
              TRUST POINTS
          ================================================= */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              items-center
              justify-center
              lg:justify-start
              gap-x-5
              gap-y-2
              text-xs
              sm:text-sm
              text-blue-100/60
            "
          >

            <span>
              ✓ Modern Technology
            </span>

            <span>
              ✓ Business-Focused Solutions
            </span>

            <span>
              ✓ Professional Support
            </span>

          </div>

        </div>

      </div>


      {/* =====================================================
          SCROLL INDICATOR
      ====================================================== */}

      <div
        className="
          absolute
          bottom-6
          left-1/2
          -translate-x-1/2
          z-20
          hidden
          sm:flex
          flex-col
          items-center
          gap-2
          text-white/50
          text-[10px]
          uppercase
          tracking-[0.2em]
        "
      >

        <span>
          Scroll
        </span>

        <div
          className="
            w-px
            h-8
            bg-gradient-to-b
            from-white/60
            to-transparent
            animate-pulse
          "
        />

      </div>

    </section>
  );
};