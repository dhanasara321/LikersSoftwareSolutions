import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({
  project,
  ratio = "landscape",
  className,
}: {
  project: Project;
  ratio?: "landscape" | "square" | "portrait";
  className?: string;
}) {
  return (
    <Link
      to={`/work/${project.id}`}
      aria-label={`${project.title}${project.isSample ? " — sample project" : ""}`}
      className={cn("group block", className)}
    >
      <ProjectCover
        project={project}
        ratio={ratio}
        className="transition-colors duration-300 group-hover:border-ink/25"
      />

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight text-ink transition-colors group-hover:text-signal">
            {project.title}
          </h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink/60">
            {project.tags.join(" · ")}
          </p>
        </div>

        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-ink/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
