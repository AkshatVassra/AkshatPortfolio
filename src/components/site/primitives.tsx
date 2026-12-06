import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/reveal";

/** Text that rolls up to a second copy on hover (parent needs the `group/roll` class). */
export function RollText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <span className="block transition-transform duration-500 ease-out-expo group-hover/roll:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover/roll:translate-y-0">
        {children}
      </span>
    </span>
  );
}

/** Section index row: "(02)  Selected Work  ———" */
export function SectionLabel({ index, title, className = "" }: { index: string; title: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="eyebrow text-primary">({index})</span>
      <span className="eyebrow text-foreground/80">{title}</span>
      <span className="hairline flex-1" />
    </div>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  variant?: "red" | "ghost" | "light";
  external?: boolean;
  icon?: boolean;
  className?: string;
  wrapperClassName?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

/** Pill button with a liquid fill on hover, rolling label and magnetic pull. */
export function PillLink({ href, children, variant = "red", external, icon = true, className = "", wrapperClassName, onClick }: PillProps) {
  const base =
    "group/roll relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full px-5 py-3.5 text-sm font-medium tracking-tight transition-colors duration-500 sm:px-7 sm:py-4";
  const styles = {
    red: "bg-primary text-white hover:text-ink",
    ghost: "border border-white/20 text-foreground hover:text-white hover:border-primary",
    light: "bg-white text-ink hover:text-white",
  }[variant];
  const fill = {
    red: "bg-white",
    ghost: "bg-primary",
    light: "bg-primary",
  }[variant];
  return (
    <Magnetic strength={0.25} className={wrapperClassName}>
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`${base} ${styles} ${className}`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 -z-10 translate-y-full rounded-[50%_50%_0_0/40%_40%_0_0] ${fill} transition-[transform,border-radius] duration-700 ease-out-expo group-hover/roll:translate-y-0 group-hover/roll:rounded-none`}
        />
        <RollText>{children}</RollText>
        {icon && (
          <ArrowUpRight
            size={18}
            className="transition-transform duration-500 ease-out-expo group-hover/roll:rotate-45"
            aria-hidden="true"
          />
        )}
      </a>
    </Magnetic>
  );
}
