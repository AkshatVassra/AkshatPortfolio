import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ClipReveal, SplitText } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/site/primitives";

const projects = [
  {
    title: "Pulse Cycle",
    subtitle: "Phygital e-waste management ecosystem (UAE)",
    description:
      "Pulse Vault smart recycling kiosks, a mobile app and a Tech Butler doorstep pickup service — with secure data destruction, transparent disposal, sustainability certificates and rewards that push the circular economy forward.",
    skills: ["React Native", "IoT", "Sustainability", "Mobile App", "Circular Economy"],
    link: "https://pulse-cycle-app.vercel.app/",
    featured: true,
    year: "2024",
  },
  {
    title: "FRA Digital Integration & DSS",
    subtitle: "AI-powered geospatial decision support system",
    description:
      "A WebGIS decision support system for real-time monitoring of Forest Rights Act implementation across Indian states — geospatial layers, ML classification models and interactive dashboards for policymakers.",
    skills: ["React.js", "Python", "WebGIS", "Leaflet.js", "Machine Learning"],
    link: "https://forestt-act-project.vercel.app/",
    featured: true,
    year: "2024",
  },
  {
    title: "POWERGRID Cost & Timeline Predictor",
    subtitle: "AI project-risk dashboard · SIH 2025",
    description:
      "A dashboard prototype predicting cost overruns and timeline delays in large-scale power transmission projects using regression and anomaly detection, with predictions visualised for stakeholder reporting.",
    skills: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Data Viz"],
    link: "https://powergridcostcp.vercel.app/",
    featured: true,
    year: "2025",
  },
  {
    title: "Strategic Interview Portal",
    subtitle: "Web-based applicant selector · SIH 2024",
    description:
      "A full-stack platform for simulating and managing applicant selection — automated scoring, role-based access control and real-time candidate tracking with objective assessment metrics.",
    skills: ["MERN Stack", "REST APIs", "MongoDB", "Node.js", "React"],
    link: "https://ai-interview-portal-orpin.vercel.app",
    featured: false,
    year: "2024",
  },
  {
    title: "Impression Plus",
    subtitle: "Custom textile printing studio · Est. 2007",
    description:
      "A cinematic, conversion-focused website for a custom printing studio: lanyards, wristbands, fabrics, belts, laces and banners printed in bulk with pan-India delivery. Includes an animated product showcase, a walkthrough of the printing process and instant WhatsApp quotes.",
    skills: ["React", "Framer Motion", "GSAP", "UI/UX", "Responsive"],
    link: "https://www.impressionplusindia.com/",
    featured: true,
    year: "2026",
  },
];

type Project = (typeof projects)[number];

function useIsDesktop() {
  const [is, setIs] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setIs(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return is;
}

/** Decorative visual per project: grid, orbit rings, outlined index, glow and domain chip. No images to load. */
function ProjectVisual({ index, link }: { index: number; link: string }) {
  const glow = ["25% 75%", "75% 25%", "70% 70%", "30% 30%", "50% 80%"][index % 5];
  const domain = link.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="@container relative isolate aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink md:aspect-auto md:h-full">
      <div
        className="absolute inset-0 -z-10 opacity-70 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110"
        style={{ background: `radial-gradient(55% 60% at ${glow}, oklch(0.62 0.25 28 / 0.5), transparent 70%)` }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      {/* orbit rings */}
      <div className="absolute right-[-12cqw] top-[-14cqw] -z-10 size-[72cqw] rounded-full border border-white/10" />
      <div className="absolute right-[-4cqw] top-[-6cqw] -z-10 size-[56cqw] rounded-full border border-dashed border-primary/35" />
      <div className="absolute right-[6cqw] top-[4cqw] -z-10 size-[36cqw] rounded-full border border-white/[0.07] bg-[radial-gradient(circle_at_30%_30%,oklch(1_0_0/0.08),transparent_60%)] transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110" />

      <span className="absolute bottom-[-0.12em] left-[0.04em] select-none font-display text-[44cqw] font-bold leading-[0.8] tracking-[-0.08em] text-outline transition-[-webkit-text-stroke-color] duration-700 group-hover:[-webkit-text-stroke-color:oklch(0.62_0.25_28)]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-ink/90 px-3 py-1.5 sm:left-5 sm:top-5">
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-primary" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
        </span>
        <span className="max-w-[46cqw] truncate font-mono text-[11px] text-foreground/80">{domain}</span>
      </div>
      <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-ink/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/70 sm:bottom-5 sm:right-5">
        <span className="size-1.5 rounded-full bg-primary" />
        Live
      </span>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  desktop,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  desktop: boolean;
}) {
  // stacked-cards: earlier cards shrink and dim as later ones slide over them
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(start + 1 / total, 1)], [0, index === total - 1 ? 0 : 0.5]);

  return (
    <div
      className="md:sticky"
      style={desktop ? { top: `calc(6.5rem + ${index * 1.4}rem)` } : undefined}
    >
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="view"
        data-cursor-label="Visit"
        style={desktop ? { scale } : undefined}
        className="group relative grid origin-top gap-6 will-change-transform [backface-visibility:hidden] [contain:layout_paint] md:min-h-[min(74vh,700px)] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(160deg,oklch(0.19_0.003_286),oklch(0.13_0.002_286))] p-4 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.8)] sm:p-6 md:grid-cols-12 md:gap-10 md:p-8"
      >
        <div className="flex flex-col p-2 sm:p-3 md:col-span-6 md:py-4 lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow">{project.year}</span>
            {project.featured && (
              <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                Featured
              </span>
            )}
            <span className="eyebrow ml-auto">
              0{index + 1} / 0{total}
            </span>
          </div>

          <h3 className="mt-6 font-display text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] md:mt-10">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_2px]">
              {project.title}
            </span>
          </h3>
          <p className="mt-3 text-sm font-medium text-primary sm:text-base">{project.subtitle}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground md:text-base">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/80">
                {s}
              </li>
            ))}
          </ul>

          <span className="mt-8 inline-flex items-center gap-2 self-start text-sm font-medium md:mt-auto md:pt-8">
            <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
            View live project
          </span>
        </div>

        <div className="md:col-span-6 lg:col-span-7">
          <ProjectVisual index={index} link={project.link} />
        </div>

        {desktop && (
          <motion.span aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink will-change-[opacity]" />
        )}
      </motion.a>
    </div>
  );
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="02" title="Selected Work" />

        <div className="mt-12 flex flex-col justify-between gap-8 md:mt-20 md:flex-row md:items-end">
          <SplitText
            as="h2"
            className="max-w-[14ch] font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.05em]"
            parts={[{ text: "Transforming ideas into", className: "text-silver" }, { text: "digital reality", className: "text-primary" }]}
          />
          <ClipReveal from="left" className="max-w-sm">
            <p className="text-base leading-relaxed text-muted-foreground">
              Full-stack development, AI/ML and strategic problem-solving — from concept to scalable production.
            </p>
          </ClipReveal>
        </div>

        <div ref={listRef} className="mt-14 flex flex-col gap-6 md:mt-24 md:gap-[12vh]">
          {projects.map((p, i) => (
            <ClipReveal key={p.title} className="md:contents">
              <ProjectCard project={p} index={i} total={projects.length} progress={scrollYProgress} desktop={desktop} />
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
