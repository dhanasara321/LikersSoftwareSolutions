import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

type ScrollOptions = {
  offset?: number;
  immediate?: boolean;
};

/**
 * Scrolls through Lenis when it is active, otherwise falls back to the
 * browser. Keeping this in one place means every link behaves the same.
 */
export function scrollTo(
  target: string | number,
  { offset = -88, immediate = false }: ScrollOptions = {},
) {
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, duration: 1.1 });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
    return;
  }

  const element = document.querySelector<HTMLElement>(target);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
}
