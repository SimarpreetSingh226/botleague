export default function ArenaScene() {
  return (
    <svg
      viewBox="0 0 640 640"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="floorGlow" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#2a0f0c" />
          <stop offset="55%" stopColor="#100a09" />
          <stop offset="100%" stopColor="#08090b" />
        </radialGradient>
        <linearGradient id="botA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a7bff" />
          <stop offset="100%" stopColor="#173a80" />
        </linearGradient>
        <linearGradient id="botB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff5a3c" />
          <stop offset="100%" stopColor="#8a1c0f" />
        </linearGradient>
        <radialGradient id="sparkGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd88a" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffd88a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Arena floor */}
      <circle cx="320" cy="360" r="280" fill="url(#floorGlow)" />
      <ellipse cx="320" cy="360" rx="260" ry="130" fill="none" stroke="#262b33" strokeWidth="2" />
      <ellipse cx="320" cy="360" rx="180" ry="88" fill="none" stroke="#262b33" strokeWidth="1.5" strokeDasharray="6 8" />

      {/* Barrier ring */}
      {Array.from({ length: 28 }).map((_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const rx = 260, ry = 130;
        const x = 320 + Math.cos(angle) * rx;
        const y = 360 + Math.sin(angle) * ry;
        return <circle key={i} cx={x} cy={y} r="2.4" fill="#3a3f48" />;
      })}

      {/* Bot A - blue wedge */}
      <g transform="translate(230 350) rotate(-8)">
        <rect x="-46" y="-26" width="92" height="52" rx="6" fill="url(#botA)" />
        <rect x="-46" y="-26" width="92" height="10" fill="#7fb0ff" opacity="0.5" />
        <polygon points="46,-26 78,0 46,26" fill="#173a80" />
        <circle cx="0" cy="0" r="6" fill="#eaf2ff" opacity="0.8" />
      </g>

      {/* Bot B - crimson claw */}
      <g transform="translate(410 368) rotate(10)">
        <rect x="-50" y="-24" width="100" height="48" rx="6" fill="url(#botB)" />
        <rect x="-50" y="-24" width="100" height="9" fill="#ffb199" opacity="0.5" />
        <polygon points="-50,-24 -80,-4 -50,24" fill="#8a1c0f" />
        <circle cx="0" cy="0" r="6" fill="#fff0ea" opacity="0.8" />
      </g>

      {/* Impact sparks */}
      <g className="animate-pulse">
        <circle cx="330" cy="358" r="46" fill="url(#sparkGlow)" />
      </g>
      {[
        [318, 330], [345, 320], [300, 345], [355, 350], [325, 375],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="3"
          height="14"
          fill="#ffd88a"
          transform={`rotate(${i * 47} ${x} ${y})`}
          opacity="0.85"
        />
      ))}

      {/* Scanning sweep line */}
      <rect x="60" y="0" width="520" height="3" fill="#e8341f" opacity="0.5" className="animate-scan" />

      {/* HUD corner brackets */}
      <g stroke="#e8341f" strokeWidth="2" fill="none" opacity="0.7">
        <path d="M60 90 v-20 h20" />
        <path d="M580 90 v-20 h-20" />
        <path d="M60 630 v20 h20" />
        <path d="M580 630 v20 h-20" />
      </g>
    </svg>
  );
}
