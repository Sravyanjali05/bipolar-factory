"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const HEADLINE_WORDS = ["SYSTEMS", "THAT", "THINK."];
const STATS = [
  { value: "47+", label: "AI Models Deployed" },
  { value: "99.2%", label: "Uptime SLA" },
  { value: "3.2B+", label: "Parameters Fine-tuned" },
  { value: "12ms", label: "Avg Inference Latency" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [typed, setTyped] = useState("");
  const SUBTITLE = "AI-first engineering lab building intelligent systems at the edge.";

  /* ── Animated grid canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const CELL = 60;
    let cols: number, rows: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.ceil(canvas.width / CELL) + 1;
      rows = Math.ceil(canvas.height / CELL) + 1;
    };
    resize();

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.005;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * CELL;
          const y = r * CELL;
          const dx = x - mouseRef.current.x;
          const dy = y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - dist / 280);
          const wave = Math.sin(c * 0.4 + t) * Math.cos(r * 0.4 + t) * 0.5 + 0.5;
          const alpha = 0.04 + influence * 0.35 + wave * 0.02;

          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,240,255,${alpha})`;
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ── Typewriter ── */
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= SUBTITLE.length) {
        setTyped(SUBTITLE.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 28);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden hex-bg">
      {/* Canvas Grid */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Scanline */}
      <div className="scanline z-10" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-cyan/[0.03] blur-3xl pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-magenta/[0.04] blur-3xl pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* System status bar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="status-dot" />
          <span className="font-mono text-xs text-text-secondary tracking-[0.2em] uppercase">
            System Online — v4.2.1 — Core Inference Active
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="mb-6 overflow-hidden">
          {HEADLINE_WORDS.map((word, i) => (
            <motion.div
              key={word}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.5 + i * 0.12,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="overflow-hidden"
            >
              <h1
                className={`font-display leading-[0.9] tracking-[0.02em] select-none ${
                  i === 2
                    ? "gradient-text-hot text-[clamp(72px,14vw,200px)]"
                    : "text-[clamp(72px,14vw,200px)] text-text-primary"
                }`}
              >
                {word}
              </h1>
            </motion.div>
          ))}
        </div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mb-12 max-w-xl"
        >
          <p className="font-mono text-sm text-text-secondary tracking-wide leading-relaxed">
            <span className="text-cyan">&gt; </span>
            {typed}
            <span className="blink text-cyan">█</span>
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex flex-wrap gap-4 mb-24"
        >
          <a href="#ai-demo" className="btn-primary">
            Try NOVA AI →
          </a>
          <a href="#capabilities" className="btn-secondary">
            Explore Systems
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border pt-8"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 + i * 0.1 }}
              className="flex flex-col gap-1"
            >
              <span className="font-display text-3xl tracking-wider gradient-text-cyan">
                {stat.value}
              </span>
              <span className="font-mono text-xs text-text-muted tracking-widest uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-cyan to-transparent"
        />
      </motion.div>
    </section>
  );
}
