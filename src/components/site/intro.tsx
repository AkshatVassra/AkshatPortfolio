/**
 * Opening curtain. Pure CSS (see .intro* in styles.css): it plays from the
 * first paint, before React hydrates, and never blocks the page underneath.
 */
export function Intro() {
  return (
    <div className="intro flex flex-col justify-between p-5 sm:p-8 md:p-10" aria-hidden="true">
      <div className="flex justify-between eyebrow">
        <span>Akshat Vassra</span>
        <span>Portfolio ©{new Date().getFullYear()}</span>
      </div>

      <div className="font-display font-semibold uppercase leading-[0.85] tracking-[-0.05em] text-[clamp(3.5rem,14vw,12rem)]">
        <span className="mask">
          <span className="intro-word text-silver">Akshat</span>
        </span>
        <span className="mask">
          <span className="intro-word text-red-metal" style={{ animationDelay: "0.08s" }}>
            Vassra
          </span>
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <span className="eyebrow">Loading experience</span>
          <span className="intro-count font-display text-5xl font-semibold tabular-nums text-silver sm:text-7xl" />
        </div>
        <div className="h-px w-full bg-white/10">
          <div className="intro-bar h-px w-full bg-primary" />
        </div>
      </div>
    </div>
  );
}
