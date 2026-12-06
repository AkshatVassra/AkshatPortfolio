import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shuffle } from "lucide-react";
import { EASE, SplitText, Stagger, fadeUpChild } from "@/components/motion/reveal";
import { RollText, SectionLabel } from "@/components/site/primitives";

type Tech = { name: string; category: string; vibe: string; power: number };

const STACK: Tech[] = [
  { name: "React", category: "Frontend", vibe: "Component chaos, beautifully tamed.", power: 96 },
  { name: "TypeScript", category: "Language", vibe: "Catches bugs before you ship them.", power: 94 },
  { name: "Node.js", category: "Backend", vibe: "JavaScript on both ends — no mercy.", power: 92 },
  { name: "Python", category: "Language", vibe: "ML pipelines and scripts in one breath.", power: 95 },
  { name: "MongoDB", category: "Database", vibe: "Documents flex harder than JSON.", power: 88 },
  { name: "TensorFlow", category: "AI / ML", vibe: "Neurons go brrr — responsibly.", power: 90 },
  { name: "Docker", category: "DevOps", vibe: "“Works on my machine” → works everywhere.", power: 87 },
  { name: "Git", category: "Tools", vibe: "Time travel for code. Use wisely.", power: 99 },
  { name: "Tailwind", category: "Frontend", vibe: "Utility classes, infinite power.", power: 91 },
  { name: "Framer Motion", category: "Motion", vibe: "Butter-smooth UI animation.", power: 89 },
];

const COMBOS: Record<string, string> = {
  "Node.js+React+TypeScript": "Full-stack express lane — ship features, not excuses.",
  "MongoDB+Python+TensorFlow": "AI data pipeline unlocked — models meet real storage.",
  "Framer Motion+React+Tailwind": "Frontend cinema mode — pixels with personality.",
  "Docker+Git+Node.js": "Deploy-ready dev loop — commit, containerise, conquer.",
  "MongoDB+Python+React": "Data-to-dashboard speedrun — backend brains, frontend face.",
};

function comboText(t: Tech[]) {
  const key = t.map((x) => x.name).sort().join("+");
  if (COMBOS[key]) return COMBOS[key];
  if (new Set(t.map((x) => x.category)).size === 3)
    return `Triple threat: ${t.map((x) => x.name).join(" + ")} — cross-domain synergy engaged.`;
  return `${t[0].name} × ${t[1].name} × ${t[2].name} — experimental stack, dangerously effective.`;
}

function pick3() {
  const copy = [...STACK];
  const out: Tech[] = [];
  while (out.length < 3) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  return out;
}

