import { useEffect } from "react";
import Lenis from "lenis";
import { HEADER_OFFSET, setLenis } from "@/lib/lenis";

/**
 * Lenis smooth scrolling for wheel/trackpad. Touch devices keep native
 * momentum scrolling (syncTouch off), which is smoother and cheaper on phones.
 * Anchor links (#id) are intercepted and eased.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: { offset: HEADER_OFFSET, duration: 1.4 },
    });
    setLenis(lenis);

    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
