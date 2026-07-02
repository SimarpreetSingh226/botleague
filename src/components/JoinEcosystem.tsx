import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { ecosystemRoles } from "../data/content";

function RoleForm({ title, detail, delay }: { title: string; detail: string; delay: number }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !location) return;
    setSubmitted(true);
  };

  return (
    <Reveal delay={delay}>
      <div className="relative flex h-full flex-col rounded-sm border border-line bg-panel/50 p-6 hud-clip">
        <h3 className="font-display text-lg font-bold uppercase tracking-wide">{title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-mist">{detail}</p>

        {submitted ? (
          <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-3 py-6 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson/15 text-crimson">
              <Check size={20} />
            </span>
            <p className="font-display text-sm font-bold uppercase tracking-wide">
              You're on the list
            </p>
            <p className="text-xs text-mist">We'll reach out before the next event.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="rounded-sm border border-line bg-void/60 px-3.5 py-2.5 font-mono text-sm text-bone placeholder:text-mist/60 outline-none transition-colors focus:border-crimson"
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="rounded-sm border border-line bg-void/60 px-3.5 py-2.5 font-mono text-sm text-bone placeholder:text-mist/60 outline-none transition-colors focus:border-crimson"
            />
            <button
              type="submit"
              className="mt-auto rounded-sm bg-crimson py-2.5 font-display text-xs font-bold uppercase tracking-widest text-bone transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Sign Up
            </button>
          </form>
        )}
      </div>
    </Reveal>
  );
}

export default function JoinEcosystem() {
  return (
    <section id="join" className="border-t border-line bg-panel/30 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">
            Build. Compete. Rank.
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Join the Ecosystem
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ecosystemRoles.map((role, i) => (
            <RoleForm key={role.title} title={role.title} detail={role.detail} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
