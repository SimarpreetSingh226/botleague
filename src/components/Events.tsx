import { useState } from "react";
import { MapPin, CalendarDays, Tag } from "lucide-react";
import Reveal from "./Reveal";
import { upcomingEvents, pastResults } from "../data/content";

const bracket = [
  ["Team Vantablack", "Iron Circuit"],
  ["Rustbelt Robotics", "Delta Forge"],
];

export default function Events() {
  const [tab, setTab] = useState<"live" | "upcoming" | "past">("live");

  return (
    <section id="events" className="relative bg-void py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
            The Circuit
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Competitions &amp; Events
          </h2>
        </Reveal>

        {/* mobile tabs */}
        <div className="mt-8 flex gap-2 lg:hidden">
          {(["live", "upcoming", "past"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 rounded-sm border py-2 font-display text-xs font-bold uppercase tracking-widest transition-colors ${
                tab === t
                  ? "border-crimson bg-crimson/10 text-crimson"
                  : "border-line text-mist"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-3">
          {/* Live Now */}
          <Reveal
            delay={80}
            className={`${tab === "live" ? "block" : "hidden"} lg:block`}
          >
            <div className="flex h-full flex-col rounded-sm border border-line bg-panel/50 p-6 hud-clip">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-mist">
                  Live Now
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-crimson/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson" />
                  Ongoing
                </span>
              </div>

              <h3 className="font-display text-xl font-bold">Bengaluru Regionals</h3>
              <p className="mt-1 text-sm text-mist">Robo War · Quarterfinals</p>

              <div className="mt-6 flex-1 space-y-3">
                {bracket.map((pair, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex flex-1 flex-col gap-1.5">
                      {pair.map((name, j) => (
                        <div
                          key={name}
                          className={`rounded-sm border px-3 py-2 font-mono text-xs transition-colors ${
                            j === 0
                              ? "border-crimson/50 bg-crimson/10 text-bone"
                              : "border-line text-mist"
                          }`}
                        >
                          {name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#join"
                className="mt-6 block w-full rounded-sm border border-line py-2.5 text-center font-display text-xs font-bold uppercase tracking-widest transition-colors hover:border-crimson hover:text-crimson"
              >
                View Full Bracket
              </a>
            </div>
          </Reveal>

          {/* Upcoming */}
          <Reveal
            delay={160}
            className={`${tab === "upcoming" ? "block" : "hidden"} lg:block`}
          >
            <div className="flex h-full flex-col gap-4 rounded-sm border border-line bg-panel/50 p-6 hud-clip">
              <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-mist">
                Upcoming
              </span>
              {upcomingEvents.map((event) => (
                <div
                  key={event.city}
                  className="group rounded-sm border border-line bg-panel-raised/60 p-4 transition-colors hover:border-circuit/60"
                >
                  <h4 className="font-display text-lg font-bold">
                    Event in {event.city}
                  </h4>
                  <div className="mt-3 space-y-1.5 font-mono text-xs text-mist">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={13} /> {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={13} /> {event.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag size={13} /> {event.category}
                    </div>
                  </div>
                  <button className="mt-4 w-full rounded-sm bg-crimson py-2 font-display text-xs font-bold uppercase tracking-widest text-bone transition-transform group-hover:scale-[1.02]">
                    Register
                  </button>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Past Results */}
          <Reveal
            delay={240}
            className={`${tab === "past" ? "block" : "hidden"} lg:block`}
          >
            <div className="flex h-full flex-col gap-1 rounded-sm border border-line bg-panel/50 p-6 hud-clip">
              <span className="mb-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-mist">
                Past Results
              </span>
              {pastResults.map((r, i) => (
                <div
                  key={r.name}
                  className="flex items-center justify-between border-b border-line/60 py-3.5 last:border-none"
                >
                  <div>
                    <p className="font-display text-sm font-semibold">{r.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-mist">{r.note}</p>
                  </div>
                  <span className="font-mono text-xs text-mist">#{i + 1}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
