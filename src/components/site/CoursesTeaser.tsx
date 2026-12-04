import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { COURSES } from "@/data/courses";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

export function CoursesTeaser() {
  return (
    <section id="courses" className="bg-ink py-24 text-paper md:py-32">
      <div className="container-editorial">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              Training
            </p>

            <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] leading-[0.95] tracking-[-0.02em] text-paper">
              Learn by{" "}
              <em className="italic text-signal">building.</em>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-paper/60">
              Eight hands-on courses, from computer fundamentals to full stack
              development. Practical lab sessions, real projects and a
              certificate at the end.
            </p>

            <Button asChild variant="signal" size="lg" className="mt-8">
              <Link to="/courses">
                Explore courses
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-paper/60">
              Fees and batch schedules shared on enquiry
            </p>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={0.08}>
            <ul className="border-t border-paper/15">
              {COURSES.slice(0, 5).map((course, index) => (
                <li key={course.id}>
                  <Link
                    to="/courses"
                    className="group flex items-center justify-between gap-4 border-b border-paper/15 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[9px] tracking-[0.18em] text-paper/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-xl leading-tight text-paper transition-colors group-hover:text-signal">
                        {course.title}
                      </span>
                    </span>
                    <span className="shrink-0 text-[9px] uppercase tracking-[0.14em] text-paper/60">
                      {course.duration}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/courses"
              className="brace-link mt-6 inline-flex text-[11px] uppercase tracking-[0.16em] text-paper/60 transition-colors hover:text-paper"
            >
              All eight courses
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
