import { Gauge, Waypoints, Car, Plane, Swords, ShieldAlert } from "lucide-react";
import Reveal from "./Reveal";
import { disciplines } from "../data/content";

const icons = [Gauge, Waypoints, Car, Plane, Swords, ShieldAlert];

export default function Disciplines() {
  return (
    <section className="bg-panel/30 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
            Sports
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Competition Disciplines
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {disciplines.map((d, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={d.title} delay={i * 80}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-line">
                  <div className="grid-noise absolute inset-0 bg-panel-raised transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-line transition-all duration-500 group-hover:-translate-y-[70%] group-hover:text-crimson">
                    <Icon size={44} strokeWidth={1.3} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-mist">
                      {d.tag}
                    </span>
                    <h3 className="font-display text-base font-bold uppercase tracking-wide">
                      {d.title}
                    </h3>
                  </div>
                  <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-line transition-colors group-hover:bg-crimson" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
