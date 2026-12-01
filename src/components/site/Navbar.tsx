import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import { Link, useLocation } from "react-router-dom";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  {href: "/Portfolio", label: "Portfolio" },
  { href: "/courses", label: "Courses" },
 
  { href: "/#why", label: "Why Us" },
  { href: "/#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-base",
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-elegant border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="container flex h-16 md:h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-10 w-10 overflow-hidden rounded-xl shadow-glow bg-white flex items-center justify-center">
            <img
              src={logo}
              alt="Liker's Software Solution"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="leading-tight">
            <div
              className={cn(
                "font-display font-bold text-base md:text-lg",
                scrolled ? "text-foreground" : "text-primary-foreground"
              )}
            >
              Liker's
            </div>

            <div
              className={cn(
                "text-[10px] md:text-xs uppercase tracking-wider",
                scrolled
                  ? "text-muted-foreground"
                  : "text-primary-foreground/70"
              )}
            >
              Software Solutions
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              {l.href.startsWith("/#") ? (
                isHome ? (
                  <a
                    href={l.href.substring(1)}
                    className={cn(
                      "text-sm font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full",
                      scrolled
                        ? "text-foreground hover:text-primary"
                        : "text-primary-foreground/90 hover:text-primary-foreground"
                    )}
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    to={l.href}
                    className={cn(
                      "text-sm font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full",
                      scrolled
                        ? "text-foreground hover:text-primary"
                        : "text-primary-foreground/90 hover:text-primary-foreground"
                    )}
                  >
                    {l.label}
                  </Link>
                )
              ) : (
                <Link
                  to={l.href}
                  className={cn(
                    "text-sm font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full",
                    scrolled
                      ? "text-foreground hover:text-primary"
                      : "text-primary-foreground/90 hover:text-primary-foreground"
                  )}
                >
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Quote Button */}
        <div className="hidden lg:block">
          {isHome ? (
            <Button asChild variant="hero" size="sm">
              <a href="#contact">Get a Quote</a>
            </Button>
          ) : (
            <Button asChild variant="hero" size="sm">
              <Link to="/#contact">Get a Quote</Link>
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "lg:hidden p-2 rounded-md",
            scrolled ? "text-foreground" : "text-primary-foreground"
          )}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border">
          <ul className="container py-4 space-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-md hover:bg-secondary"
                >
                  {l.label}
                </Link>
              </li>
            ))}

            <li>
              <Button asChild className="w-full mt-3">
                <Link to="/#contact" onClick={() => setOpen(false)}>
                  Get a Quote
                </Link>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};