import { ArrowUpRight } from "lucide-react";

import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "./SectionLink";
import { TiltCard } from "./TiltCard";

export function WorkPreview() {
  const projects = PROJECTS.slice(0, 4);

  const layout = [
    "md:col-span-7",
    "md:col-span-5 md:mt-16",
    "md:col-span-5",
    "md:col-span-7 md:mt-10",
  ];

  return (
    <section id="work" className="section border-t border-ink/10">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Built, shipped,{" "}
              <em className="italic text-signal">held.</em>
            </>
          }
          intro="A few sample builds while we publish client case studies. Each one is labelled, with no invented screenshots or results."
          action={
            <SectionLink
              to="/work"
              className="brace-link text-[11px] uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-ink"
            >
              View all work
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </SectionLink>
          }
        />

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              className={layout[index]}
              delay={(index % 2) * 0.05}
            >
              <TiltCard>
                <ProjectCard
                  project={project}
                  ratio={index % 2 === 0 ? "landscape" : "square"}
                />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
