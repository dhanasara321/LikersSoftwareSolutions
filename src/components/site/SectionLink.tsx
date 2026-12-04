import type { ComponentProps, MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";

import { scrollTo } from "@/lib/scroll";

type SectionLinkProps = ComponentProps<typeof Link> & {
  to: string;
};

/**
 * A router link that smooth-scrolls when the target is a section on the
 * current page, and navigates normally when it is not.
 */
export function SectionLink({ to, onClick, ...props }: SectionLinkProps) {
  const { pathname } = useLocation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) return;

    if (to.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      const hash = to.slice(1);
      scrollTo(hash, { offset: -88 });
      window.history.replaceState(null, "", to);
    }
  };

  return <Link to={to} onClick={handleClick} {...props} />;
}
