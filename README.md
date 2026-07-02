# BotLeague — India's Ultimate Robotics Arena

A React + TypeScript + Tailwind CSS (v4) recreation of the BotLeague landing page,
with scroll-reveal animations, an animated boot loader, a live leaderboard counter,
an animated step-journey circuit line, and a marquee sponsor strip.

## Stack
- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (@tailwindcss/vite, CSS-first theme via @theme)
- lucide-react (icons)

## Getting started
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build to /dist
    npm run preview   # preview the production build

## Structure
    src/
      components/   # one component per section (Hero, Events, Journey, About, ...)
      data/         # content.ts - all copy/data lives here, no hardcoded strings in JSX
      hooks/        # useReveal (IntersectionObserver) + useCountUp (animated numbers)
      index.css     # Tailwind v4 theme tokens (@theme), keyframes, base styles

## Design notes
- Palette: void/panel dark base, crimson (arena/action), circuit blue (tech/digital
  identity), gold (ranking). Display type is Rajdhani (condensed, technical), body
  is Inter, data/stats use JetBrains Mono.
- Motion: staggered hero entrance, IntersectionObserver-driven reveals throughout,
  an animated "circuit" line drawing across the 4-step journey, a count-up
  leaderboard, hover micro-interactions on every card, and a boot-sequence loader.
- Respects prefers-reduced-motion.

## Note on Tailwind version
There is no Tailwind v5 yet - the latest major release is v4, which is what this
project uses (via @tailwindcss/vite).
