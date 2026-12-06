import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EASE, Magnetic, Reveal, SplitText, Stagger, fadeUpChild } from "@/components/motion/reveal";
import { RollText, SectionLabel } from "@/components/site/primitives";

const EMAILJS_SERVICE_ID = "service_zph8n7k";
const EMAILJS_TEMPLATE_ID = "template_9gyh3ks";
const EMAILJS_PUBLIC_KEY = "UNAHfffXfh862q9tc";
const EMAIL = "akshatvassra456@gmail.com";

const LINKS = [
  { label: "LinkedIn", handle: "akshat-vassra-0877a2235", href: "https://www.linkedin.com/in/akshat-vassra-0877a2235" },
  { label: "GitHub", handle: "github.com/AkshatVassra", href: "https://github.com/AkshatVassra" },
];

const FIELDS = [
  { id: "name", label: "What's your name?", type: "text", placeholder: "Jane Doe", autoComplete: "name" },
  { id: "email", label: "Your email", type: "email", placeholder: "jane@company.com", autoComplete: "email" },
] as const;

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: EMAIL,
          reply_to: formData.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      setError("Failed to send. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  const inputCls =
    "peer w-full border-0 border-b border-white/15 bg-transparent px-0 py-4 font-display text-xl tracking-tight text-foreground placeholder:text-foreground/25 transition-colors duration-500 focus:border-primary focus:outline-none sm:text-2xl";

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="05" title="Contact" />

        <SplitText
          as="h2"
          className="mt-12 font-display text-[clamp(3rem,10.5vw,10rem)] font-semibold uppercase leading-[0.88] tracking-[-0.055em] md:mt-20"
          parts={[{ text: "Let's build something", className: "text-silver" }, { text: "great.", className: "text-primary" }]}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                Have a project in mind? I&apos;m always interested in new projects and opportunities — whether you
                have a question or just want to say hello.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${EMAIL}`}
                className="group mt-3 inline-block break-words font-display text-[clamp(1.15rem,2.3vw,2.2rem)] font-medium tracking-tight"
              >
                <span className="bg-[linear-gradient(var(--color-primary),var(--color-primary))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size,color] duration-700 ease-out-expo group-hover:bg-[length:100%_2px] group-hover:text-primary">
                  {EMAIL}
                </span>
              </a>
            </Reveal>

            <Stagger className="mt-10 border-t border-white/10" delay={0.15}>
              {LINKS.map((l) => (
                <motion.a
                  key={l.label}
                  variants={fadeUpChild}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative isolate flex items-center justify-between overflow-hidden border-b border-white/10 px-1 py-5"
                >
                  <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-primary transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
                  <span className="flex flex-col transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                    <span className="font-display text-2xl font-medium tracking-tight">{l.label}</span>
                    <span className="text-sm text-muted-foreground transition-colors group-hover:text-white/80">{l.handle}</span>
                  </span>
                  <ArrowUpRight className="mr-2 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                </motion.a>
              ))}
            </Stagger>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-10">
              {FIELDS.map((f, i) => (
                <div key={f.id}>
                  <label htmlFor={`f-${f.id}`} className="eyebrow flex gap-3">
                    <span className="text-primary">0{i + 1}</span>
                    {f.label}
                  </label>
                  <input
                    id={`f-${f.id}`}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    placeholder={f.placeholder}
                    value={formData[f.id]}
                    onChange={(e) => setFormData({ ...formData, [f.id]: e.target.value })}
                    className={inputCls}
                    required
                  />
                </div>
              ))}
              <div>
                <label htmlFor="f-message" className="eyebrow flex gap-3">
                  <span className="text-primary">03</span>
                  Tell me about your project
                </label>
                <textarea
                  id="f-message"
                  rows={4}
                  placeholder="Hello Akshat, can you help me with…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputCls} resize-none`}
                  required
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-red-300"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <Magnetic strength={0.2}>
                <button
                  type="submit"
                  disabled={sending || submitted}
                  className={`group/roll relative isolate flex items-center gap-4 overflow-hidden rounded-full py-2 pl-7 pr-2 text-base font-medium transition-colors duration-500 disabled:cursor-default ${
                    submitted ? "bg-white text-ink" : "bg-primary text-white hover:text-ink"
                  }`}
                >
                  <span className="absolute inset-0 -z-10 translate-y-full rounded-[50%_50%_0_0/40%_40%_0_0] bg-white transition-[transform,border-radius] duration-700 ease-out-expo group-hover/roll:translate-y-0 group-hover/roll:rounded-none" />
                  <RollText>{sending ? "Sending…" : submitted ? "Message sent!" : "Send message"}</RollText>
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-white">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={sending ? "s" : submitted ? "d" : "i"}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.3, ease: EASE }}
                      >
                        {sending ? <Loader2 size={18} className="animate-spin" /> : submitted ? <Check size={18} /> : <ArrowUpRight size={18} />}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
