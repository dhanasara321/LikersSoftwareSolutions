import { useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import { gsap } from "@/lib/gsap";
import { BraceMark } from "./BraceMark";

const STORAGE_KEY = "likers-intro-seen";

/**
 * First-visit intro. Under two seconds, skippable, skipped entirely for
 * reduced motion and for the rest of the session once seen.
 */
export function Intro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }

    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "1";
    } catch {
      return false;
    }
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage can be unavailable in private contexts; the intro simply
      // shows again next time.
    }

    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    setVisible(false);
  };

  useLayoutEffect(() => {
    if (!visible) return;

    const root = rootRef.current;
    if (!root) return;

    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    skipRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
      } else if (event.key === "Escape") {
        skipRef.current?.click();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const braces = root.querySelectorAll("[data-intro-brace] path");
    const word = root.querySelector("[data-intro-word]");
    const meta = root.querySelector("[data-intro-meta]");
    const footer = root.querySelector("[data-intro-footer]");

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: finish,
    });

    timelineRef.current = timeline;

    timeline
      .fromTo(
        braces,
        { strokeDasharray: 110, strokeDashoffset: 110 },
        { strokeDashoffset: 0, duration: 0.7, stagger: 0.1 },
      )
      .fromTo(
        word,
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5 },
        "-=0.4",
      )
      .fromTo(
        [meta, footer],
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.35 },
        "-=0.25",
      )
      .to(
        root,
        { yPercent: -100, duration: 0.55, ease: "power3.inOut" },
        "+=0.25",
      );

    return () => {
      timeline.kill();
      timelineRef.current = null;
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
    };
  }, [visible]);

  const skip = () => {
    const root = rootRef.current;
    const timeline = timelineRef.current;

    if (!root) {
      finish();
      return;
    }

    timeline?.kill();
    timelineRef.current = null;

    gsap.to(root, {
      yPercent: -100,
      duration: 0.3,
      ease: "power2.in",
      onComplete: finish,
    });
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
      className="fixed inset-0 z-[100] flex flex-col bg-paper"
    >
      <div className="container-editorial flex h-[76px] shrink-0 items-center justify-between">
        <span className="text-[9px] uppercase tracking-[0.22em] text-ink/60">
          Liker&apos;s Software Solutions
        </span>

        <button
          ref={skipRef}
          type="button"
          onClick={skip}
          className="inline-flex h-10 items-center gap-2 border border-ink/15 px-3 text-[9px] uppercase tracking-[0.18em] text-ink/60 transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Skip intro
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="flex items-center gap-3 md:gap-5">
          <span data-intro-brace>
            <BraceMark
              className="h-14 w-10 text-signal md:h-20 md:w-14"
              strokeWidth={1.4}
            />
          </span>

          <span
            data-intro-word
            className="font-serif text-[clamp(3.2rem,9vw,6.5rem)] leading-none tracking-[-0.035em] text-ink"
          >
            Liker&apos;s
          </span>

          <span data-intro-brace>
            <BraceMark
              direction="right"
              className="h-14 w-10 text-signal md:h-20 md:w-14"
              strokeWidth={1.4}
            />
          </span>
        </div>

        <p
          data-intro-meta
          className="mt-5 text-[9px] uppercase tracking-[0.3em] text-ink/60 md:text-[10px]"
        >
          Software Solutions · Chennai
        </p>
      </div>

      <div
        data-intro-footer
        className="container-editorial flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-6 text-[9px] uppercase tracking-[0.2em] text-ink/60"
      >
        <span>Websites · Applications · Training</span>
        <span>Chennai, India</span>
      </div>
    </div>
  );
}
