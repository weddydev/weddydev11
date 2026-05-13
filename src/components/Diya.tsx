import diya from "@/assets/diya.png";
import { motion } from "framer-motion";

export function Diya({ size = 60, delay = 0, className = "" }: { size?: number; delay?: number; className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="absolute inset-0 rounded-full animate-flicker"
        style={{
          background: "radial-gradient(circle, oklch(0.95 0.16 80 / 0.55), transparent 60%)",
          filter: "blur(8px)",
          transform: "scale(1.6)",
        }}
      />
      <img src={diya} alt="" className="relative w-full h-full object-contain" />
    </motion.div>
  );
}
