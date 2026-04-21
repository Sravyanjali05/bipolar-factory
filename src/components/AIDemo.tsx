"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Role = "user" | "assistant";
interface Message {
  role: Role;
  content: string;
}

// ── Keyword-matched response map ────────────────────────────────────────────
const RESPONSE_MAP: { keywords: string[]; response: string }[] = [
  {
    keywords: ["bipolar factory", "who are you", "what are you", "what is this", "about"],
    response:
      "I am NOVA — the core reasoning intelligence built by Bipolar Factory. We are an AI-first engineering lab specializing in neural architecture design, distributed inference systems, and adaptive learning pipelines. Everything here is built to push the boundaries of what intelligent systems can do in production.",
  },
  {
    keywords: ["transformer", "attention", "self-attention", "mechanism"],
    response:
      "Transformer attention is the foundational operation that allows each token to dynamically weight its relationship to every other token in the sequence. The scaled dot-product attention computes Q·Kᵀ/√dₖ, applies softmax to get a probability distribution, then multiplies by V. Multi-head attention runs this in parallel across h heads, letting the model attend to different representation subspaces simultaneously — capturing both syntactic and semantic structure.",
  },
  {
    keywords: ["fine-tune", "fine tuning", "finetuning", "finetune", "sft", "rlhf"],
    response:
      "Fine-tuning adapts a pretrained model to a specific domain or task. The modern stack typically starts with Supervised Fine-Tuning (SFT) on curated instruction-response pairs, then applies RLHF — training a reward model on human preference data, then optimizing the policy via PPO or Direct Preference Optimization (DPO). Parameter-efficient methods like LoRA and QLoRA let you fine-tune billions of parameters by updating only low-rank decomposition matrices, dramatically reducing VRAM requirements.",
  },
  {
    keywords: ["rag", "retrieval", "retrieval augmented", "difference", "vs"],
    response:
      "RAG (Retrieval-Augmented Generation) injects relevant context at inference time by retrieving chunks from a vector store — the model weights stay frozen. Fine-tuning bakes knowledge into the weights during training. RAG excels at keeping facts current and traceable; fine-tuning wins on style, format, and task-specific behavior. In production systems, you often combine both: fine-tune for persona and reasoning patterns, use RAG for grounding in live data.",
  },
  {
    keywords: ["llm", "large language model", "language model", "gpt", "claude"],
    response:
      "Large Language Models are autoregressive transformers trained on next-token prediction at massive scale. The emergent capabilities — reasoning, code synthesis, instruction-following — arise from scale interactions between model depth, training compute, and data diversity. Modern LLMs are typically decoder-only transformers with rotary position embeddings, grouped-query attention, and SwiGLU activations. Alignment techniques like RLHF and Constitutional AI then steer raw capability toward safe, useful behavior.",
  },
  {
    keywords: ["neural network", "deep learning", "architecture", "layers"],
    response:
      "Neural network architectures are systems of parameterized computational graphs trained via gradient descent. The key design decisions — depth, width, skip connections, normalization strategy, activation functions — determine the inductive biases of the model. Modern architectures favor pre-normalization (LayerNorm before attention), residual streams that preserve gradient flow through hundreds of layers, and Flash Attention for memory-efficient computation.",
  },
  {
    keywords: ["vector", "embedding", "semantic search", "similarity"],
    response:
      "Embeddings map discrete tokens or documents into dense continuous vector spaces where semantic similarity corresponds to geometric proximity. The quality of a vector space is measured by how well it preserves task-relevant structure. Modern embedding models like text-embedding-3 or BGE produce 1536–3072 dimensional vectors. FAISS, Pinecone, and pgvector enable approximate nearest-neighbor search across billions of vectors in milliseconds using HNSW or IVF indices.",
  },
  {
    keywords: ["agent", "agentic", "autonomous", "tool use", "function calling"],
    response:
      "Agentic AI systems combine a language model with tool-use capabilities — enabling autonomous multi-step task completion. The ReAct loop (Reason → Act → Observe) grounds model reasoning in real-world feedback. Modern frameworks like LangGraph model agents as stateful graphs with conditional edges, enabling complex branching workflows, parallel sub-agents, and human-in-the-loop checkpoints. The hard problems are context management, error recovery, and preventing compounding mistakes over long horizons.",
  },
  {
    keywords: ["inference", "latency", "speed", "fast", "optimize", "throughput"],
    response:
      "Inference optimization is a multi-layer problem: model quantization (INT8/FP4) reduces memory bandwidth by 2–4×; continuous batching maximizes GPU utilization across variable-length requests; speculative decoding uses a small draft model to propose tokens that the large model verifies in parallel. At the systems level, tensor parallelism splits model layers across GPUs, while KV-cache management directly determines max concurrent requests. Combined, these techniques bring p99 latency from seconds to sub-20ms at scale.",
  },
  {
    keywords: ["hello", "hi", "hey", "greetings", "good morning", "good evening"],
    response:
      "Greetings. NOVA core systems are fully operational. I am Bipolar Factory's primary reasoning interface — designed for high-signal, low-latency interaction. What would you like to explore today?",
  },
  {
    keywords: ["thank", "thanks", "appreciate", "great", "awesome", "good"],
    response:
      "Acknowledged. Signal received and processed. NOVA is continuously refining its response topology based on interaction patterns. What else can I help you reason through?",
  },
  {
    keywords: ["help", "what can you do", "capabilities", "features"],
    response:
      "NOVA is equipped to reason across: neural architecture design, LLM fine-tuning workflows, inference optimization, agentic systems, vector search infrastructure, and AI evaluation frameworks. I can also discuss Bipolar Factory's core capabilities and engineering philosophy. What domain would you like to explore?",
  },
];

