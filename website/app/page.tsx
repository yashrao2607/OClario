"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Download, Play, ArrowRight } from "lucide-react";

// ─── Mock UI overlay floating on the right side ───────────────────
function MockOverlay() {
  return (
    <div className="relative w-full max-w-sm">
      {/* LLM response window */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="card rounded-xl overflow-hidden shadow-2xl"
        style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(107,140,255,0.08)" }}
      >
        <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#0B0C0F", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 opacity-70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-70" />
          </div>
          <span className="font-mono text-xs text-oc-muted ml-2">OClario — LLM Response</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-oc-cyan animate-pulse" />
            <span className="font-mono text-xs text-oc-cyan opacity-70">Live</span>
          </div>
        </div>
        <div className="p-4 space-y-3" style={{ background: "#111317" }}>
          <p className="text-xs text-oc-muted font-mono">// DSA Mode › Arrays & Hashing</p>
          <div className="space-y-1.5">
            <div className="h-2 rounded bg-oc-accent/20 w-4/5" />
            <div className="h-2 rounded bg-oc-accent/15 w-full" />
            <div className="h-2 rounded bg-oc-accent/20 w-3/4" />
          </div>
          <div className="code-bg p-3 rounded text-xs font-mono text-oc-cyan leading-relaxed">
            <span className="text-oc-accent/80">def</span> twoSum<span className="text-oc-muted">(nums, target):</span><br />
            {'  '}<span className="text-oc-muted">seen = {"{}"}</span><br />
            {'  '}<span className="text-oc-accent/80">for</span> i, n <span className="text-oc-accent/80">in</span> enumerate<span className="text-oc-muted">(nums):</span><br />
            {'    '}diff = target - n<br />
            {'    '}<span className="text-oc-accent/80">if</span> diff <span className="text-oc-accent/80">in</span> seen:<br />
            {'      '}<span className="text-oc-accent/80">return</span> [seen[diff], i]
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-oc-muted font-mono">O(n) time · O(n) space</span>
            <span className="ml-auto text-xs bg-oc-cyan/10 text-oc-cyan px-2 py-0.5 rounded">Optimal</span>
          </div>
        </div>
      </motion.div>

      {/* Command bar floating above */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute -top-10 left-4 right-4 flex items-center gap-3 px-4 py-2.5 rounded-xl backdrop-blur-md"
        style={{ background: "rgba(17, 19, 23, 0.9)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="w-5 h-5 rounded bg-oc-accent/20 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-oc-accent" />
        </div>
        <span className="text-xs font-mono text-oc-muted flex-1">oclario · dsa · python · live</span>
        <span className="text-xs font-mono text-oc-cyan">⌘⇧S</span>
      </motion.div>

      {/* Screenshot capture highlight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ delay: 2, duration: 1.5, repeat: Infinity, repeatDelay: 5 }}
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{ border: "1px solid rgba(0, 224, 199, 0.5)", boxShadow: "inset 0 0 20px rgba(0,224,199,0.05)" }}
      />
    </div>
  );
}

// ─── Section: Intelligence Layer ─────────────────────────────────
function IntelligenceSection() {
  return (
    <section id="product" className="section" style={{ background: "#111317" }}>
      <div className="container-oc mx-auto text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mono-label mb-4"
        >
          Intelligence Layer
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl font-semibold text-oc-text leading-tight tracking-tight-sm"
        >
          The Interview Happens Above You.
          <br />
          <span className="gradient-text">Intelligence Happens Beside You.</span>
        </motion.h2>
      </div>

      {/* 3-window mockup */}
      <div className="container-oc mx-auto">
        <div className="relative flex flex-col lg:flex-row items-center gap-8 justify-center">
          {/* Main laptop/coding view */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="card rounded-2xl overflow-hidden flex-1 max-w-lg"
          >
            <div className="flex items-center px-4 py-3 gap-2" style={{ background: "#0B0C0F", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28CA41" }} />
              </div>
              <span className="font-mono text-xs text-oc-muted ml-2">Interview — Coding Problem</span>
            </div>
            <div className="p-6" style={{ background: "#111317" }}>
              <p className="text-xs font-mono text-oc-muted mb-3">{"// LeetCode 1: Two Sum"}</p>
              <p className="text-sm text-oc-text-2 leading-relaxed mb-4">
                Given an array of integers <code className="text-oc-cyan bg-oc-bg px-1 rounded text-xs">nums</code> and an integer <code className="text-oc-cyan bg-oc-bg px-1 rounded text-xs">target</code>, return indices of the two numbers such that they add up to target.
              </p>
              <div className="space-y-2">
                {[0.7, 0.9, 0.6, 0.85, 0.5].map((w, i) => (
                  <div key={i} className="h-1.5 rounded" style={{ background: "rgba(255,255,255,0.05)", width: `${w * 100}%` }} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right overlay — OClario response */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            animate={{ y: [0, -6, 0] }}
          >
            <div className="group relative cursor-pointer" title="Click-through enabled. Always-on-top enforced.">
              <div className="card rounded-xl overflow-hidden w-64">
                <div className="px-3 py-2.5 flex items-center gap-2" style={{ background: "#0B0C0F", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="text-xs font-mono text-oc-muted">OClario · Overlay</span>
                  <span className="ml-auto px-2 py-0.5 rounded text-xs bg-oc-accent/10 text-oc-accent font-mono">DSA</span>
                </div>
                <div className="p-4 text-xs font-mono space-y-2" style={{ background: "#0D0E11" }}>
                  <div className="text-oc-cyan">→ Use HashMap approach</div>
                  <div className="text-oc-muted">O(n) time, O(n) space</div>
                  <div className="text-oc-muted mt-2 text-[10px] leading-relaxed">Iterate once, store complement targets in map. Check membership in O(1).</div>
                </div>
              </div>
              {/* Hover tooltip */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-oc-muted font-mono whitespace-nowrap">
                Click-through enabled · Always-on-top enforced
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Workflow Timeline ───────────────────────────────────
function WorkflowSection() {
  const steps = [
    { num: "01", title: "Capture", desc: "Global shortcut triggers screenshot of active display. Area cropping available." },
    { num: "02", title: "Context Injection", desc: "Active skill prompt (DSA, behavioral) injected into AI system context." },
    { num: "03", title: "AI Analysis", desc: "Gemini processes screenshot + conversation history. Dual request paths for reliability." },
    { num: "04", title: "Structured Response", desc: "Markdown parsed, code fences extracted, language enforced, rendered in dedicated window." },
    { num: "05", title: "Session Memory", desc: "Interaction logged. Important events compressed. Context maintained across session." },
  ];

  return (
    <section id="how-it-works" className="section">
      <div className="container-oc mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mono-label mb-4">
            Workflow
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-display text-4xl font-semibold text-oc-text tracking-tight-sm">
            Real-Time Pipeline
          </motion.h2>
        </div>

        <div className="max-w-xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 relative"
            >
              {/* Left: number + connecting line */}
              <div className="flex flex-col items-center flex-shrink-0 w-10 relative">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-[11px] font-semibold text-oc-accent flex-shrink-0"
                  style={{ background: "rgba(107,140,255,0.1)", border: "1px solid rgba(107,140,255,0.2)" }}
                >
                  {step.num}
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 w-px mt-2 mb-2" style={{ background: "linear-gradient(to bottom, rgba(107,140,255,0.3), transparent)", minHeight: "40px" }} />
                )}
              </div>
              {/* Right: content */}
              <div className="pb-10">
                <p className="font-display font-semibold text-xl text-oc-text mb-2">{step.title}</p>
                <p className="text-oc-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section: Stealth / Under Pressure ───────────────────────────
function StealthSection() {
  const capabilities = [
    "Always-on-top enforcement",
    "Click-through invisibility",
    "Process disguise",
    "Screen-share protection",
    "Multi-window coordination",
  ];

  return (
    <section id="stealth" className="section" style={{ background: "#111317" }}>
      <div className="container-oc mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: capability list */}
          <div>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mono-label mb-4">Under Pressure</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="font-display text-4xl font-semibold text-oc-text tracking-tight-sm mb-10 leading-tight">
              Quiet dominance.
            </motion.h2>
            <div className="space-y-4">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-oc-cyan flex-shrink-0" />
                  <span className="font-display font-medium text-lg text-oc-text-2">{cap}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: overlay toggle animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="card rounded-2xl p-8 text-center" style={{ background: "#0B0C0F" }}>
              <p className="mono-label mb-6">Overlay State</p>
              <div className="space-y-4">
                {[
                  { label: "Always-on-top", active: true },
                  { label: "Click-through", active: true },
                  { label: "Screen-share hidden", active: true },
                  { label: "Process: Terminal", active: true },
                ].map(({ label, active }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="flex items-center justify-between px-4 py-3 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <span className="font-mono text-xs text-oc-muted">{label}</span>
                    <span className={`font-mono text-xs font-medium px-2 py-0.5 rounded ${active ? "bg-oc-cyan/10 text-oc-cyan" : "bg-oc-muted/10 text-oc-muted"}`}>
                      {active ? "ENABLED" : "OFF"}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Architecture Preview ───────────────────────────────
function ArchSection() {
  const nodes = [
    { id: "electron", label: "Electron", color: "#6B8CFF" },
    { id: "gemini", label: "Gemini AI", color: "#00E0C7" },
    { id: "azure", label: "Azure Speech", color: "#6B8CFF" },
    { id: "session", label: "Session Manager", color: "#8A8F98" },
    { id: "window", label: "Window Manager", color: "#8A8F98" },
  ];

  return (
    <section id="architecture-preview" className="section dot-grid" style={{ backgroundSize: "24px 24px" }}>
      <div className="container-oc mx-auto text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mono-label mb-4">
          Architecture
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="font-display text-4xl font-semibold text-oc-text tracking-tight-sm mb-3">
          Built for engineers who understand systems.
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-oc-muted mb-12 max-w-lg mx-auto">
          OClario is not a chatbot wrapper. It orchestrates multiple windows, memory layers, and AI paths in real time.
        </motion.p>

        {/* Node diagram */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {nodes.map((node, i) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="arch-node cursor-default"
              style={{ borderColor: `${node.color}30`, color: node.color }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: node.color, opacity: 0.7 }} />
              {node.label}
            </motion.div>
          ))}
        </div>

        <Link href="/architecture" className="btn-ghost">
          View Full Architecture <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

// ─── Section: Final CTA ───────────────────────────────────────────
function CTASection() {
  return (
    <section id="download" className="section" style={{ background: "#111317" }}>
      <div className="container-oc mx-auto text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mono-label mb-6">
          Precision Preparation
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight"
          style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
        >
          Interviews reward clarity.
          <br />Clarity rewards preparation.
          <br /><span className="gradient-text">Preparation rewards control.</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="btn-primary text-base px-7 h-12">
            <Download size={18} />
            Download OClario
          </button>
          <button className="btn-ghost text-base px-7 h-12">
            View Documentation <ArrowRight size={16} />
          </button>
        </motion.div>
        <p className="mt-6 text-xs text-oc-muted opacity-50">macOS · Windows · Electron app · Free beta</p>
      </div>
    </section>
  );
}

// ─── Main page ────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 80]);

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "#0B0C0F" }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-oc-glow pointer-events-none" />
        <div className="absolute inset-0 dot-grid pointer-events-none" style={{ backgroundSize: "24px 24px" }} />

        <div className="container-oc mx-auto pt-32 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 items-center gap-12 lg:gap-8">
            {/* Left: Text 60% */}
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="lg:col-span-3">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mono-label mb-6"
              >
                AI Interview Cracker
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-display font-semibold text-oc-text leading-[1.05] tracking-tight-sm mb-6"
                style={{ fontSize: "clamp(44px, 6vw, 72px)", letterSpacing: "-1%" }}
              >
                Crack Technical
                <br />Interviews.
                <br /><span className="gradient-text">In Real Time.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-oc-text-2 mb-10 leading-relaxed"
                style={{ fontSize: "20px", maxWidth: "560px", opacity: 0.75 }}
              >
                OClario is an AI Interview Cracker — a real-time intelligence layer that analyzes, responds, and adapts while your interview happens.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-4"
              >
                <a href="#download" className="btn-primary" style={{ height: "48px", padding: "0 28px", borderRadius: "10px", fontSize: "15px" }}>
                  <Download size={18} />
                  Download Beta
                </a>
                <button className="btn-ghost" style={{ height: "48px", padding: "0 24px", fontSize: "15px" }}>
                  <Play size={16} />
                  Watch 30s Demo
                </button>
              </motion.div>
            </motion.div>

            {/* Right: Animated mock 40% */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="lg:col-span-2 flex justify-center lg:justify-end pt-8 lg:pt-12"
            >
              <MockOverlay />
            </motion.div>
          </div>
        </div>
      </section>

      <IntelligenceSection />
      <WorkflowSection />
      <StealthSection />
      <ArchSection />
      <CTASection />
    </>
  );
}
