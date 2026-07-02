import Reveal from "./Reveal";
import { sponsors } from "../data/content";

export default function Sponsors() {
  const loop = [...sponsors, ...sponsors];

  return (
    <section className="bg-void py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-mist">
            Sponsors &amp; Partners
          </span>
        </Reveal>
      </div>

      <div className="relative mt-8 overflow-hidden border-y border-line py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent" />
        <div className="flex w-max animate-marquee gap-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap font-display text-xl font-bold uppercase tracking-widest text-mist/50 transition-colors hover:text-bone"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
