import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getLenis, scrollToHash } from "@/lib/lenis";
import { EASE } from "@/components/motion/reveal";
import { PillLink, RollText } from "@/components/site/primitives";

const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/AkshatVassra" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshat-vassra-0877a2235" },
  { label: "Email", href: "mailto:akshatvassra456@gmail.com" },
];

function useActiveSection() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const ids = ["top", ...NAV.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  // hide on scroll down, reveal on scroll up — state only changes on threshold crossings
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock scrolling behind the mobile menu
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // let the menu start closing before scrolling
    requestAnimationFrame(() => scrollToHash(hash));
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
            solid && !open ? "border-white/[0.06] bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        />
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 md:h-20 md:px-10">
          <a href="#top" onClick={go("#top")} className="group/roll flex items-center gap-3" aria-label="Akshat Vassra — back to top">
            <span className="grid size-9 place-items-center rounded-full bg-primary font-display text-sm font-bold text-white transition-transform duration-500 ease-out-expo group-hover/roll:rotate-[360deg]">
              AV
            </span>
            <span className="hidden font-display text-sm font-medium tracking-tight sm:block">
              <RollText>Akshat Vassra</RollText>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-white/10 bg-ink/40 p-1 backdrop-blur-md md:flex">
            {NAV.map((n) => {
              const isActive = active === n.id;
              return (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={go(`#${n.id}`)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group/roll relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isActive ? "text-white" : "text-foreground/70 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <RollText>{n.label}</RollText>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-xs text-foreground/70 lg:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Available for work
            </span>
            <div className="hidden md:block">
              <PillLink href="/Akshat_Vassra.pdf" external variant="red" className="!px-5 !py-2.5">
                Resume
              </PillLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[70] flex h-11 items-center gap-3 rounded-full border border-white/15 bg-ink/50 pl-4 pr-3 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md md:hidden"
            >
              {open ? "Close" : "Menu"}
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ease-out-expo ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ease-out-expo ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed inset-0 z-[45] flex flex-col justify-between bg-ink px-5 pb-8 pt-24 sm:px-8 md:hidden"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_100%_0%,oklch(0.62_0.25_28/0.25),transparent_70%)]" />
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((n, i) => (
                <span key={n.id} className="mask border-b border-white/10">
                  <motion.a
                    href={`#${n.id}`}
                    onClick={go(`#${n.id}`)}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                    className="flex items-baseline justify-between py-3 font-display text-[clamp(2.5rem,12vw,4.5rem)] font-semibold uppercase leading-none tracking-[-0.04em]"
                  >
                    <span className={active === n.id ? "text-primary" : "text-silver"}>{n.label}</span>
                    <span className="eyebrow">0{i + 1}</span>
                  </motion.a>
                </span>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
              className="space-y-6"
            >
              <PillLink href="/Akshat_Vassra.pdf" external variant="red" wrapperClassName="block w-full" className="w-full justify-between">
                Download Resume
              </PillLink>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="eyebrow !text-foreground/80"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
