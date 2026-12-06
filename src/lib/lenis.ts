import type Lenis from "lenis";

/** Single shared Lenis instance (null on reduced-motion or before mount). */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

export const HEADER_OFFSET = -72;

/** Smooth-scroll to a "#id" (or the top with "#top"), falling back to native scrolling. */
export function scrollToHash(hash: string) {
  if (hash === "#top" || hash === "#") {
    if (instance) instance.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}
