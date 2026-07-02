import { useEffect, useState } from "react";
import { Radio, ArrowRight } from "lucide-react";
import ArenaScene from "./ArenaScene";

const words = ["INDIA'S", "ULTIMATE", "ROBOTICS", "ARENA"];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-void pt-28 lg:pt-32">
      <div className="grid-noise pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-crimson/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-circuit/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 lg:grid-cols-12 lg:px-10 lg:pb-24">
        <div className="lg:col-span-7">
          <div
            className={`mb-6 inline-flex items-center gap-3 rounded-sm border border-line bg-panel/60 px-3 py-1.5 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-crimson animate-pulse-dot" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-mist">
              Live · Episode 14 · Bengaluru Regionals
            </span>
            <a href="#events" className="flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-widest text-crimson hover:underline">
              <Radio size={12} /> Watch Live
            </a>
          </div>

          <h1 className="font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {words.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <span
                  className={`block transition-all duration-700 ease-out ${
                    mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  } ${i === 2 || i === 3 ? "text-crimson" : "text-bone"}`}
                  style={{ transitionDelay: `${150 + i * 90}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={`mt-6 max-w-lg text-base leading-relaxed text-mist transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: "560ms" }}
          >
            Build. Compete. Rank. The national ecosystem for robotics arena —
            where every regional win writes your team into the record.
          </p>

          <div
            className={`mt-9 flex flex-wrap items-center gap-4 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: "680ms" }}
          >
            <a
              href="#join"
              className="group relative overflow-hidden rounded-sm bg-crimson px-7 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-bone transition-transform hover:scale-[1.03]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Create Account
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </a>
            <a
              href="#events"
              className="rounded-sm border border-line px-7 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-bone transition-colors hover:border-bone"
            >
              Explore Events
            </a>
          </div>
        </div>

        <div
          className={`lg:col-span-5 transition-all duration-1000 ${
            mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <div className="relative mx-auto aspect-square max-w-md hud-clip border border-line bg-panel/40">
            <ArenaScene />
          </div>
        </div>
      </div>
    </section>
  );
}
