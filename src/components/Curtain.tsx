import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { playBell, playWhoosh } from "@/lib/sound";

/** Elegant gold SVG toran (hanging arch) — replaces the photo garland */
function Toran() {
  const beads = Array.from({ length: 11 });
  return (
    <svg
      viewBox="0 0 1200 140"
      preserveAspectRatio="none"
      className="absolute top-0 left-0 w-full h-20 md:h-28 z-30 pointer-events-none animate-sway"
      aria-hidden
    >
      <defs>
        <linearGradient id="goldG" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.95 0.13 90)" />
          <stop offset="50%" stopColor="oklch(0.78 0.18 80)" />
          <stop offset="100%" stopColor="oklch(0.55 0.16 60)" />
        </linearGradient>
        <radialGradient id="bead" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#fff6c2" />
          <stop offset="60%" stopColor="oklch(0.82 0.18 80)" />
          <stop offset="100%" stopColor="oklch(0.45 0.14 50)" />
        </radialGradient>
      </defs>
      <path
        d="M0,10 Q300,90 600,40 T1200,10 L1200,0 L0,0 Z"
        fill="url(#goldG)"
        opacity="0.9"
      />
      <path
        d="M0,10 Q300,90 600,40 T1200,10"
        stroke="oklch(0.95 0.13 90)"
        strokeWidth="1.5"
        fill="none"
      />
      {beads.map((_, i) => {
        const x = (i / (beads.length - 1)) * 1200;
        const y = 40 + Math.sin((i / (beads.length - 1)) * Math.PI) * 50;
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y + 18} stroke="oklch(0.78 0.18 80)" strokeWidth="1" />
            <circle cx={x} cy={y + 26} r="8" fill="url(#bead)" />
            <path
              d={`M${x - 6},${y + 32} L${x},${y + 50} L${x + 6},${y + 32} Z`}
              fill="url(#goldG)"
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Center medallion / Om mandala */
function Medallion() {
  return (
    <svg viewBox="0 0 200 200" className="w-28 h-28 md:w-36 md:h-36 mx-auto mb-6 drop-shadow-[0_0_25px_rgba(255,200,90,0.6)]" aria-hidden>
      <defs>
        <radialGradient id="mGold" cx="50%" cy="50%">
          <stop offset="0%" stopColor="oklch(0.95 0.13 90)" />
          <stop offset="100%" stopColor="oklch(0.55 0.16 60)" />
        </radialGradient>
      </defs>
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse
          key={i}
          cx="100" cy="100" rx="14" ry="80"
          fill="none" stroke="oklch(0.82 0.17 85 / 0.55)" strokeWidth="1"
          transform={`rotate(${(i * 360) / 16} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="55" fill="none" stroke="url(#mGold)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="40" fill="none" stroke="oklch(0.82 0.17 85 / 0.7)" strokeWidth="0.8" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="22" fill="url(#mGold)" />
      <text
        x="100" y="112" textAnchor="middle"
        fontSize="28" fill="oklch(0.18 0.05 30)"
        fontFamily="serif" fontWeight="700"
      >
        ॐ
      </text>
    </svg>
  );
}

export function Curtain({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    if (open) return;
    playBell(660);
    playWhoosh();
    setOpen(true);
    setTimeout(onOpen, 1300);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ delay: open ? 1.3 : 0, duration: 0.45 }}
        style={{ pointerEvents: open ? "none" : "auto" }}
      >
        <Toran />

        {/* Left curtain */}
        <motion.div
          className="absolute top-0 left-0 h-full w-1/2 bg-curtain shadow-2xl will-change-transform"
          initial={{ x: 0 }}
          animate={{ x: open ? "-101%" : 0 }}
          transition={{ duration: 1.3, ease: [0.7, 0, 0.3, 1] }}
          style={{
            backgroundImage:
              "var(--gradient-curtain), repeating-linear-gradient(90deg, oklch(0 0 0 / 0.2) 0 8px, transparent 8px 24px)",
            backgroundBlendMode: "multiply",
          }}
        >
          <div className="absolute right-0 top-0 h-full w-[3px] bg-gradient-to-b from-gold via-saffron to-gold opacity-90" />
        </motion.div>

        {/* Right curtain */}
        <motion.div
          className="absolute top-0 right-0 h-full w-1/2 bg-curtain shadow-2xl will-change-transform"
          initial={{ x: 0 }}
          animate={{ x: open ? "101%" : 0 }}
          transition={{ duration: 1.3, ease: [0.7, 0, 0.3, 1] }}
          style={{
            backgroundImage:
              "var(--gradient-curtain), repeating-linear-gradient(90deg, oklch(0 0 0 / 0.2) 0 8px, transparent 8px 24px)",
            backgroundBlendMode: "multiply",
          }}
        >
          <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-gold via-saffron to-gold opacity-90" />
        </motion.div>

        {/* Center invitation card */}
        <div className="absolute inset-0 z-20 flex items-center justify-center px-6">
          <motion.div
            className="text-center max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: open ? 0 : 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Medallion />
            <p className="font-script text-gold text-2xl md:text-4xl mb-3 glow-text">
              ~ Shubh Vivah ~
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-gradient-gold mb-4 md:mb-6 tracking-wider">
              Arjun &amp; Priyanka
            </h1>
            <p className="text-foreground/80 italic mb-8 md:mb-10 text-base md:text-lg px-4">
              Step inside our world of love, light &amp; laddoos.
            </p>
            <button
              onClick={handleOpen}
              className="group relative px-8 md:px-10 py-3.5 md:py-4 rounded-full font-display tracking-[0.2em] text-xs md:text-sm uppercase
                         bg-gradient-to-r from-saffron via-gold to-saffron text-background
                         shadow-glow transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">🔔 Ring the Bell</span>
              <span className="absolute inset-0 rounded-full overflow-hidden">
                <span className="shimmer absolute inset-0" />
              </span>
            </button>
            <p className="mt-5 md:mt-6 text-[10px] md:text-xs tracking-[0.4em] text-gold/70">
              tap to part the curtains
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
