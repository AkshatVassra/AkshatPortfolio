import { motion } from "framer-motion";
import { CountUp, Reveal, ScrollText, SplitText, Stagger, fadeUpChild } from "@/components/motion/reveal";
import { PillLink, SectionLabel } from "@/components/site/primitives";
import { scrollToHash } from "@/lib/lenis";

const STATS = [
  { to: 5, suffix: "+", label: "Major projects delivered" },
  { to: 10, suffix: "+", label: "Technologies mastered" },
  { to: 2024, suffix: "", label: "Started the full-stack journey" },
  { to: null, suffix: "∞", label: "Potential for growth" },
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="01" title="About" />

        <ScrollText
          className="mt-12 max-w-[22ch] font-display text-[clamp(2rem,6.2vw,5.6rem)] font-medium leading-[1.02] tracking-[-0.04em] md:mt-20"
          text="Full stack engineer building scalable products where robust engineering meets design that feels alive."
        />

        <div className="mt-16 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SplitText
              as="h2"
              className="font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl"
              parts={["Focused on building", { text: "scalable solutions.", className: "text-primary" }]}
            />
          </div>

          <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg md:col-span-6 md:col-start-7">
            <Reveal>
              <p>
                I&apos;m a passionate Full Stack Engineer and AI/ML enthusiast focused on building scalable web
                applications, AI-powered platforms and production-ready digital products. My expertise spans modern
                frontend frameworks, robust backend architectures, cloud deployment and intelligent ML systems.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Currently working on geospatial intelligence systems, AI-powered dashboards and automated recruitment
                platforms — combining technical depth with creative problem-solving to deliver impactful solutions.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="pt-4">
              <PillLink
                href="#contact"
                variant="light"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#contact");
                }}
              >
                Let&apos;s work together
              </PillLink>
            </Reveal>
          </div>
        </div>

        <Stagger className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:mt-32 lg:grid-cols-4">
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUpChild}
              className="group relative isolate overflow-hidden bg-ink/80 p-6 sm:p-8 md:p-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-primary transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
              />
              <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-silver transition-[color] duration-500 group-hover:[-webkit-text-fill-color:white] sm:text-6xl md:text-7xl">
                {s.to === null ? s.suffix : <CountUp to={s.to} suffix={s.suffix} />}
              </p>
              <p className="mt-6 max-w-[16ch] text-sm text-muted-foreground transition-colors duration-500 group-hover:text-white/85">
                {s.label}
              </p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
