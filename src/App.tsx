import { useState } from "react";
import { Curtain } from "@/components/Curtain";
import { ScratchReveal } from "@/components/ScratchReveal";
import { Petals, Sparkles } from "@/components/Petals";
import { Diya } from "@/components/Diya";
import { About, Schedule, Countdown, Gallery, RSVP, Wishes, Footer } from "@/components/Sections";
import { AudioToggle } from "@/components/AudioToggle";
import couple from "@/assets/couple.jpg";

function Hero() {
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.18_0.07_25)] via-background to-background" />
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.78 0.16 80 / 0.35), transparent 60%)" }}
      />
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-16 md:h-24 pointer-events-none animate-sway" aria-hidden>
        <defs>
          <linearGradient id="heroGold" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.95 0.13 90)" />
            <stop offset="100%" stopColor="oklch(0.55 0.16 60)" />
          </linearGradient>
        </defs>
        <path d="M0,8 Q300,80 600,30 T1200,8 L1200,0 L0,0 Z" fill="url(#heroGold)" opacity="0.85" />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = (i / 8) * 1200;
          const y = 30 + Math.sin((i / 8) * Math.PI) * 45;
          return <circle key={i} cx={x} cy={y + 14} r="5" fill="oklch(0.82 0.18 80)" />;
        })}
      </svg>
      <Petals count={20} />
      <Sparkles count={25} />

      <div className="absolute left-6 bottom-10 hidden md:block"><Diya size={70} /></div>
      <div className="absolute right-6 bottom-20 hidden md:block"><Diya size={60} delay={1} /></div>
      <div className="absolute left-1/4 top-1/3 hidden md:block"><Diya size={42} delay={2} /></div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-28 pb-16 min-h-screen flex flex-col items-center justify-center">
        <p className="font-script text-saffron text-3xl md:text-4xl mb-2 glow-text">Shubh Vivah</p>
        <p className="text-xs uppercase tracking-[0.5em] text-gold/80 mb-8">together with our families</p>

        <div className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden gold-border shadow-card">
          <ScratchReveal onRevealed={() => setRevealed(true)}>
            <img src={couple} alt="Arjun and Priyanka" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-background/30" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-center">
              <h1 className="font-display text-4xl md:text-5xl text-gradient-gold glow-text mb-1">Arjun &amp; Priyanka</h1>
              <p className="font-script text-saffron text-2xl">are tying the knot</p>
              <p className="text-xs uppercase tracking-[0.4em] text-gold/90 mt-2">15 · 12 · 2026 · Jaipur</p>
            </div>
          </ScratchReveal>
        </div>

        <p className={`mt-10 text-center max-w-lg italic text-foreground/75 transition-opacity duration-700 ${revealed ? "opacity-100" : "opacity-60"}`}>
          "Two souls, one promise — under the canopy of stars and marigolds, we begin our forever."
        </p>

        <div className="mt-12 flex flex-col items-center gap-2 text-gold/70 text-xs uppercase tracking-[0.4em]">
          <span>Scroll to enter our world</span>
          <span className="text-2xl animate-bounce">⌄</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  return (
    <>
      {!opened && <Curtain onOpen={() => setOpened(true)} />}
      <main className="relative">
        <Hero />
        <About />
        <Schedule />
        <Countdown />
        <Gallery />
        <RSVP />
        <Wishes />
        <Footer />
      </main>
      <AudioToggle />
    </>
  );
}