const FALLBACK_RESPONSES = [
  "I am NOVA — an AI reasoning core built by Bipolar Factory. Your query has been processed through my inference stack. This is a demonstration of real-world AI interaction system design.",
  "Processing your input against my knowledge graph... Bipolar Factory engineers intelligent systems that operate at the intersection of neural architecture and distributed infrastructure. Ask me about specific AI topics for a more targeted response.",
  "Query analyzed. My neural pathways associate this with complex system design patterns. At Bipolar Factory, we build AI that operates reliably at scale — not just in demos, but in production environments handling millions of requests.",
  "Reasoning module activated. This response represents the kind of intelligent, context-aware interaction that Bipolar Factory builds into every system. What specific aspect of AI engineering can I elaborate on?",
  "Signal received and decoded. I operate as a demonstration of conversational AI architecture — stateful, context-aware, and designed for low-latency response. Bipolar Factory specializes in making systems like this production-ready.",
];

function generateFakeResponse(message: string): string {
  const lower = message.toLowerCase();

  for (const entry of RESPONSE_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response;
    }
  }

  // Deterministic fallback selection based on message length
  const index = message.length % FALLBACK_RESPONSES.length;
  return FALLBACK_RESPONSES[index];
}

// Simulate realistic thinking delay (800ms – 1800ms)
function getThinkingDelay(message: string): number {
  const base = 800;
  const variable = (message.length % 10) * 100;
  return base + variable;
}

const SUGGESTED = [
  "What is Bipolar Factory?",
  "Explain transformer attention mechanisms",
  "How do you fine-tune an LLM?",
  "What's the difference between RAG and fine-tuning?",
];

