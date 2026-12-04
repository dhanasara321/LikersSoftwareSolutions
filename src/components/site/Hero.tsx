import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { CONFIRMED_STATS } from "@/data/site";
import { Button } from "./Button";
import { BraceFallback } from "./BraceFallback";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

const BraceScene = lazy(() => import("@/three/BraceScene"));

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

export function Hero() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!supportsWebGL()) return;

    const timer = window.setTimeout(() => setShow3D(true), 140);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="container-editorial">
        <div className="grid min-h-[calc(100svh-8rem)] items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="relative z-10 min-w-0 lg:col-span-7">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
                <span className="mr-3 inline-block h-1.5 w-1.5 bg-signal align-middle" />
                Chennai, India · Software studio
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 max-w-[13ch] text-balance font-serif text-[clamp(3.5rem,7.6vw,7.6rem)] leading-[0.88] tracking-[-0.035em] text-ink">
                Software,
                <br />
                built to <em className="italic text-signal">hold.</em>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-pretty text-[1.0625rem] leading-7 text-ink/65">
                Liker&apos;s Software Solutions designs and builds websites,
                web applications and digital products in Chennai — and trains
                the people who will build the next ones.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <SectionLink to="/#contact">
                    Start a project
                    <ArrowUpRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </SectionLink>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link to="/work">
                    See our work
                    <ArrowUpRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/15 pt-6 sm:grid-cols-4">
                {CONFIRMED_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[9px] uppercase tracking-[0.16em] text-ink/60">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-serif text-3xl leading-none text-ink">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div
            aria-hidden="true"
            className="relative min-w-0 lg:col-span-5 lg:col-start-8"
          >
            <div className="relative mx-auto aspect-square w-full min-w-0 max-w-[34rem] overflow-hidden">
              <div className="absolute inset-[12%] rounded-full bg-ink/[0.025] blur-3xl" />

              <Suspense fallback={<BraceFallback />}>
                {show3D ? <BraceScene /> : <BraceFallback />}
              </Suspense>

              <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ink/60">
                <span className="h-1 w-1 bg-signal" />
                {show3D ? "Move to rotate" : "Static frame"}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-ink/15 py-5 text-[9px] uppercase tracking-[0.18em] text-ink/60">
          <span>Websites</span>
          <span>Web applications</span>
          <span>E-commerce</span>
          <span>SEO</span>
          <span>Training</span>
          <span className="ml-auto hidden items-center gap-2 md:flex">
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
