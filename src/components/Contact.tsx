"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com", symbol: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com", symbol: "LI" },
  { label: "Twitter", href: "https://twitter.com", symbol: "TW" },
];

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "NOVA AI", href: "#ai-demo" },
  { label: "bipolarfactory.com", href: "https://www.bipolarfactory.com", external: true },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section id="contact" className="relative py-32 bg-void-2 overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid-lg opacity-100 pointer-events-none" />

        {/* Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan/[0.04] blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-cyan" />
            <span className="font-mono text-xs text-cyan tracking-[0.3em] uppercase">
              03 — Contact
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-display text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-wide text-text-primary mb-8"
              >
                LET&apos;S BUILD
                <br />
                <span className="gradient-text-cyan">SOMETHING</span>
                <br />
                <span className="text-magenta glow-magenta">IMPOSSIBLE.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-text-secondary leading-relaxed mb-10 max-w-sm"
              >
                Whether you have a hard AI problem, a system you need to scale,
                or just want to talk architecture — we&apos;re listening.
              </motion.p>

              <motion.a
                href="mailto:hello@bipolarfactory.com"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="font-display text-2xl tracking-widest gradient-text-hot block mb-10 hover:opacity-80 transition-opacity"
              >
                hello@bipolarfactory.com
              </motion.a>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex gap-4"
              >
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-border flex items-center justify-center font-mono text-xs text-text-secondary hover:border-cyan hover:text-cyan transition-all duration-200 rounded-sm"
                  >
                    {s.symbol}
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right — contact form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {[
                  { key: "name", label: "Name", placeholder: "Ada Lovelace", type: "text" },
                  { key: "email", label: "Email", placeholder: "ada@neural.dev", type: "email" },
                ].map((field) => (
                  <div key={field.key} className="flex flex-col gap-2">
                    <label className="font-mono text-xs text-text-muted tracking-widest uppercase">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      value={formState[field.key as keyof typeof formState]}
                      onChange={(e) =>
                        setFormState({ ...formState, [field.key]: e.target.value })
                      }
                      placeholder={field.placeholder}
                      required
                      className="bg-void border border-border rounded-sm px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cyan/50 transition-colors duration-200"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs text-text-muted tracking-widest uppercase">
                    Message
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your system, problem, or idea..."
                    required
                    rows={5}
                    className="bg-void border border-border rounded-sm px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cyan/50 transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary self-start mt-2"
                >
                  {submitted ? "Transmission Sent ✓" : "Send Transmission →"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-void border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 border border-cyan/40 rotate-45" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-cyan rounded-full" />
              </div>
            </div>
            <span className="font-display text-base tracking-[0.2em] text-text-secondary">
              BIPOLAR<span className="text-cyan">.</span>FACTORY
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                className="font-mono text-xs text-text-muted hover:text-cyan transition-colors tracking-widest uppercase"
              >
                {l.label} {l.external && "↗"}
              </a>
            ))}
          </div>

          <p className="font-mono text-xs text-text-muted tracking-wider">
            © 2024 Bipolar Factory. All systems nominal.
          </p>
        </div>
      </footer>
    </>
  );
}
