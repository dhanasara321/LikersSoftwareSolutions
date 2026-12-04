import { PageShell } from "@/components/site/PageShell";
import { SITE } from "@/data/site";
import { useSeo } from "@/lib/seo";

export default function Terms() {
  useSeo({
    title: "Website terms — Liker's Software Solutions",
    description:
      "The terms that apply when you use the Liker's Software Solutions website.",
    path: "/terms",
  });

  return (
    <PageShell>
      <div className="container-editorial pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
            Legal
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.02em] text-ink">
            Website terms
          </h1>
          <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-ink/60">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-9 text-[15px] leading-7 text-ink/65">
            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Using this site
              </h2>
              <p className="mt-3">
                This website is provided by {SITE.name}. By using it, you agree
                to use it lawfully and not to interfere with its operation,
                security or availability.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Services and proposals
              </h2>
              <p className="mt-3">
                Information on this site is for general enquiry. A project or
                course only begins once we have agreed the scope, schedule and
                commercial terms in writing.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Intellectual property
              </h2>
              <p className="mt-3">
                The text, design, code and brand elements of this site belong to{" "}
                {SITE.name} unless stated otherwise. You may view and share
                pages for normal reference, but you may not copy or reuse the
                site as a whole without permission.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Sample projects
              </h2>
              <p className="mt-3">
                Projects marked “Sample” are illustrative entries, not
                completed client engagements. Replace them with real case
                studies before relying on them.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Third-party links
              </h2>
              <p className="mt-3">
                This site links to external services such as Google Maps,
                WhatsApp and Formspree. We do not control those services and
                are not responsible for their content or terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                No warranty
              </h2>
              <p className="mt-3">
                The site is provided as it is. We work to keep it accurate and
                available, but we do not promise that it will always be
                uninterrupted or error-free.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Limitation of liability
              </h2>
              <p className="mt-3">
                To the extent allowed by law, {SITE.name} is not liable for
                indirect or consequential loss arising from use of this website.
                Nothing here limits liability that cannot legally be limited.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Governing law
              </h2>
              <p className="mt-3">
                These terms are governed by the laws of India, with the courts
                of Chennai, Tamil Nadu having jurisdiction.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Contact
              </h2>
              <p className="mt-3">
                Questions about these terms can be sent to{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-ink underline underline-offset-2"
                >
                  {SITE.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
