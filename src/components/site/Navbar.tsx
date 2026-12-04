import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "@/data/site";
import { Button } from "./Button";
import { BraceMark } from "./BraceMark";
import { SectionLink } from "./SectionLink";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex flex-col"
    >
      <span className="flex items-center gap-1.5">
        <BraceMark className="h-5 w-4 text-signal" />
        <span className="font-serif text-[1.5rem] leading-none tracking-tight text-ink">
          Liker&apos;s
        </span>
        <BraceMark direction="right" className="h-5 w-4 text-signal" />
      </span>
      <span className="mt-1 pl-[22px] text-[8px] uppercase tracking-[0.24em] text-ink/60">
        Software Solutions
      </span>
    </Link>
  );
}

function isActive(pathname: string, to: string) {
  if (to === "/work") {
    return pathname === "/work" || pathname.startsWith("/work/");
  }
  if (to === "/courses") return pathname === "/courses";
  return false;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpen.current = true;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const container = menuRef.current;
      if (!container) return;

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = container.contains(active);

      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled
            ? "border-ink/10 bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-editorial flex h-[76px] items-center justify-between gap-6">
          <Brand />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <SectionLink
                    to={item.to}
                    className={cn(
                      "relative text-[11px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-signal after:transition-all after:duration-200 hover:text-ink hover:after:w-full",
                      isActive(pathname, item.to)
                        ? "text-ink after:w-full"
                        : "text-ink/65",
                    )}
                    aria-current={
                      isActive(pathname, item.to) ? "page" : undefined
                    }
                  >
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <Button asChild size="sm">
              <SectionLink to="/#contact">
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SectionLink>
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[80] flex flex-col bg-paper lg:hidden"
        >
          <div className="container-editorial flex h-[76px] shrink-0 items-center justify-between border-b border-ink/10">
            <Brand onClick={() => setOpen(false)} />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="container-editorial flex flex-1 flex-col justify-center overflow-y-auto py-8"
          >
            <ul className="border-y border-ink/10">
              {NAV_LINKS.map((item, index) => (
                <li key={item.label} className="border-b border-ink/10 last:border-b-0">
                  <SectionLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="group flex min-h-[64px] items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] tracking-[0.18em] text-ink/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[2rem] leading-none text-ink transition-colors group-hover:text-signal">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-ink/25 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                      aria-hidden="true"
                    />
                  </SectionLink>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button asChild size="lg" className="w-full">
                <SectionLink to="/#contact" onClick={() => setOpen(false)}>
                  Start a project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </SectionLink>
              </Button>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-ink/60">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-[44px] items-center hover:text-ink"
                >
                  {SITE.email}
                </a>
                <a
                  href={SITE.phones[0].href}
                  className="inline-flex min-h-[44px] items-center hover:text-ink"
                >
                  {SITE.phones[0].display}
                </a>
              </div>
            </div>
          </nav>

          <div className="container-editorial flex shrink-0 items-center justify-between border-t border-ink/10 py-4 text-[9px] uppercase tracking-[0.18em] text-ink/60">
            <span>Chennai, India</span>
            <span>Liker&apos;s Software Solutions</span>
          </div>
        </div>
      )}
    </>
  );
}
