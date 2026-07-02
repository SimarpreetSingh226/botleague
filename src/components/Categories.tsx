import { Puzzle, Lightbulb, Cpu, BrainCircuit, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { categories } from "../data/content";

const icons = [Puzzle, Lightbulb, Cpu, BrainCircuit];

const accentMap: Record<string, string> = {
  gold: "text-gold border-gold/40 group-hover:bg-gold/10",
  circuit: "text-circuit border-circuit/40 group-hover:bg-circuit/10",
  crimson: "text-crimson border-crimson/40 group-hover:bg-crimson/10",
  bone: "text-bone border-bone/30 group-hover:bg-bone/10",
};

export default function Categories() {
  return (
    <section className="bg-void py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
            Divisions
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Categories
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={c.title} delay={i * 100}>
                <a
                  href="#events"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-line bg-panel/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-line hud-clip"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-sm border transition-colors duration-300 ${accentMap[c.accent]}`}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-mist">{c.tagline}</p>
                    <p className="mt-3 font-mono text-[11px] text-mist/70">{c.age}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 font-display text-xs font-bold uppercase tracking-widest text-bone">
                    Learn More
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
