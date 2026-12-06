import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Magnetic } from "@/components/motion/reveal";
import { RollText } from "@/components/site/primitives";
import { scrollToHash } from "@/lib/lenis";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/AkshatVassra" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshat-vassra-0877a2235/" },
  { label: "Email", href: "mailto:akshatvassra456@gmail.com" },
  { label: "Resume", href: "/Akshat_Vassra.pdf" },
];

/** Thin red progress line pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-primary" />;
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink/80 px-5 pt-16 sm:px-8 md:px-10 md:pt-24">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
              Full Stack Engineer
              <span className="text-muted-foreground"> · AI/ML Enthusiast</span>
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />
              Available for freelance &amp; full-time roles
            </p>
          </div>

          <nav aria-label="Social" className="md:col-span-4">
            <p className="eyebrow">Connect</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group/roll inline-flex text-base text-foreground/80 hover:text-white"
                  >
                    <RollText>{s.label} ↗</RollText>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex md:col-span-3 md:justify-end">
            <Magnetic strength={0.4}>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#top");
                }}
                aria-label="Back to top"
                className="group grid size-24 place-items-center rounded-full border border-white/15 transition-colors duration-500 hover:border-primary hover:bg-primary"
              >
                <ArrowUp className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {year} Akshat Vassra. All rights reserved.</span>
          <span>Designed &amp; engineered by Akshat Vassra</span>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none mt-6 select-none whitespace-nowrap text-center font-display text-[13.2vw] font-bold uppercase leading-[0.78] tracking-[-0.06em] text-silver opacity-90 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
      >
        Akshat Vassra
      </p>
    </footer>
  );
}
