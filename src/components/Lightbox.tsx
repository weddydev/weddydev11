import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from "lucide-react";
import { Petals, Sparkles } from "./Petals";
import { playChime } from "@/lib/sound";

type Props = {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: Props) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(3, z + 0.25));
      if (e.key === "-") setZoom((z) => Math.max(1, z - 0.25));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-background/95 backdrop-blur-xl flex items-center justify-center"
          onClick={onClose}
        >
          {/* magical overlay */}
          <Petals count={18} />
          <Sparkles count={30} />

          {/* Top bar */}
          <div
            className="absolute top-4 right-4 flex items-center gap-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setZoom((z) => Math.max(1, z - 0.25)); playChime(1100); }}
              className="rounded-full border border-gold/40 bg-background/60 p-2 text-gold hover:scale-105 transition"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-5 w-5" />
            </button>
            <span className="text-xs uppercase tracking-[0.3em] text-gold/80 w-10 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => { setZoom((z) => Math.min(3, z + 0.25)); playChime(1480); }}
              className="rounded-full border border-gold/40 bg-background/60 p-2 text-gold hover:scale-105 transition"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
            <button
              onClick={onClose}
              className="rounded-full border border-gold/40 bg-background/60 p-2 text-gold hover:scale-105 transition ml-2"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Prev / next */}
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index - 1 + images.length) % images.length); playChime(880); }}
            className="absolute left-3 md:left-6 z-10 rounded-full border border-gold/40 bg-background/60 p-3 text-gold hover:scale-105 transition"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index + 1) % images.length); playChime(1100); }}
            className="absolute right-3 md:right-6 z-10 rounded-full border border-gold/40 bg-background/60 p-3 text-gold hover:scale-105 transition"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Image */}
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
            className="relative max-w-[92vw] max-h-[85vh] overflow-hidden rounded-2xl gold-border shadow-glow cursor-zoom-in"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((z) => (z >= 3 ? 1 : z + 0.5));
              playChime(1320);
            }}
          >
            <motion.img
              src={images[index]}
              alt=""
              draggable={false}
              animate={{ scale: zoom }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="block max-w-[92vw] max-h-[85vh] object-contain select-none"
            />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-gold/80 bg-background/60 px-3 py-1 rounded-full">
              {index + 1} / {images.length} · click to zoom
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
