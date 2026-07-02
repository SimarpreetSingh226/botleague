import Reveal from "./Reveal";
import { pillars } from "../data/content";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-void py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
              The Platform
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
              What Is BotLeague?
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.index} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="border-l-2 border-line pl-5 transition-colors hover:border-crimson">
                  <span className="font-mono text-sm text-mist">{p.index}</span>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-wide">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <Reveal direction="right" delay={200}>
            <HudPanel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HudPanel() {
  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between rounded-sm border border-line bg-panel/50 p-8 hud-clip">
      <div className="grid-noise absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-mist">
          Team Profile — Verified
        </span>
        <span className="h-2 w-2 rounded-full bg-gold" />
      </div>

      <div className="relative mt-8 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-circuit/50 bg-circuit/10">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-circuit" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M4 9h16M9 4v16" />
          </svg>
        </div>
        <div>
          <p className="font-display text-lg font-bold">Circuit ID #0417</p>
          <p className="font-mono text-xs text-mist">Season 3 · Active</p>
        </div>
      </div>

      <div className="relative mt-8 space-y-3">
        {[
          ["Matches logged", "27"],
          ["National rank", "#12"],
          ["Career pathway", "Unlocked"],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between border-b border-line/60 pb-2">
            <span className="font-mono text-xs text-mist">{label}</span>
            <span className="font-mono text-xs font-semibold text-bone">{value}</span>
          </div>
        ))}
      </div>

      <div className="relative mt-8 h-1 w-full overflow-hidden rounded-full bg-line">
        <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-circuit to-crimson" />
      </div>
    </div>
  );
}
