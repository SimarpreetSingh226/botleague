import { PlayCircle, Camera, Users, Send, Zap } from "lucide-react";

const quickLinks = ["Events", "Programs", "Rankings", "Sponsors", "Contact"];
const socials = [PlayCircle, Camera, Users, Send];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-void py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-crimson">
                <Zap size={18} className="fill-bone text-bone" strokeWidth={0} />
              </span>
              <span className="font-display text-xl font-bold tracking-wide">
                BOT<span className="text-crimson">LEAGUE</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-mist">
              Build. Compete. Rank. The national ecosystem for robotics arena.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-mist">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#top" className="text-sm text-mist transition-colors hover:text-bone">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-mist">
              Social Media
            </h4>
            <div className="mt-4 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-line text-mist transition-colors hover:border-crimson hover:text-crimson"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="font-mono text-xs text-mist/60">
            © 2026 BotLeague. All rights reserved.
          </p>
          <p className="font-mono text-xs text-mist/60">Made for the arena.</p>
        </div>
      </div>
    </footer>
  );
}
