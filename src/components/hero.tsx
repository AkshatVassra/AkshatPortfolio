import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/components/motion/reveal";
import { PillLink } from "@/components/site/primitives";
import { scrollToHash } from "@/lib/lenis";

const ROLES = ["Full Stack Engineer", "Software Developer", "Game Developer", "AI/ML Enthusiast"];

const STATS = [
  { label: "Projects", value: "10+" },
  { label: "CGPA", value: "8.2" },
  { label: "Hackathons", value: "SIH ×2" },
  { label: "Status", value: "Open" },
];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ROLES.length), 2600);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[i]}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="col-start-1 row-start-1 whitespace-nowrap text-primary"
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{ROLES.join(", ")}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-28 sm:px-8 md:px-10 md:pb-12">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="fade-up mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:mb-8" style={d(0.35)}>
          <p className="eyebrow flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            Full Stack · Software · Game Dev · AI/ML
          </p>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash("#about");
            }}
            className="eyebrow group hidden items-center gap-3 hover:!text-white sm:flex"
          >
            Scroll to explore
            <span className="relative block h-8 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-primary" />
            </span>
          </a>
        </div>

        <h1 className="font-display text-[clamp(3.75rem,21vw,17rem)] md:text-[clamp(3.75rem,17vw,17rem)] font-semibold uppercase leading-[0.84] tracking-[-0.055em]">
          <span className="mask">
            <span className="rise text-silver">Akshat</span>
          </span>
          <span className="mask md:pl-[14vw]">
            <span className="rise" style={d(0.08)}>
              <span className="text-silver">Vassra</span>
              <span className="text-primary">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end md:gap-10">
          <div className="fade-up md:col-span-6 lg:col-span-5" style={d(0.3)}>
            <p className="font-display text-xl font-medium tracking-tight sm:text-2xl md:text-[1.7rem]">
              I&apos;m a <RoleRotator />
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              A technology enthusiast skilled in Java, C++, JavaScript, full-stack development and AI-driven
              applications — committed to building impactful software and constantly expanding my craft through
              innovative projects.
            </p>
          </div>

          <div className="flex flex-col gap-8 md:col-span-6 md:items-end lg:col-span-7">
            <div className="fade-up flex flex-wrap gap-3" style={d(0.42)}>
              <PillLink
                href="#work"
                variant="red"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#work");
                }}
              >
                View my work
              </PillLink>
              <PillLink
                href="#contact"
                variant="ghost"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#contact");
                }}
              >
                Get in touch
              </PillLink>
            </div>

            <dl className="fade-up grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4 md:max-w-xl" style={d(0.52)}>
              {STATS.map((s) => (
                <div key={s.label} className="group bg-ink/70 px-4 py-4 backdrop-blur-sm transition-colors duration-500 hover:bg-primary">
                  <dt className="eyebrow !text-[0.62rem] group-hover:!text-white/80">{s.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold tracking-tight text-silver group-hover:text-white group-hover:[-webkit-text-fill-color:white]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
