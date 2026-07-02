import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let frame: number;

    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        setTimeout(onDone, 500);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-void transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-crimson">
          <Zap size={24} className="fill-bone text-bone" strokeWidth={0} />
        </span>
        <span className="font-display text-2xl font-bold tracking-wide">
          BOT<span className="text-crimson">LEAGUE</span>
        </span>
      </div>

      <div className="h-px w-56 overflow-hidden bg-line">
        <div
          className="h-full bg-gradient-to-r from-circuit via-crimson to-gold transition-[width] duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="font-mono text-xs uppercase tracking-[0.3em] text-mist">
        Powering arena · {progress}%
      </span>
    </div>
  );
}
