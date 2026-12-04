import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BraceMark } from "./BraceMark";

/**
 * A quick paper wipe between routes. The overlay is decorative and never
 * intercepts clicks; with reduced motion it is skipped completely.
 */
export function RouteTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const element = ref.current;
    if (!element || reduced) return;

    const timeline = gsap.timeline();

    timeline
      .set(element, { display: "flex", xPercent: 100 })
      .to(element, { xPercent: 0, duration: 0.28, ease: "power3.inOut" })
      .to(
        element,
        { xPercent: -100, duration: 0.38, ease: "power3.inOut" },
        "+=0.04",
      )
      .set(element, { display: "none" });

    return () => {
      timeline.kill();
      gsap.set(element, { display: "none" });
    };
  }, [pathname, reduced]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden items-center justify-center bg-paper"
    >
      <div className="flex items-center gap-3">
        <BraceMark className="h-10 w-7 text-signal" />
        <span className="font-serif text-3xl leading-none tracking-tight text-ink">
          Liker&apos;s
        </span>
        <BraceMark direction="right" className="h-10 w-7 text-signal" />
      </div>
    </div>
  );
}
