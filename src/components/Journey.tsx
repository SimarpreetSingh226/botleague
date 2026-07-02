import { Wrench, Trophy, TrendingUp, Users } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { journeySteps } from "../data/content";
import Reveal from "./Reveal";

const icons = [Wrench, Trophy, TrendingUp, Users];

export default function Journey() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="relative border-y border-line bg-panel/30 py-24">
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-10">
        <Reveal direction="none">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
            User Journey
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Your Path to the League
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-mist">
            Four checkpoints between your first bolt and the national trophy.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-line md:block" />
          <div
            className="absolute left-0 top-9 hidden h-px bg-gradient-to-r from-circuit via-crimson to-gold transition-all duration-[1400ms] ease-out md:block"
            style={{ width: visible ? "100%" : "0%" }}
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
            {journeySteps.map((s, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={s.step}
                  className={`relative flex flex-col items-center transition-all duration-700 ${
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${i * 180 + 200}ms` }}
                >
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-circuit bg-void shadow-[0_0_20px_rgba(47,111,237,0.25)] transition-transform hover:scale-110">
                    <Icon size={26} className="text-bone" />
                  </div>
                  <span className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-widest text-crimson">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold uppercase tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[180px] text-xs leading-relaxed text-mist">
                    {s.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
