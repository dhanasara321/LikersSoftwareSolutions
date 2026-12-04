import { useState, type ReactNode } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

import { SERVICE_OPTIONS } from "@/data/services";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { BraceMark } from "./BraceMark";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

const inputClass =
  "w-full rounded-none border-x-0 border-t-0 border-b border-ink/20 bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-ink/60 transition-colors focus:border-signal focus:outline-none focus:ring-0";

function Field({
  label,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-[9px] uppercase tracking-[0.18em] text-ink/60"
        >
          {label}
        </label>
        {optional && (
          <span className="text-[8px] uppercase tracking-[0.16em] text-ink/60">
            Optional
          </span>
        )}
      </div>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function ContactForm({ onReset }: { onReset: () => void }) {
  const [state, handleSubmit] = useForm(SITE.formspreeId);

  if (state.succeeded) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-ink/15 bg-ink/[0.02] p-8 md:p-10"
      >
        <BraceMark className="h-10 w-7 text-signal" />
        <h3 className="mt-5 font-serif text-3xl text-ink">Message received.</h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-ink/60">
          Thanks for reaching out. We will reply to your email within one
          working day.
        </p>
        <Button
          type="button"
          variant="secondary"
          size="md"
          className="mt-7"
          onClick={onReset}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-ink/15 pt-6">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input
        type="hidden"
        name="_subject"
        value="New project enquiry from likerssoftwaresolutions.com"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name">
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </Field>

        <Field label="Email" htmlFor="contact-email">
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className="mt-1 block text-xs text-destructive"
          />
        </Field>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Phone" htmlFor="contact-phone" optional>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            className={inputClass}
          />
        </Field>

        <Field label="What do you need?" htmlFor="contact-service">
          <div className="relative">
            <select
              id="contact-service"
              name="service"
              required
              defaultValue=""
              className={cn(inputClass, "appearance-none pr-8")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
              aria-hidden="true"
            />
          </div>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Message" htmlFor="contact-message">
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="A sentence or two about the project, timeline and budget range."
            className={cn(inputClass, "resize-none")}
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
            className="mt-1 block text-xs text-destructive"
          />
        </Field>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" loading={state.submitting} size="lg">
          Send message
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>

        <p className="max-w-xs text-[11px] leading-5 text-ink/60">
          We reply within one working day. Your details are used only to
          respond. Read our{" "}
          <Link
            to="/privacy"
            className="underline underline-offset-2 transition-colors hover:text-ink"
          >
            privacy policy
          </Link>
          .
        </p>
      </div>

      {state.errors && state.errors.getFormErrors().length > 0 && (
        <p
          role="alert"
          className="mt-5 border-l-2 border-destructive pl-3 text-sm leading-6 text-destructive"
        >
          The form could not be sent. Please email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline underline-offset-2"
          >
            {SITE.email}
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const [formKey, setFormKey] = useState(0);

  return (
    <section id="contact" className="section border-t border-ink/10">
      <div className="container-editorial">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink/60">
              Contact
            </p>

            <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Tell us what you&apos;re{" "}
              <em className="italic text-signal">building.</em>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-ink/60">
              A website, a web application, a course, or something you have not
              quite named yet. Tell us where you are and we will take it from
              there.
            </p>

            <ul className="mt-9 border-t border-ink/15">
              <li className="border-b border-ink/10">
                <a
                  href={SITE.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 py-4"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-ink/60">
                      Studio
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-ink/70 transition-colors group-hover:text-ink">
                      {SITE.address.line1}, {SITE.address.line2}
                      <br />
                      {SITE.address.city} – {SITE.address.postalCode}
                    </span>
                  </span>
                </a>
              </li>

              {SITE.phones.map((phone) => (
                <li key={phone.href} className="border-b border-ink/10">
                  <a href={phone.href} className="group flex gap-3 py-4">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[9px] uppercase tracking-[0.18em] text-ink/60">
                        Phone
                      </span>
                      <span className="mt-1 block text-sm text-ink/70 transition-colors group-hover:text-ink">
                        {phone.display}
                      </span>
                    </span>
                  </a>
                </li>
              ))}

              <li className="border-b border-ink/10">
                <a href={`mailto:${SITE.email}`} className="group flex gap-3 py-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-ink/60">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm text-ink/70 transition-colors group-hover:text-ink">
                      {SITE.email}
                    </span>
                  </span>
                </a>
              </li>

              <li className="border-b border-ink/10">
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 py-4"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-ink/60">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-sm text-ink/70 transition-colors group-hover:text-ink">
                      Chat with the studio
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {SITE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] uppercase tracking-[0.16em] text-ink/60 underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={0.05}>
            <ContactForm
              key={formKey}
              onReset={() => setFormKey((key) => key + 1)}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
