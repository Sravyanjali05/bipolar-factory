"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCounter(target: number, duration: number, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);
  return count;
}

const PILLARS = [
  {
    id: "01",
    title: "Neural Architecture Design",
    desc: "We architect transformer models, attention mechanisms, and embedding pipelines optimized for real-world inference.",
    accent: "cyan",
  },
  {
    id: "02",
    title: "Systems Intelligence",
    desc: "From distributed inference clusters to edge-deployed models — we build the infrastructure that makes AI production-ready.",
    accent: "magenta",
  },
  {
    id: "03",
    title: "Adaptive Learning Systems",
    desc: "RLHF pipelines, fine-tuning workflows, and continuous learning systems that improve with every data point.",
    accent: "amber",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const years = useCounter(6, 1500, isInView);
  const models = useCounter(47, 1500, isInView);
  const engineers = useCounter(18, 1200, isInView);

  return (
    <section id="about" ref={ref} className="relative py-32 bg-void-2 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid-md opacity-100 pointer-events-none" />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-64 h-64 border-r border-t border-cyan/10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border-l border-b border-magenta/10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-8 h-px bg-cyan" />
          <span className="font-mono text-xs text-cyan tracking-[0.3em] uppercase">
            00 — About
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left — big statement */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(48px,7vw,96px)] leading-[0.9] tracking-wide text-text-primary mb-8"
            >
              WE DON&apos;T BUILD
              <br />
              <span className="gradient-text-hot">FEATURES.</span>
              <br />
              WE BUILD
              <br />
              <span className="text-cyan glow-cyan">MINDS.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-text-secondary text-lg leading-relaxed mb-10 max-w-md"
            >
              Bipolar Factory is a research-forward AI engineering lab. We take problems that
              seem intractable and build systems — neural, distributed, adaptive — that make
              them tractable.
            </motion.p>

            {/* Stats counters */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-6"
            >
              {[
                { val: years, suffix: "yr", label: "In Operation" },
                { val: models, suffix: "+", label: "Models Shipped" },
                { val: engineers, suffix: "", label: "Core Engineers" },
              ].map((s, i) => (
                <div key={i} className="flex flex-col border-t border-border pt-4">
                  <span className="font-display text-4xl text-cyan tracking-wider">
                    {s.val}{s.suffix}
                  </span>
                  <span className="font-mono text-xs text-text-muted tracking-widest uppercase mt-1">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — pillars */}
          <div className="flex flex-col gap-6">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className="card-glow rounded-sm p-6 group relative overflow-hidden"
                style={{
                  borderColor:
                    p.accent === "magenta"
                      ? "rgba(255,32,96,0.1)"
                      : p.accent === "amber"
                      ? "rgba(255,215,0,0.1)"
                      : undefined,
                }}
              >
                <span className="cap-number">{p.id}</span>
                <div
                  className="inline-block font-mono text-xs tracking-widest mb-3 uppercase"
                  style={{
                    color:
                      p.accent === "magenta"
                        ? "#ff2060"
                        : p.accent === "amber"
                        ? "#ffd700"
                        : "#00f0ff",
                  }}
                >
                  {p.id}
                </div>
                <h3 className="font-display text-xl tracking-wider text-text-primary mb-2">
                  {p.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
                {/* Hover line */}
                <div
                  className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{
                    background:
                      p.accent === "magenta"
                        ? "#ff2060"
                        : p.accent === "amber"
                        ? "#ffd700"
                        : "#00f0ff",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
