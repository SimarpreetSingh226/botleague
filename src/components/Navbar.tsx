import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const links = ["Events", "Programs", "Community", "Ranks"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-void/90 backdrop-blur-md border-b border-line"
          : "bg-gradient-to-b from-void/80 to-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-sm bg-crimson">
            <Zap size={18} className="fill-bone text-bone" strokeWidth={0} />
          </span>
          <span className="font-display text-xl font-bold tracking-wide">
            BOT<span className="text-crimson">LEAGUE</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 font-display text-sm font-semibold uppercase tracking-widest text-mist md:flex">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="relative py-1 transition-colors hover:text-bone after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-crimson after:transition-all after:duration-300 hover:after:w-full"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button className="font-display text-sm font-semibold uppercase tracking-widest text-bone transition-colors hover:text-crimson">
            Login
          </button>
          <a
            href="#join"
            className="group relative overflow-hidden rounded-sm bg-crimson px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-bone transition-transform hover:scale-[1.03]"
          >
            <span className="relative z-10">Register Now</span>
            <span className="absolute inset-0 -translate-x-full bg-bone/20 transition-transform duration-500 group-hover:translate-x-0" />
          </a>
        </div>

        <button
          className="text-bone md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden bg-void border-b border-line transition-all duration-300 md:hidden ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 font-display text-sm font-semibold uppercase tracking-widest text-mist">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="block py-2 hover:text-bone"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
          <li className="flex gap-4 pt-3">
            <button className="text-bone">Login</button>
            <a href="#join" className="rounded-sm bg-crimson px-4 py-2 text-bone">
              Register
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
