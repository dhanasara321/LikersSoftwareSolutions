import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { BraceMark } from "./BraceMark";

type Ratio = "landscape" | "square" | "portrait";

const ratioClasses: Record<Ratio, string> = {
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

function CoverArt({ project }: { project: Project }) {
  if (project.cover === "grid") {
    return (
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(13 17 23 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgb(13 17 23 / 0.08) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="absolute left-[56%] top-[28%] h-[26%] w-[26%] border border-signal/60" />
        <div className="absolute left-[67%] top-[39%] h-2 w-2 bg-signal" />
      </div>
    );
  }

  if (project.cover === "type") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <span className="absolute -left-2 top-1/2 -translate-y-1/2 font-serif text-[clamp(7rem,20vw,15rem)] leading-none tracking-[-0.06em] text-ink/[0.06]">
          {project.title.charAt(0)}
        </span>
        <span className="absolute left-1/2 top-[20%] h-[58%] w-px bg-ink/10" />
        <span className="absolute right-[14%] top-[24%] h-16 w-16 border border-ink/15" />
      </div>
    );
  }

  if (project.cover === "brace") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-4">
        <BraceMark className="h-[52%] w-auto text-signal/30" strokeWidth={1} />
        <div className="relative flex h-[22%] w-[22%] items-center justify-center border border-ink/15">
          <span className="h-1.5 w-1.5 bg-signal" />
        </div>
        <BraceMark
          direction="right"
          className="h-[52%] w-auto text-signal/30"
          strokeWidth={1}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-8">
      {[88, 64, 76, 40, 58].map((width, index) => (
        <span
          key={width}
          className={cn(
            "block h-px",
            index === 2 ? "bg-signal/60" : "bg-ink/10",
          )}
          style={{ width: `${width}%` }}
        />
      ))}
      <span className="absolute right-[16%] top-[22%] h-20 w-20 border border-ink/10" />
    </div>
  );
}

export function ProjectCover({
  project,
  ratio = "landscape",
  className,
}: {
  project: Project;
  ratio?: Ratio;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden border border-ink/10 bg-ink/[0.03]",
        ratioClasses[ratio],
        className,
      )}
    >
      <CoverArt project={project} />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-5 text-[9px] uppercase tracking-[0.18em] text-ink/60">
        <span>{project.category}</span>
        <span className={project.isSample ? "text-signal" : ""}>
          {project.isSample ? "Sample" : project.status}
        </span>
      </div>
    </div>
  );
}
