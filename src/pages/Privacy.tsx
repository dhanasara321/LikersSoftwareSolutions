import { PageShell } from "@/components/site/PageShell";
import { SITE } from "@/data/site";
import { useSeo } from "@/lib/seo";

export default function Privacy() {
  useSeo({
    title: "Privacy policy — Liker's Software Solutions",
    description:
      "How Liker's Software Solutions handles the information you send through this website.",
    path: "/privacy",
  });

  return (
    <PageShell>
      <div className="container-editorial pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
            Legal
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.02em] text-ink">
            Privacy policy
          </h1>
          <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-ink/60">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-9 text-[15px] leading-7 text-ink/65">
            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Who we are
              </h2>
              <p className="mt-3">
                This website is operated by {SITE.name}, a software studio
                based in Chennai, Tamil Nadu, India. You can reach us at{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-ink underline underline-offset-2"
                >
                  {SITE.email}
                </a>{" "}
                or on{" "}
                <a href={SITE.phones[0].href} className="text-ink underline underline-offset-2">
                  {SITE.phones[0].display}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                What we collect
              </h2>
              <p className="mt-3">
                When you use the contact form, we receive the name, email
                address, phone number, service selection and message you
                submit. We do not ask for payment details or create accounts on
                this site.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                How we use it
              </h2>
              <p className="mt-3">
                We use your details to reply to your enquiry, discuss a project
                or course, and provide the service you ask for. We do not sell
                your personal information.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Cookies and analytics
              </h2>
              <p className="mt-3">
                This site does not use advertising cookies or third-party
                analytics. The contact form is processed by Formspree, which may
                set technical cookies needed to handle the submission.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Third-party services
              </h2>
              <p className="mt-3">
                We use Formspree to receive form submissions and Netlify to host
                this site. Links to Google Maps and WhatsApp take you to
                external services with their own privacy policies. We share only
                the information needed for those services to work.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>
                  <a
                    href="https://formspree.io/legal/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-2"
                  >
                    Formspree privacy policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.netlify.com/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-2"
                  >
                    Netlify privacy policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-2"
                  >
                    Google privacy policy
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                How long we keep it
              </h2>
              <p className="mt-3">
                We keep enquiry emails for as long as needed to respond and
                maintain a record of the conversation. You can ask us to delete
                your enquiry at any time.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Your choices
              </h2>
              <p className="mt-3">
                You can ask us what information we hold about you, request a
                correction, or ask us to delete it. Email{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-ink underline underline-offset-2"
                >
                  {SITE.email}
                </a>{" "}
                and we will respond within a reasonable time.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Changes
              </h2>
              <p className="mt-3">
                If this policy changes, the updated version will be posted on
                this page with a new date.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight text-ink">
                Contact
              </h2>
              <p className="mt-3">
                {SITE.name}
                <br />
                {SITE.address.line1}, {SITE.address.line2}
                <br />
                {SITE.address.city} – {SITE.address.postalCode}
                <br />
                {SITE.email}
              </p>
            </section>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
