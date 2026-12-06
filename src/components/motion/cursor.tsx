import { useEffect, useRef } from "react";

/**
 * Custom cursor (fine pointers only).
 *  - red dot that tracks the pointer exactly
 *  - silver ring that trails it with easing
 * Hover states, set with data attributes on any element:
 *  - links / buttons            → ring grows and inverts what's under it
 *  - data-cursor="view"         → big red disc with a label (data-cursor-label, default "View")
 *  - data-cursor="text"         → thin caret-like bar
 *  - data-cursor="hide"         → cursor fades out
 * Everything is transform/opacity on two fixed elements; no React re-renders.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    document.documentElement.classList.add("has-cursor");

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf: number | null = null;
    let visible = false;

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        dot.dataset.visible = ring.dataset.visible = "true";
      }
      if (raf === null) raf = requestAnimationFrame(loop);
    };

    const setMode = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const custom = el?.closest<HTMLElement>("[data-cursor]");
      let mode = "default";
      let text = "";
      if (custom) {
        mode = custom.dataset.cursor ?? "default";
        text = custom.dataset.cursorLabel ?? "View";
      } else if (el?.closest("input, textarea")) {
        mode = "text";
      } else if (el?.closest("a, button, [role='button'], label, select, summary")) {
        mode = "link";
      }
      ring.dataset.mode = mode;
      dot.dataset.mode = mode;
      label.textContent = mode === "view" ? text : "";
    };

    const onOver = (e: PointerEvent) => setMode(e.target);
    const onDown = () => (ring.dataset.down = "true");
    const onUp = () => (ring.dataset.down = "false");
    const onLeave = () => {
      visible = false;
      dot.dataset.visible = ring.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] hidden [@media(pointer:fine)]:block">
      {/* Trailing ring */}
      <div
        ref={ringRef}
        data-visible="false"
        data-mode="default"
        className="group/c fixed left-0 top-0 will-change-transform data-[visible=false]:opacity-0 transition-opacity duration-300"
      >
        <div
          className={[
            "absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center",
            "size-10 border border-white/50 transition-[width,height,background-color,border-color,opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "group-data-[mode=link]/c:size-16 group-data-[mode=link]/c:bg-white group-data-[mode=link]/c:border-transparent group-data-[mode=link]/c:mix-blend-difference",
            "group-data-[mode=view]/c:size-24 group-data-[mode=view]/c:bg-primary group-data-[mode=view]/c:border-transparent",
            "group-data-[mode=text]/c:h-8 group-data-[mode=text]/c:w-[3px] group-data-[mode=text]/c:rounded-sm group-data-[mode=text]/c:bg-primary group-data-[mode=text]/c:border-transparent",
            "group-data-[mode=hide]/c:opacity-0",
            "group-data-[down=true]/c:scale-75",
          ].join(" ")}
        >
          <span
            ref={labelRef}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-300 group-data-[mode=view]/c:opacity-100"
          />
        </div>
      </div>

      {/* Exact dot */}
      <div
        ref={dotRef}
        data-visible="false"
        data-mode="default"
        className="group/d fixed left-0 top-0 will-change-transform data-[visible=false]:opacity-0"
      >
        <div className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary transition-[opacity,transform] duration-300 group-data-[mode=link]/d:scale-0 group-data-[mode=view]/d:scale-0 group-data-[mode=text]/d:scale-0" />
      </div>
    </div>
  );
}
