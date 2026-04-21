"use client";

import { motion } from "framer-motion";

const CAPABILITIES = [
  {
    id: "01",
    tag: "FOUNDATION",
    title: "LLM Fine-Tuning",
    desc: "Custom instruction-tuning, RLHF alignment, and domain adaptation pipelines for production-grade language models.",
    tech: ["LoRA", "QLoRA", "DPO", "SFT"],
    accent: "#00f0ff",
  },
  {
    id: "02",
    tag: "INFERENCE",
    title: "Real-time AI APIs",
    desc: "Sub-20ms inference APIs with streaming, batching, quantization, and auto-scaling across multi-cloud infrastructure.",
    tech: ["vLLM", "TensorRT", "ONNX", "Triton"],
    accent: "#ff2060",
  },
  {
    id: "03",
    tag: "MULTIMODAL",
    title: "Vision-Language Systems",
    desc: "End-to-end multimodal architectures combining vision encoders and language decoders for complex reasoning tasks.",
    tech: ["CLIP", "LLaVA", "SAM", "DINO"],
    accent: "#ffd700",
  },
  {
    id: "04",
    tag: "AGENTS",
    title: "Autonomous AI Agents",
    desc: "Tool-use agents, memory systems, and multi-agent orchestration frameworks that complete complex, multi-step tasks.",
    tech: ["ReAct", "LangGraph", "Autogen", "MCP"],
    accent: "#00f0ff",
  },
  {
    id: "05",
    tag: "DATA",
    title: "Training Data Engineering",
    desc: "Synthetic data generation, deduplication, quality filtering, and annotation pipelines at billion-token scale.",
    tech: ["Spark", "dbt", "Label Studio", "FiftyOne"],
    accent: "#ff2060",
  },
  {
    id: "06",
    tag: "EVAL",
    title: "AI Evaluation Systems",
    desc: "Automated red-teaming, benchmark suites, regression testing, and human-in-the-loop evaluation frameworks.",
    tech: ["Evals", "LM Harness", "Ragas", "HELM"],
    accent: "#ffd700",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-32 bg-void overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-cyan/[0.03] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-magenta" />
              <span className="font-mono text-xs text-magenta tracking-[0.3em] uppercase">
                01 — Capabilities
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-wide text-text-primary"
            >
              WHAT WE
              <br />
              <span className="gradient-text-hot">ENGINEER</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-text-secondary text-sm leading-relaxed max-w-xs font-mono"
          >
            Six core competencies. One goal: AI systems that work
            in the real world, at scale, under pressure.
          </motion.p>
        </div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {CAPABILITIES.map((cap) => (
            <motion.div
              key={cap.id}
              variants={cardVariants}
              className="card-glow rounded-sm p-7 group relative overflow-hidden cursor-none"
              style={
                { "--accent": cap.accent } as React.CSSProperties
              }
            >
              {/* Large number bg */}
              <span
                className="absolute top-3 right-4 font-display text-[80px] leading-none pointer-events-none transition-opacity duration-300 group-hover:opacity-100"
                style={{ color: `${cap.accent}10` }}
              >
                {cap.id}
              </span>

              {/* Tag */}
              <div className="tag mb-5" style={{ color: cap.accent, borderColor: `${cap.accent}30`, background: `${cap.accent}10` }}>
                {cap.tag}
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl tracking-wider text-text-primary mb-3 leading-tight">
                {cap.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6">{cap.desc}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {cap.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-widest uppercase px-2 py-1 border rounded-sm"
                    style={{
                      borderColor: `${cap.accent}20`,
                      color: cap.accent,
                      background: `${cap.accent}08`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Hover bottom line */}
              <div
                className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
                style={{ background: cap.accent }}
              />

              {/* Hover corner dot */}
              <div
                className="absolute top-4 left-4 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: cap.accent, boxShadow: `0 0 8px ${cap.accent}` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <a href="#ai-demo" className="btn-primary">
            See It In Action — Try NOVA →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
