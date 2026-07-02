import { Medal, Gavel, Briefcase, Zap } from "lucide-react";
import Reveal from "./Reveal";
import { useReveal, useCountUp } from "../hooks/useReveal";
import { benefits, leaderboard } from "../data/content";

const icons = [Medal, Gavel, Briefcase, Zap];

export default function WhyRegister() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  const topScore = useCountUp(leaderboard[0].points, visible, 1600);

  return (
    <section className="bg-void py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
              Why Register?
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
              The League Advantage
            </h2>
          </Reveal>

          <div className="mt-10 space-y-7">
            {benefits.map((b, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={b.title} delay={i * 100} direction="left">
                  <div className="flex gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-crimson/40 text-crimson">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                        {b.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-mist">{b.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <Reveal direction="right" delay={150}>
            <div
              ref={ref}
              className="relative overflow-hidden rounded-sm border border-line bg-panel/50 p-6 hud-clip"
            >
              <div className="grid-noise absolute inset-0 opacity-30" />
              <div className="relative flex items-center justify-between border-b border-line pb-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-widest">
                  Leaderboard
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-mist">
                  Season 3
                </span>
              </div>

              <div className="relative mt-4 flex items-center justify-between rounded-sm bg-gold/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-gold">#01</span>
                  <span className="font-display text-sm font-bold">
                    {leaderboard[0].name}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-gold">
                  {topScore.toLocaleString("en-IN")}
                </span>
              </div>

              <ul className="relative mt-2 divide-y divide-line/60">
                {leaderboard.slice(1).map((row, i) => (
                  <li
                    key={row.name}
                    className={`flex items-center justify-between py-2.5 px-4 transition-all duration-500 ${
                      visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
                    }`}
                    style={{ transitionDelay: `${300 + i * 90}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-mist">
                        #{String(row.rank).padStart(2, "0")}
                      </span>
                      <span className="font-display text-sm">{row.name}</span>
                    </div>
                    <span className="font-mono text-xs text-mist">
                      {row.points.toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
