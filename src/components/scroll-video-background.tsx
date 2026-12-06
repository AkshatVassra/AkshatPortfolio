import { useEffect, useRef } from "react";

/**
 * Scroll-scrubbed background built from pre-extracted WebP frames.
 *
 * Seeking an MP4 on scroll is janky (that clip had a single keyframe), so
 * frames are drawn onto a canvas instead. Phones and Save-Data users get a
 * half-resolution, half-framerate set (~1.2 MB instead of ~3.8 MB).
 * Frames start loading only after the page is interactive, so they never
 * compete with first paint.
 */
const SETS = {
  lg: { dir: "/frames/lg", count: 216, w: 1280, h: 720, start: 43 },
  sm: { dir: "/frames/sm", count: 108, w: 854, h: 480, start: 21 },
} as const;
const EASE = 0.2; // Lenis already smooths the scroll; this only bridges frame steps
const DIM_ZONE = 0.12; // the scene darkens over the first 12% of the page for text legibility
const CONCURRENCY = 6;

const src = (dir: string, i: number) => `${dir}/${String(i + 1).padStart(3, "0")}.webp`;

export function ScrollVideoBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dim = dimRef.current;
    if (!canvas || !dim) return;

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const small = window.matchMedia("(max-width: 767px)").matches || conn?.saveData === true;
    const set = small ? SETS.sm : SETS.lg;
    canvas.width = set.w;
    canvas.height = set.h;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: HTMLImageElement[] = new Array(set.count);
    const ready = new Uint8Array(set.count);
    let disposed = false;

    let maxScroll = 1;
    let target = set.start;
    let current = set.start;
    let drawn = -1;
    let lastDim = -1;
    let raf: number | null = null;
    let lastTs = 0;

    const nearestReady = (i: number) => {
      if (ready[i]) return i;
      for (let d = 1; d < set.count; d++) {
        if (i - d >= 0 && ready[i - d]) return i - d;
        if (i + d < set.count && ready[i + d]) return i + d;
      }
      return -1;
    };

    const draw = (i: number) => {
      const idx = nearestReady(i);
      if (idx < 0 || idx === drawn) return;
      ctx.drawImage(frames[idx], 0, 0, set.w, set.h);
      drawn = idx;
      canvas.dataset.ready = "true";
    };

    const readScroll = () => {
      const p = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      target = set.start + p * (set.count - 1 - set.start);
      const d = Math.round(Math.min(p / DIM_ZONE, 1) * 100) / 100;
      if (d !== lastDim) {
        lastDim = d;
        dim.style.opacity = String(d);
      }
    };

    const tick = (ts: number) => {
      raf = null;
      const dt = lastTs ? Math.min(ts - lastTs, 64) : 16.67;
      lastTs = ts;
      readScroll();
      const diff = target - current;
      if (reduceMotion || Math.abs(diff) < 0.05) current = target;
      else current += diff * (1 - Math.pow(1 - EASE, dt / 16.67));
      draw(Math.round(current));
      if (current !== target) raf = requestAnimationFrame(tick);
      else lastTs = 0;
    };

    const kick = () => {
      if (raf === null && !disposed) raf = requestAnimationFrame(tick);
    };
    const measure = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      kick();
    };

    // Load order: start frame, then outward from it.
    const order: number[] = [set.start];
    for (let d = 1; d < set.count; d++) {
      if (set.start + d < set.count) order.push(set.start + d);
      if (set.start - d >= 0) order.push(set.start - d);
    }
    let cursor = 0;
    const loadNext = () => {
      if (disposed || cursor >= order.length) return;
      const i = order[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.src = src(set.dir, i);
      frames[i] = img;
      img
        .decode()
        .catch(() => undefined)
        .then(() => {
          if (disposed) return;
          if (img.naturalWidth) {
            ready[i] = 1;
            drawn = -1; // a closer frame may have arrived
            kick();
          }
          loadNext();
        });
    };
    const startLoading = () => {
      for (let k = 0; k < CONCURRENCY; k++) loadNext();
    };
    // first frame right away (it's the hero backdrop), the rest once the browser is idle
    loadNext();
    const idle =
      (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback ??
      ((cb: () => void) => window.setTimeout(cb, 400));
    const startWhenIdle = () => idle(startLoading, { timeout: 2000 });
    if (document.readyState === "complete") startWhenIdle();
    else window.addEventListener("load", startWhenIdle, { once: true });

    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    measure();

    return () => {
      disposed = true;
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", startWhenIdle);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-ink" aria-hidden="true">
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
      />
      {/* Cinematic grade: base dim, left-to-right falloff, bottom fade, red edge glow */}
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.11_0_0/0.85)_0%,oklch(0.11_0_0/0.35)_45%,oklch(0.11_0_0/0.15)_70%,oklch(0.11_0_0/0.55)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_0%_100%,oklch(0.62_0.25_28/0.22),transparent_70%)]" />
      {/* Darkens as you leave the hero so long-form sections stay readable */}
      <div ref={dimRef} className="absolute inset-0 bg-ink/60 opacity-0 will-change-[opacity]" />
    </div>
  );
}
