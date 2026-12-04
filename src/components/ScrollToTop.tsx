import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { ScrollTrigger } from "@/lib/gsap";
import { scrollTo } from "@/lib/scroll";

/**
 * Resets scroll on route changes and jumps to in-page anchors with the
 * fixed header offset.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hash) {
        scrollTo(hash, { offset: -96 });
      } else {
        scrollTo(0, { immediate: true });
      }

      ScrollTrigger.refresh();
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
