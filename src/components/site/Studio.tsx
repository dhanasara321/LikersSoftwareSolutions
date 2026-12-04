import { CONFIRMED_CLAIMS } from "@/data/site";
import { PRINCIPLES, TEAM } from "@/data/team";
import { BraceMark } from "./BraceMark";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Studio() {
  return (
    <section id="studio" className="section border-t border-ink/10">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Studio"
          title={
            <>
              Small by <em className="italic text-signal">design.</em>
            </>
          }
          intro="We are a four-person studio in Chennai. You work directly with the people building your product — no account layers, no handoffs."
        />

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="max-w-sm text-[15px] leading-7 text-ink/60">
              We keep the team small so the work stays close. The same people
              scope, design, build and support what you use.
            </p>

            <ul className="mt-9 border-t border-ink/15">
              {PRINCIPLES.map((principle, index) => (
                <li
                  key={principle.title}
                  className="grid grid-cols-[2rem_1fr] gap-3 border-b border-ink/10 py-4"
                >
                  <span className="text-[10px] tracking-[0.18em] text-signal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl leading-tight text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ink/65">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {CONFIRMED_CLAIMS.map((claim) => (
                <span
                  key={claim}
                  className="flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-ink/60"
                >
                  <span className="h-1 w-1 bg-signal" />
                  {claim}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {TEAM.map((member, index) => (
                <Reveal key={member.name} delay={(index % 2) * 0.05}>
                  <article className="group">
                    <div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-ink/[0.04]">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={`${member.name}, ${member.role}`}
                          width={600}
                          height={750}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                        />
                      ) : (
                        <div className="relative flex h-full w-full items-center justify-center">
                          <BraceMark
                            className="absolute h-28 w-20 text-signal/15"
                            strokeWidth={1}
                          />
                          <span className="relative font-serif text-6xl text-ink/25">
                            {member.initials}
                          </span>
                        </div>
                      )}

                      {member.isPlaceholder && (
                        <span className="absolute left-3 top-3 bg-paper/90 px-2 py-1 text-[8px] uppercase tracking-[0.18em] text-ink/60">
                          Placeholder
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-xl leading-tight text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ink/60">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink/65">
                      {member.bio}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
