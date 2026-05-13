import { useEffect, useRef, useState } from "react";

type Props = { onRevealed: () => void; children: React.ReactNode };

export function ScratchReveal({ onRevealed, children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const revealed = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const container = containerRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const r = container.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      canvas.style.width = `${r.width}px`;
      canvas.style.height = `${r.height}px`;
      ctx.scale(dpr, dpr);
      paint(r.width, r.height);
    };

    const paint = (w: number, h: number) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#3a0e1a");
      grad.addColorStop(0.5, "#c89b3b");
      grad.addColorStop(1, "#5a1322");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255,220,150,0.18)";
      for (let i = 0; i < 60; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.font = "italic 22px 'Cormorant Garamond', serif";
      ctx.textAlign = "center";
      ctx.fillText("✨ Scratch to reveal ✨", w / 2, h / 2 - 10);
      ctx.font = "14px serif";
      ctx.fillText("(drag your finger / mouse anywhere)", w / 2, h / 2 + 18);

      ctx.globalCompositeOperation = "destination-out";
    };

    const point = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const scratch = (e: PointerEvent) => {
      if (!drawing.current) return;
      const { x, y } = point(e);
      ctx.beginPath();
      ctx.arc(x, y, 38, 0, Math.PI * 2);
      ctx.fill();
      spawnSparkle(x, y);
      checkProgress();
    };

    const checkProgress = () => {
      if (revealed.current) return;
      const w = canvas.width, h = canvas.height;
      const data = ctx.getImageData(0, 0, w, h, { colorSpace: "srgb" }).data;
      let cleared = 0;
      const step = 40;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * step) {
        total++;
        if (data[i] < 30) cleared++;
      }
      const p = cleared / total;
      setProgress(p);
      if (p > 0.45) {
        revealed.current = true;
        canvas.style.transition = "opacity 0.7s ease";
        canvas.style.opacity = "0";
        setTimeout(onRevealed, 700);
      }
    };

    const spawnSparkle = (x: number, y: number) => {
      const s = document.createElement("span");
      s.className = "scratch-spark";
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      container.appendChild(s);
      setTimeout(() => s.remove(), 900);
    };

    const onDown = (e: PointerEvent) => { drawing.current = true; scratch(e); };
    const onUp = () => { drawing.current = false; };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", scratch);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);
    resize();

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", scratch);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
    };
  }, [onRevealed]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <style>{`
        .scratch-spark{position:absolute;width:8px;height:8px;border-radius:50%;
          background:radial-gradient(circle,#fff,#ffd86b 40%,transparent 70%);
          pointer-events:none;transform:translate(-50%,-50%);
          animation:spark 0.9s ease-out forwards;z-index:5;}
        @keyframes spark{0%{opacity:1;transform:translate(-50%,-50%) scale(0.5)}
          100%{opacity:0;transform:translate(-50%,-50%) scale(2.2) translateY(-30px)}}
      `}</style>
      {children}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 cursor-crosshair touch-none" />
      {progress < 0.45 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-xs tracking-[0.3em] uppercase text-gold/90">
          {Math.round(progress * 220)}% revealed
        </div>
      )}
    </div>
  );
}