function MarqueeRow({ reverse, outline }: { reverse?: boolean; outline?: boolean }) {
  const items = [...STACK, ...STACK];
  return (
    <div className="marquee-wrap overflow-hidden py-1">
      <div className="marquee" data-reverse={reverse ? "" : undefined} style={{ ["--marquee-duration" as string]: reverse ? "55s" : "45s" }}>
        {items.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center" aria-hidden={i >= STACK.length ? "true" : undefined}>
            <span
              className={`px-5 font-display font-semibold uppercase leading-[1] tracking-[-0.05em] transition-colors duration-500 md:px-8 ${
                outline
                  ? "text-[clamp(3rem,9vw,8.5rem)] text-outline hover:text-primary hover:[-webkit-text-stroke-color:transparent]"
                  : "text-[clamp(2rem,5vw,4.5rem)] text-silver"
              }`}
            >
              {t.name}
            </span>
            <span className="text-primary text-2xl md:text-4xl" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  const [active, setActive] = useState<Tech>(STACK[0]);
  const [combo, setCombo] = useState<Tech[] | null>(null);
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    setSpinning(true);
    setCombo(null);
    window.setTimeout(() => {
      const p = pick3();
      setCombo(p);
      setActive(p[0]);
      setSpinning(false);
    }, 650);
  };

  return (
    <section id="stack" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-10">
        <SectionLabel index="03" title="Tech Arsenal" />
        <div className="mt-12 flex flex-col justify-between gap-6 md:mt-20 md:flex-row md:items-end">
          <SplitText
            as="h2"
            className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.05em]"
            parts={[{ text: "Stack", className: "text-silver" }, { text: "playground", className: "text-primary" }]}
          />
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Hover a tool to inspect it, or spin for a random power combo — great devs know their stack and have fun
            with it.
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-2 border-y border-white/10 py-6 md:mt-20 md:py-10">
        <MarqueeRow outline />
        <MarqueeRow reverse />
      </div>

      <div className="mx-auto mt-16 grid max-w-[1600px] gap-10 px-5 sm:px-8 md:mt-24 md:px-10 lg:grid-cols-12">
        <Stagger as="ul" stagger={0.05} className="border-t border-white/10 lg:col-span-7">
          {STACK.map((t, i) => {
            const isActive = active.name === t.name;
            return (
              <motion.li key={t.name} variants={fadeUpChild} className="border-b border-white/10">
                <button
                  type="button"
                  onMouseEnter={() => setActive(t)}
                  onFocus={() => setActive(t)}
                  onClick={() => setActive(t)}
                  aria-pressed={isActive}
                  className="group relative isolate flex w-full items-center gap-4 overflow-hidden px-2 py-4 text-left sm:gap-6 sm:px-4 md:py-5"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 origin-left bg-primary transition-transform duration-700 ease-out-expo ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <span className={`w-8 font-mono text-xs ${isActive ? "text-white/80" : "text-muted-foreground"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">{t.name}</span>
                  <span className={`hidden font-mono text-[11px] uppercase tracking-[0.18em] sm:block ${isActive ? "text-white/80" : "text-muted-foreground"}`}>
                    {t.category}
                  </span>
                  <span className="w-12 text-right font-mono text-sm tabular-nums">{t.power}%</span>
                </button>
              </motion.li>
            );
          })}
        </Stagger>

        <div className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,oklch(0.19_0.003_286),oklch(0.13_0.002_286))] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.25_28/0.35),transparent_70%)]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative"
                >
                  <p className="eyebrow text-primary">{active.category}</p>
                  <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-silver sm:text-5xl">{active.name}</h3>
                  <p className="mt-4 text-lg italic text-foreground/80">“{active.vibe}”</p>
                  <div className="mt-8">
                    <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      <span>Power level</span>
                      <span className="text-primary">{active.power}%</span>
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: active.power / 100 }}
                        transition={{ duration: 0.9, ease: EASE }}
                        className="h-full origin-left rounded-full bg-[linear-gradient(90deg,oklch(0.45_0.19_28),oklch(0.62_0.25_28),oklch(0.85_0.005_286))]"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={spin}
              disabled={spinning}
              className="group/roll relative isolate flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-6 py-4 text-sm font-medium text-white transition-colors duration-500 hover:text-ink disabled:opacity-80"
            >
              <span className="absolute inset-0 -z-10 translate-y-full rounded-[50%_50%_0_0/40%_40%_0_0] bg-white transition-[transform,border-radius] duration-700 ease-out-expo group-hover/roll:translate-y-0 group-hover/roll:rounded-none" />
              <Shuffle size={18} className={spinning ? "animate-spin" : ""} />
              <RollText>{spinning ? "Rolling the stack…" : "Spin a random stack combo"}</RollText>
            </button>

            <AnimatePresence>
              {combo && (
                <motion.div
                  initial={{ opacity: 0, y: 12, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="rounded-3xl border border-primary/30 bg-primary/[0.07] p-6"
                  aria-live="polite"
                >
                  <p className="eyebrow text-primary">Combo unlocked</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {combo.map((t) => (
                      <span key={t.name} className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs">
                        {t.name}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 leading-relaxed text-foreground/85">{comboText(combo)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
