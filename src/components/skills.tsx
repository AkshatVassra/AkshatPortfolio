import { motion } from "framer-motion";
import { Reveal, SplitText, Stagger, fadeUpChild } from "@/components/motion/reveal";
import { PillLink, SectionLabel } from "@/components/site/primitives";
import { scrollToHash } from "@/lib/lenis";

const CATEGORIES = [
  { category: "Languages", skills: ["Python", "Java", "C++", "C", "C#", "R", "JavaScript"] },
  {
    category: "Web Development",
    skills: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "JavaScript ES6+", "MongoDB", "MERN Stack", "FastAPI"],
  },
  {
    category: "AI/ML & Data Science",
    skills: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Visual Studio", "Vercel", "Postman", "WebGIS", "Leaflet.js"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="04" title="Skills" />
        <div className="mt-12 flex flex-col justify-between gap-6 md:mt-20 md:flex-row md:items-end">
          <SplitText
            as="h2"
            className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.05em]"
            parts={[{ text: "Technical", className: "text-silver" }, { text: "expertise", className: "text-primary" }]}
          />
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            A comprehensive toolkit spanning languages, the web, data and the tools that ship it.
          </p>
        </div>

        <Stagger stagger={0.1} className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 md:mt-24 xl:grid-cols-4">
          {CATEGORIES.map((c, ci) => (
            <motion.div key={c.category} variants={fadeUpChild} className="bg-ink/85 p-6 sm:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{c.category}</h3>
                <span className="font-mono text-xs text-primary">0{ci + 1}</span>
              </div>
              <ul className="mt-8 border-t border-white/10">
                {c.skills.map((s) => (
                  <li key={s} className="group border-b border-white/[0.07]">
                    <span className="flex items-center gap-3 py-3 text-[15px] text-foreground/75 transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-white">
                      <span className="h-px w-0 bg-primary transition-[width] duration-500 ease-out-expo group-hover:w-5" />
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/25 bg-[linear-gradient(120deg,oklch(0.62_0.25_28/0.14),transparent_60%)] p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
            Want to know more about my experience?
          </p>
          <PillLink
            href="#contact"
            variant="red"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash("#contact");
            }}
          >
            Let&apos;s collaborate
          </PillLink>
        </Reveal>
      </div>
    </section>
  );
}