const SYSTEM_LOG = [
  "NOVA Core v4.2.1 — Initialized",
  "Loading inference context...",
  "Reasoning module: ACTIVE",
  "Memory state: EPHEMERAL",
  "Safety layer: ENGAGED",
  "Ready for input.",
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-2 px-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-magenta"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
          transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

export default function AIDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [logLine, setLogLine] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Cycle system log lines
  useEffect(() => {
    const t = setInterval(() => {
      setLogLine((prev) => (prev + 1) % SYSTEM_LOG.length);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  // Auto-scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { role: "user", content: trimmed };
    const newMessages: Message[] = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const delay = getThinkingDelay(trimmed);
    setTimeout(() => {
      const responseText = generateFakeResponse(trimmed);
      setMessages([...newMessages, { role: "assistant", content: responseText }]);
      setLoading(false);
    }, delay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section id="ai-demo" className="relative py-32 bg-void-3 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid-md opacity-100 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-magenta/[0.04] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan/[0.04] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-amber" />
              <span className="font-mono text-xs text-amber tracking-[0.3em] uppercase">
                02 — AI Demo
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-wide text-text-primary"
            >
              TALK TO
              <br />
              <span className="text-amber glow-amber">NOVA</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-text-secondary leading-relaxed max-w-xs tracking-wide"
          >
            NOVA is Bipolar Factory&apos;s core reasoning AI. Ask it anything
            about AI systems, architectures, or the lab itself.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-[320px_1fr] gap-6"
        >
          {/* Left panel — system info */}
          <div className="flex flex-col gap-4">
            {/* Status panel */}
            <div className="card-glow rounded-sm p-5">
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <div className="status-dot" />
                <span className="font-mono text-xs text-cyan tracking-widest uppercase">
                  NOVA Online
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Model", value: "claude-3-5-haiku" },
                  { label: "Mode", value: "Reasoning" },
                  { label: "Context", value: "Ephemeral" },
                  { label: "Safety", value: "Engaged" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="font-mono text-xs text-text-muted tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-text-secondary">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* System log */}
              <div className="mt-4 pt-4 border-t border-border">
                <span className="font-mono text-xs text-text-muted uppercase tracking-widest block mb-2">
                  SYS LOG
                </span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={logLine}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-xs text-cyan/60"
                  >
                    &gt; {SYSTEM_LOG[logLine]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Suggested prompts */}
            <div className="card-glow rounded-sm p-5">
              <span className="font-mono text-xs text-text-muted uppercase tracking-widest block mb-3">
                Quick Prompts
              </span>
              <div className="flex flex-col gap-2">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    disabled={loading}
                    className="text-left font-mono text-xs text-text-secondary hover:text-cyan border border-border hover:border-cyan/30 rounded-sm p-3 transition-all duration-200 disabled:opacity-40"
                  >
                    <span className="text-cyan/50 mr-1">&gt;</span> {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel — terminal chat */}
          <div className="card-glow rounded-sm flex flex-col overflow-hidden" style={{ minHeight: "540px" }}>
            {/* Terminal header */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-void-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-magenta/60" />
                <div className="w-3 h-3 rounded-full bg-amber/60" />
                <div className="w-3 h-3 rounded-full bg-cyan/60" />
              </div>
              <span className="font-mono text-xs text-text-muted tracking-widest ml-2">
                NOVA — TERMINAL v4.2
              </span>
              <div className="ml-auto flex items-center gap-2">
                <div className="status-dot w-2 h-2" style={{ width: "6px", height: "6px" }} />
                <span className="font-mono text-xs text-text-muted">READY</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 font-mono text-sm"
              style={{ maxHeight: "400px" }}>
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-text-muted"
                >
                  <p className="text-cyan text-xs tracking-widest mb-4">
                    ── NOVA CORE INITIALIZED ──
                  </p>
                  {SYSTEM_LOG.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-xs text-text-muted mb-1"
                    >
                      <span className="text-cyan/40">[{String(i).padStart(2, "0")}]</span>{" "}
                      {line}
                    </motion.p>
                  ))}
                  <p className="text-cyan text-xs mt-4 tracking-widest">
                    ── INPUT READY ──
                  </p>
                </motion.div>
              )}

              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`rounded-sm p-4 text-sm leading-relaxed ${
                      msg.role === "user" ? "chat-user" : "chat-ai"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-xs tracking-widest uppercase"
                        style={{ color: msg.role === "user" ? "#00f0ff" : "#ff2060" }}
                      >
                        {msg.role === "user" ? "// USER" : "// NOVA"}
                      </span>
                    </div>
                    <p className="text-text-secondary">{msg.content}</p>
                  </motion.div>
                ))}
              </AnimatePresence>

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="chat-ai rounded-sm p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs tracking-widest uppercase text-magenta">
                      // NOVA
                    </span>
                    <span className="text-xs text-text-muted">PROCESSING...</span>
                  </div>
                  <TypingIndicator />
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border p-4 bg-void-2">
              <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <span className="font-mono text-cyan text-sm flex-shrink-0">&gt;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter query for NOVA..."
                  disabled={loading}
                  className="flex-1 bg-transparent font-mono text-sm text-text-primary placeholder:text-text-muted outline-none border-none disabled:opacity-50"
                  style={{ caretColor: "#00f0ff" }}
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="font-mono text-xs text-cyan border border-cyan/30 px-4 py-2 hover:bg-cyan/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed rounded-sm"
                >
                  SEND
                </button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* System note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-center font-mono text-xs text-text-muted"
        >
          <span className="text-cyan">NOVA</span> — Local inference engine active.{" "}
          <span className="text-text-muted">No external API required.</span>
        </motion.p>
      </div>
    </section>
  );
}
