import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/site/Button";
import { Reveal } from "@/components/site/Reveal";
import { SectionLink } from "@/components/site/SectionLink";
import {
  COURSE_FAQS,
  COURSE_FEATURES,
  COURSES,
} from "@/data/courses";
import { SITE } from "@/data/site";
import { useSeo } from "@/lib/seo";

const courseStats = [
  { value: "8", label: "Courses" },
  { value: "2–12", label: "Months" },
  { value: "1", label: "Certificate" },
  { value: "Yes", label: "Placement support" },
];

export default function Courses() {
  useSeo({
    title: "Courses — Liker's Software Solutions",
    description:
      "Hands-on software training in Chennai: computer applications, Python, Java full stack, Tally Prime and more. Practical projects, certification and placement support.",
    path: "/courses",
  });

  return (
    <PageShell>
      <header className="pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-editorial">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
            Courses / Chennai
          </p>

          <h1 className="mt-5 max-w-4xl text-balance font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-ink">
            Learn the craft, not just the{" "}
            <em className="italic text-signal">syntax.</em>
          </h1>

          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <p className="max-w-xl text-[15px] leading-7 text-ink/60 md:col-span-6 md:col-start-7">
              Eight practical programmes, taught by people who build software
              every day. Start from the fundamentals or go straight into full
              stack development.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 sm:grid-cols-4">
            {courseStats.map((stat) => (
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
        </div>
      </header>

      <section className="pb-24 md:pb-32">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-4">
            <h2 className="font-serif text-3xl leading-tight text-ink">
              Course index
            </h2>
            <span className="text-[9px] uppercase tracking-[0.18em] text-ink/60">
              Eight programmes
            </span>
          </div>

          <div>
            {COURSES.map((course, index) => (
              <details
                key={course.id}
                className="group border-b border-ink/15"
              >
                <summary className="flex cursor-pointer list-none items-start gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="mt-1 w-7 shrink-0 text-[9px] tracking-[0.18em] text-ink/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-serif text-2xl leading-tight text-ink transition-colors group-open:text-signal md:text-3xl">
                        {course.title}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.16em] text-ink/60">
                        {course.code}
                      </span>
                    </span>
                    <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] text-ink/60">
                      {course.duration}
                    </span>
                  </span>

                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="pb-6 pl-11 pr-2">
                  <p className="max-w-xl text-sm leading-6 text-ink/65">
                    Hands-on training with practical lab sessions, assignments
                    and real project work. Suitable for beginners and for
                    learners upgrading their skills.
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {course.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="border border-ink/15 px-2.5 py-1 text-[11px] text-ink/60"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Button asChild size="sm">
                      <a
                        href={SITE.enrollmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Enquire about this course
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </Button>
                    <span className="text-[9px] uppercase tracking-[0.14em] text-ink/60">
                      Fees and batches shared on enquiry
                    </span>
                  </div>
                </div>
              </details>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-sm leading-6 text-ink/60">
            Every course links to the same enrolment form. Tell us which
            programme you are interested in and we will follow up with the
            schedule.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="container-editorial grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
              What you get
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.98] text-ink md:text-5xl">
              Training that stays with you.
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-x-10 sm:grid-cols-2">
              {COURSE_FEATURES.map((feature) => {
                const Icon = feature.icon;

                return (
                  <Reveal key={feature.title}>
                    <div className="flex gap-4 border-t border-ink/15 py-5">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-xl leading-tight text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-ink/65">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="container-editorial grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
              Questions
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.98] text-ink md:text-5xl">
              Good to know.
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            {COURSE_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group border-t border-ink/15 last:border-b"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-xl leading-tight text-ink">
                    {faq.question}
                  </span>
                  <Plus
                    className="h-4 w-4 shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-xl pb-5 text-sm leading-6 text-ink/65">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-editorial flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              Enrolment
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.98] text-paper md:text-5xl">
              Ready to start?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-paper/60">
              Tell us which course interests you. We will share the next batch
              and the fee details directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="signal" size="lg">
              <a
                href={SITE.enrollmentUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on Google Form
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outlineDark" size="lg">
              <SectionLink to="/#contact">Talk to us</SectionLink>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
