import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

import { ALL_SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { BraceMark } from "./BraceMark";
import { SectionLink } from "./SectionLink";

const socialIcons: Record<string, LucideIcon> = {
  Instagram,
  LinkedIn: Linkedin,
  Facebook,
  X: Twitter,
};

const siteLinks = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/work" },
  { label: "Courses", to: "/courses" },
  { label: "Studio", to: "/#studio" },
  { label: "Contact", to: "/#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="container-editorial">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex flex-col"
            >
              <span className="flex items-center gap-2">
                <BraceMark className="h-9 w-6 text-signal" />
                <span className="font-serif text-4xl leading-none tracking-tight">
                  Liker&apos;s
                </span>
                <BraceMark direction="right" className="h-9 w-6 text-signal" />
              </span>
              <span className="mt-2 pl-[34px] text-[9px] uppercase tracking-[0.3em] text-paper/60">
                Software Solutions
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-paper/60">
              Websites, web applications and digital products, built in
              Chennai. Plus hands-on software training for the people who will
              build the next ones.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {SITE.socials.map((social) => {
                const Icon = socialIcons[social.label];
                if (!Icon) return null;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${social.label}`}
                    className="inline-flex h-11 w-11 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer sitemap" className="md:col-span-2 md:col-start-7">
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              Sitemap
            </h2>
            <ul className="mt-5 space-y-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <SectionLink
                    to={link.to}
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="md:col-span-2">
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {ALL_SERVICES.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <SectionLink
                    to="/#services"
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {service.title}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-paper/65">
              <li>
                <a
                  href={SITE.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 transition-colors hover:text-paper"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  <span>
                    {SITE.address.line1}
                    <br />
                    {SITE.address.line2}
                    <br />
                    {SITE.address.city} – {SITE.address.postalCode}
                  </span>
                </a>
              </li>
              {SITE.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="flex items-center gap-3 transition-colors hover:text-paper"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3 break-all transition-colors hover:text-paper"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/15 py-6 text-[10px] uppercase tracking-[0.14em] text-paper/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}
          </p>

          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="transition-colors hover:text-paper">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-paper">
              Terms
            </Link>
            <Link to="/courses" className="transition-colors hover:text-paper">
              Courses
            </Link>
          </div>

          <p>Chennai, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
