import { useEffect, useMemo, useState } from "react";

type Props = { count?: number; className?: string };

const COLORS = ["#ff8c2e", "#ffb84a", "#ff5a6e", "#ffd86b", "#e94f5d"];

export function Petals({ count = 24, className = "" }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 8,
        size: 8 + Math.random() * 14,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 360,
      })),
    [count, mounted],
  );

  if (!mounted) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="absolute block"
          style={{
            left: `${p.left}%`,
            bottom: `-40px`,
            width: p.size,
            height: p.size * 0.6,
            background: `radial-gradient(ellipse at 30% 30%, ${p.color}, ${p.color}88)`,
            borderRadius: "60% 40% 60% 40%",
            transform: `rotate(${p.rotate}deg)`,
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            filter: "blur(0.3px)",
            opacity: 0.85,
          }}
        />
      ))}
    </div>
  );
}

export function Sparkles({ count = 30 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 4,
        size: 2 + Math.random() * 3,
      })),
    [count, mounted],
  );

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {items.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold animate-flicker"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            boxShadow: "0 0 8px var(--gold), 0 0 16px var(--saffron)",
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
