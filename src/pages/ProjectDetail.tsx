import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { PageShell } from "@/components/site/PageShell";
import { ProjectCover } from "@/components/site/ProjectCover";
import { Button } from "@/components/site/Button";
import { SectionLink } from "@/components/site/SectionLink";
import { PROJECTS } from "@/data/projects";
import { useSeo } from "@/lib/seo";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.id === slug);

  useSeo({
    title: project
      ? `${project.title} — Liker's Software Solutions`
      : "Project not found — Liker's Software Solutions",
    description:
      project?.description ??
      "Sample project from Liker's Software Solutions.",
    path: `/work/${slug ?? ""}`,
  });

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <PageShell>
      <header className="pt-32 md:pt-40">
        <div className="container-editorial">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All work
          </Link>

          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-ink/60">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
                {project.isSample && (
                  <span className="border border-signal/40 px-2 py-1 text-signal">
                    Sample
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-balance font-serif text-[clamp(3rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.03em] text-ink">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-ink/60">
                {project.description}
              </p>
            </div>

            <div className="md:col-span-4 md:pt-10">
              <dl className="border-t border-ink/15">
                <div className="border-b border-ink/10 py-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    Client
                  </dt>
                  <dd className="mt-1 text-sm text-ink/70">
                    {project.client ?? "Internal / sample"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 py-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    Services
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink/70">
                    {project.services.join(", ")}
                  </dd>
                </div>
                <div className="border-b border-ink/10 py-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    Stack
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink/70">
                    {project.stack.join(", ")}
                  </dd>
                </div>
                <div className="border-b border-ink/10 py-3">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm text-ink/70">{project.status}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <div className="container-editorial mt-12 md:mt-16">
        <ProjectCover project={project} ratio="landscape" />
        {project.isSample && (
          <p className="mt-3 text-[9px] uppercase tracking-[0.16em] text-ink/60">
            Sample case study — replace with real project details before launch.
          </p>
        )}
      </div>

      <section className="section">
        <div className="container-editorial grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
              Overview
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink/60">
              {project.description}
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink/60">
              This entry is here to show the shape of a case study: the
              problem, the approach, the build and the support after launch.
              Real client work will replace it with measured outcomes.
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <h2 className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
              Services
            </h2>
            <ul className="mt-3 border-t border-ink/15">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="border-b border-ink/10 py-2.5 text-sm text-ink/70"
                >
                  {service}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-[9px] uppercase tracking-[0.18em] text-ink/60">
              Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="border border-ink/15 px-2.5 py-1 text-[11px] text-ink/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10">
        <div className="container-editorial flex flex-col justify-between gap-8 py-12 md:flex-row md:items-center">
          <Link to={`/work/${next.id}`} className="group">
            <p className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
              Next project
            </p>
            <p className="mt-2 font-serif text-3xl leading-tight text-ink transition-colors group-hover:text-signal md:text-4xl">
              {next.title}
            </p>
          </Link>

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
