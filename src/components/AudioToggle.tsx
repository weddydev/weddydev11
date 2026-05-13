import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { setAudioEnabled, playChime } from "@/lib/sound";

export function AudioToggle() {
  const [on, setOn] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    setAudioEnabled(next);
    if (next) setTimeout(() => playChime(1480), 80);
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute sound" : "Play sound"}
      className="fixed bottom-5 right-5 z-[60] group flex items-center gap-2 rounded-full
                 border border-gold/50 bg-background/70 backdrop-blur-md px-4 py-2.5
                 text-gold shadow-glow hover:scale-105 active:scale-95 transition"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {on ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        {on && (
          <span className="absolute inset-0 rounded-full ring-2 ring-gold/60 animate-ping" />
        )}
      </span>
      <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em]">
        {on ? "Sound on" : "Sound off"}
      </span>
    </button>
  );
}
