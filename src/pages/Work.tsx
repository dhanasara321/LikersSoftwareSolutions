import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";
import { Button } from "@/components/site/Button";
import { SectionLink } from "@/components/site/SectionLink";
import { PROJECTS } from "@/data/projects";
import { useSeo } from "@/lib/seo";

const spans = [
  "md:col-span-7",
  "md:col-span-5 md:mt-20",
  "md:col-span-7 md:mt-10",
  "md:col-span-5",
  "md:col-span-7 md:mt-16",
];

export default function Work() {
  useSeo({
    title: "Work — Liker's Software Solutions",
    description:
      "Selected sample projects from Liker's Software Solutions: websites, web applications and digital products built in Chennai.",
    path: "/work",
  });

  return (
    <PageShell>
      <header className="pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-editorial">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
            Work / 2026
          </p>

          <h1 className="mt-5 max-w-4xl text-balance font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-ink">
            A record of what we&apos;ve{" "}
            <em className="italic text-signal">built.</em>
          </h1>

          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <p className="max-w-xl text-[15px] leading-7 text-ink/60 md:col-span-6 md:col-start-7">
              The projects below are sample case studies while we publish
              client work. Each one is labelled. No stock screenshots, no
              invented results.
            </p>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-ink/60">
            <span className="h-1.5 w-1.5 bg-signal" />
            Sample projects — real case studies to follow
          </div>
        </div>
      </header>

      <section className="pb-24 md:pb-32">
        <div className="container-editorial">
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
            {PROJECTS.map((project, index) => (
              <Reveal
                key={project.id}
                className={spans[index % spans.length]}
                delay={(index % 2) * 0.05}
              >
                <TiltCard>
                  <ProjectCard
                    project={project}
                    ratio={index % 3 === 0 ? "landscape" : "square"}
                  />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="container-editorial flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
              Next
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
              Have something in mind?
            </h2>
          </div>

          <Button asChild size="lg">
            <SectionLink to="/#contact">
              Start a project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </SectionLink>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
