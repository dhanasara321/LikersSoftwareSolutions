import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { PageShell } from "@/components/site/PageShell";
import { BraceMark } from "@/components/site/BraceMark";
import { Button } from "@/components/site/Button";
import { useSeo } from "@/lib/seo";

export default function NotFound() {
  useSeo({
    title: "Page not found — Liker's Software Solutions",
    description: "This page could not be found.",
    path: "/404",
  });

  return (
    <PageShell>
      <section className="flex min-h-[80svh] items-center pt-28 pb-20">
        <div className="container-editorial">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
            404 / Out of frame
          </p>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <BraceMark
              className="h-20 w-14 shrink-0 text-signal"
              strokeWidth={1.2}
            />
            <h1 className="max-w-3xl text-balance font-serif text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.03em] text-ink">
              This page slipped out of the{" "}
              <em className="italic text-signal">frame.</em>
            </h1>
            <BraceMark
              direction="right"
              className="hidden h-20 w-14 shrink-0 text-signal sm:block"
              strokeWidth={1.2}
            />
          </div>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-ink/60">
            The address may have changed, or the page may never have existed.
            Start again from the home page or look at the work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/">
                Back home
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/work">See the work</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
