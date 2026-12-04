import { ArrowUpRight } from "lucide-react";

import { SERVICE_GROUPS } from "@/data/services";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "./SectionLink";

export function Services() {
  return (
    <section id="services" className="section border-t border-ink/10">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Eight ways we can{" "}
              <em className="italic text-signal">help.</em>
            </>
          }
          intro="From a first website to a custom platform, we cover the build, the launch and the work that keeps it running."
        />

        <div className="mt-14 md:mt-20">
          {SERVICE_GROUPS.map((group, groupIndex) => (
            <Reveal
              key={group.label}
              className="grid gap-3 border-t border-ink/15 py-6 md:grid-cols-12 md:gap-6 md:py-8"
              delay={groupIndex * 0.04}
            >
              <div className="md:col-span-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink/60">
                  {String(groupIndex + 1).padStart(2, "0")} / {group.label}
                </p>
              </div>

              <ul className="md:col-span-9">
                {group.services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <li
                      key={service.title}
                      className="border-b border-ink/10 last:border-b-0"
                    >
                      <SectionLink
                        to="/#contact"
                        className="group grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
                      >
                        <span className="flex items-start gap-4">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-ink/10 text-ink/65 transition-colors duration-200 group-hover:border-signal group-hover:text-signal">
                            <Icon
                              className="h-4 w-4"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </span>

                          <span>
                            <span className="block font-serif text-xl leading-tight text-ink transition-transform duration-200 group-hover:translate-x-1 md:text-2xl">
                              {service.title}
                            </span>
                            <span className="mt-1 block max-w-xl text-sm leading-6 text-ink/65">
                              {service.description}
                            </span>
                          </span>
                        </span>

                        <span className="ml-[3.25rem] flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink/60 transition-colors group-hover:text-signal sm:ml-0">
                          Discuss
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </SectionLink>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 max-w-xl text-sm leading-6 text-ink/60">
          Not sure what you need? Start with a free business consultation and
          we will point you in the right direction.
        </p>
      </div>
    </section>
  );
}
