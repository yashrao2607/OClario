"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Layers, Cpu, Zap, Shield, Database, Code2, Terminal, Mic, Camera, MessageSquare, Brain, Monitor, FileCode, BookOpen } from "lucide-react";

// ─── Fade-up wrapper ──────────────────────────────────────────────
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Architecture Diagram Node ────────────────────────────────────
function DiagramNode({ icon: Icon, label, color, delay }: { icon: React.ElementType; label: string; color: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ scale: 1.06, borderColor: `${color}60` }}
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl font-mono text-xs font-medium cursor-default transition-all duration-200"
            style={{
                background: "#111317",
                border: `1px solid ${color}25`,
                color: color,
            }}
        >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}12` }}>
                <Icon size={16} style={{ color }} />
            </div>
            {label}
        </motion.div>
    );
}

// ─── Layer Group ──────────────────────────────────────────────────
function LayerGroup({ title, nodes, delay }: { title: string; nodes: { icon: React.ElementType; label: string; color: string }[]; delay: number }) {
    return (
        <FadeUp delay={delay} className="w-full">
            <div className="mb-3">
                <span className="mono-label text-[10px]">{title}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
                {nodes.map((node, i) => (
                    <DiagramNode key={node.label} icon={node.icon} label={node.label} color={node.color} delay={delay + i * 0.08} />
                ))}
            </div>
        </FadeUp>
    );
}

// ─── Connection Arrow ─────────────────────────────────────────────
function FlowArrow({ delay }: { delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.4 }}
            className="flex justify-center py-3"
        >
            <div className="flex flex-col items-center gap-1">
                <div className="w-px h-8" style={{ background: "linear-gradient(to bottom, rgba(107,140,255,0.4), rgba(107,140,255,0.1))" }} />
                <div className="w-2 h-2 rotate-45 border-r border-b" style={{ borderColor: "rgba(107,140,255,0.4)" }} />
            </div>
        </motion.div>
    );
}

// ─── Pipeline Step Card ───────────────────────────────────────────
function PipelineStep({ num, title, desc, details, delay }: { num: string; title: string; desc: string; details?: string[]; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ borderColor: "rgba(107,140,255,0.2)", boxShadow: "0 0 30px rgba(107,140,255,0.06)" }}
            className="card p-8 rounded-2xl transition-all duration-200"
        >
            <div className="flex items-start gap-4">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-[11px] font-semibold text-oc-accent flex-shrink-0"
                    style={{ background: "rgba(107,140,255,0.1)", border: "1px solid rgba(107,140,255,0.2)" }}
                >
                    {num}
                </div>
                <div className="flex-1">
                    <h3 className="font-display font-semibold text-lg text-oc-text mb-2">{title}</h3>
                    <p className="text-oc-muted text-sm leading-relaxed mb-3">{desc}</p>
                    {details && (
                        <div className="flex flex-wrap gap-2">
                            {details.map((d) => (
                                <span key={d} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-oc-surface-2 text-oc-muted border border-oc-border">
                                    {d}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

// ─── Reliability Card ─────────────────────────────────────────────
function ReliabilityCard({ title, items, delay }: { title: string; items: string[]; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ scale: 1.02, borderColor: "rgba(107,140,255,0.15)" }}
            className="card p-7 rounded-2xl transition-all duration-200"
            style={{ background: "#0F1116" }}
        >
            <h3 className="font-display font-semibold text-base text-oc-text mb-4">{title}</h3>
            <ul className="space-y-2.5">
                {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-oc-cyan mt-2 flex-shrink-0" />
                        <span className="text-sm text-oc-muted font-mono leading-relaxed">{item}</span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────
export default function ArchitecturePage() {
    return (
        <>
            {/* ═══ SECTION 1 — Architectural Philosophy ═══ */}
            <section className="min-h-[70vh] flex items-center" style={{ background: "#0B0C0F" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 40%, rgba(107,140,255,0.08), transparent 65%)" }} />
                <div className="container-oc mx-auto pt-40 pb-24 relative z-10 text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">System Architecture</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h1
                            className="font-display font-semibold text-oc-text leading-[1.1] tracking-tight-sm mb-6 mx-auto"
                            style={{ fontSize: "clamp(36px, 5vw, 56px)", maxWidth: "720px" }}
                        >
                            Built as an Intelligence System.
                            <br />
                            <span className="gradient-text">Not a Chatbot.</span>
                        </h1>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <p className="text-oc-text-2 mx-auto leading-relaxed" style={{ fontSize: "20px", maxWidth: "620px", opacity: 0.75 }}>
                            OClario orchestrates multiple windows, memory layers, and AI inference paths in real time — without breaking your interview flow.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 2 — System Overview Diagram ═══ */}
            <section className="section dot-grid" style={{ background: "#111317", backgroundSize: "24px 24px" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-16">
                            <p className="mono-label mb-4">System Overview</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                Five-Layer Intelligence Architecture
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="max-w-3xl mx-auto space-y-1">
                        <LayerGroup
                            title="↓ User Input Layer"
                            delay={0.1}
                            nodes={[
                                { icon: Camera, label: "Screenshot Capture", color: "#6B8CFF" },
                                { icon: Mic, label: "Speech Recognition", color: "#6B8CFF" },
                                { icon: MessageSquare, label: "Typed Chat", color: "#6B8CFF" },
                            ]}
                        />
                        <FlowArrow delay={0.25} />
                        <LayerGroup
                            title="↓ Orchestration Layer"
                            delay={0.3}
                            nodes={[
                                { icon: Monitor, label: "Window Manager", color: "#00E0C7" },
                                { icon: Database, label: "Session Manager", color: "#00E0C7" },
                                { icon: Layers, label: "Skill Prompt Injector", color: "#00E0C7" },
                            ]}
                        />
                        <FlowArrow delay={0.45} />
                        <LayerGroup
                            title="↓ Intelligence Layer"
                            delay={0.5}
                            nodes={[
                                { icon: Brain, label: "AI (Primary)", color: "#8B5CF6" },
                                { icon: Zap, label: "Fallback HTTP Path", color: "#8B5CF6" },
                            ]}
                        />
                        <FlowArrow delay={0.65} />
                        <LayerGroup
                            title="↓ Output Layer"
                            delay={0.7}
                            nodes={[
                                { icon: Terminal, label: "LLM Response Window", color: "#F59E0B" },
                                { icon: Code2, label: "Code Renderer", color: "#F59E0B" },
                                { icon: FileCode, label: "Markdown Engine", color: "#F59E0B" },
                            ]}
                        />
                        <FlowArrow delay={0.85} />
                        <LayerGroup
                            title="↓ Memory Layer"
                            delay={0.9}
                            nodes={[
                                { icon: Database, label: "Session Compression", color: "#EF4444" },
                                { icon: Cpu, label: "Important Event Extraction", color: "#EF4444" },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 3 — Multi-Window Orchestration ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: visual overlay mock */}
                        <FadeUp>
                            <div className="relative">
                                {/* Main command bar */}
                                <motion.div
                                    animate={{ y: [0, -3, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="mx-auto max-w-sm"
                                >
                                    <div className="card rounded-xl px-4 py-2.5 flex items-center gap-3 mb-3" style={{ background: "rgba(17,19,23,0.95)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                        <div className="w-5 h-5 rounded bg-oc-accent/20 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-oc-accent" />
                                        </div>
                                        <span className="text-xs font-mono text-oc-muted flex-1">oclario · main command bar</span>
                                        <span className="text-[10px] font-mono text-oc-cyan">⌘⇧S</span>
                                    </div>
                                </motion.div>

                                {/* Two windows side by side */}
                                <div className="flex gap-3 justify-center">
                                    {/* Chat */}
                                    <motion.div
                                        animate={{ y: [0, -4, 0] }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                                        className="card rounded-xl overflow-hidden w-44"
                                    >
                                        <div className="px-3 py-2 flex items-center gap-1.5" style={{ background: "#0B0C0F", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                            <MessageSquare size={10} className="text-oc-muted" />
                                            <span className="text-[10px] font-mono text-oc-muted">Chat</span>
                                        </div>
                                        <div className="p-3 space-y-2" style={{ background: "#111317" }}>
                                            <div className="h-1.5 rounded bg-white/5 w-4/5" />
                                            <div className="h-1.5 rounded bg-white/5 w-full" />
                                            <div className="h-1.5 rounded bg-oc-accent/15 w-3/5" />
                                        </div>
                                    </motion.div>

                                    {/* LLM Response */}
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                                        className="card rounded-xl overflow-hidden w-44"
                                    >
                                        <div className="px-3 py-2 flex items-center gap-1.5" style={{ background: "#0B0C0F", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                            <Code2 size={10} className="text-oc-muted" />
                                            <span className="text-[10px] font-mono text-oc-muted">LLM Response</span>
                                        </div>
                                        <div className="p-3 space-y-2" style={{ background: "#111317" }}>
                                            <div className="h-1.5 rounded bg-oc-cyan/15 w-full" />
                                            <div className="h-1.5 rounded bg-oc-cyan/10 w-4/5" />
                                            <div className="code-bg p-2 rounded text-[9px] font-mono text-oc-cyan">def solve():</div>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Hidden speech worker indicator */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="mt-3 mx-auto max-w-xs text-center"
                                >
                                    <span className="text-[10px] font-mono text-oc-muted opacity-50">
                                        + Hidden Speech Worker (background)
                                    </span>
                                </motion.div>
                            </div>
                        </FadeUp>

                        {/* Right: technical details */}
                        <div>
                            <FadeUp>
                                <p className="mono-label mb-4">Window System</p>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight">
                                    Multi-Window Orchestration
                                </h2>
                            </FadeUp>
                            <div className="space-y-4">
                                {[
                                    "Always-on-top enforcement",
                                    "Cross-workspace visibility handling",
                                    "Click-through interaction toggling",
                                    "Window gap and binding logic",
                                    "Active display auto-detection",
                                ].map((item, i) => (
                                    <motion.div
                                        key={item}
                                        initial={{ opacity: 0, x: 16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                        className="flex items-center gap-4 py-3 px-4 rounded-lg transition-colors duration-150 hover:bg-oc-accent/5"
                                        style={{ borderLeft: "2px solid rgba(107,140,255,0.3)" }}
                                    >
                                        <span className="font-display font-medium text-base text-oc-text-2">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 4 — Intelligence Pipeline ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-16">
                            <p className="mono-label mb-4">Intelligence Pipeline</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                From Capture to Response
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="max-w-2xl mx-auto space-y-4">
                        <PipelineStep num="01" title="Capture Event Triggered" desc="Global shortcut captures the active display. Screenshot sent as inline data." delay={0.1} />
                        <PipelineStep num="02" title="Skill Prompt Injection" desc="Active skill context (DSA mode) injected as system instruction." details={["DSA", "Behavioral"]} delay={0.15} />
                        <PipelineStep num="03" title="Conversation Context Retrieval" desc="Recent and important events extracted from session memory." delay={0.2} />
                        <PipelineStep num="04" title="AI Call" desc="Image or text request sent via primary SDK path. Fallback HTTPS path available." details={["SDK Path", "HTTP Fallback", "Retry Logic"]} delay={0.25} />
                        <PipelineStep num="05" title="Response Parsing" desc="Markdown split, code block extraction, language fence enforcement." details={["Markdown", "Code Fences", "Language Lock"]} delay={0.3} />
                        <PipelineStep num="06" title="Session Logging" desc="Interaction logged to session memory. Context maintained for future requests." delay={0.35} />
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 5 — Reliability & Fallback ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-16">
                            <p className="mono-label mb-4">Reliability</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                Built to Never Fail You
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <ReliabilityCard
                            title="Dual Request Path"
                            items={["Primary SDK path", "Raw HTTPS fallback", "Automatic path switching"]}
                            delay={0.1}
                        />
                        <ReliabilityCard
                            title="Retry + Timeout"
                            items={["Automatic retry logic", "Network diagnostics", "Connectivity checks"]}
                            delay={0.2}
                        />
                        <ReliabilityCard
                            title="Safe Fallback"
                            items={["Local fallback responses", "Graceful degradation", "Never crashes under pressure"]}
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 6 — Session Memory Engine ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: animated flow */}
                        <FadeUp>
                            <div className="space-y-3">
                                {[
                                    { label: "User Input", color: "#6B8CFF" },
                                    { label: "Message Event", color: "#6B8CFF" },
                                    { label: "Event Store", color: "#00E0C7" },
                                    { label: "Important Extractor", color: "#00E0C7" },
                                    { label: "Memory Compression", color: "#8B5CF6" },
                                    { label: "Summary Generator", color: "#8B5CF6" },
                                ].map((step, i) => (
                                    <motion.div
                                        key={step.label}
                                        initial={{ opacity: 0, x: -16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                    >
                                        <div className="flex items-center gap-3">
                                            {i > 0 && (
                                                <div className="w-6 flex justify-center">
                                                    <div className="w-px h-4" style={{ background: `${step.color}40` }} />
                                                </div>
                                            )}
                                        </div>
                                        <div
                                            className="flex items-center gap-3 px-4 py-2.5 rounded-lg font-mono text-xs"
                                            style={{ background: `${step.color}08`, border: `1px solid ${step.color}20`, color: step.color }}
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: step.color }} />
                                            {step.label}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </FadeUp>

                        {/* Right: explanation */}
                        <div>
                            <FadeUp>
                                <p className="mono-label mb-4">Session Engine</p>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-6 leading-tight">
                                    Context That Gets Smarter
                                </h2>
                                <p className="text-oc-muted leading-relaxed mb-6">
                                    OClario tracks structured interaction events, maintains high-signal context, and compresses memory when thresholds are exceeded.
                                </p>
                                <div className="space-y-3">
                                    {["Skill prompt initialization", "Recent + important event extraction", "Session summary generation", "Memory compression & maintenance", "Session clear & re-initialization"].map((item, i) => (
                                        <motion.div
                                            key={item}
                                            initial={{ opacity: 0, x: 12 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.06 }}
                                            className="flex items-center gap-3 text-sm text-oc-text-2"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-oc-cyan flex-shrink-0" />
                                            {item}
                                        </motion.div>
                                    ))}
                                </div>
                            </FadeUp>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 7 — Developer Transparency ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto text-center">
                    <FadeUp>
                        <p className="mono-label mb-4">Tech Stack</p>
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-12">
                            Transparent Infrastructure
                        </h2>
                    </FadeUp>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto mb-10">
                        {[
                            { name: "Electron", desc: "Desktop runtime" },
                            { name: "Node.js", desc: "Backend engine" },
                            { name: "AI Model", desc: "Fast inference" },
                            { name: "Azure Speech", desc: "Voice recognition" },
                            { name: "PrismJS", desc: "Syntax highlight" },
                            { name: "Winston", desc: "Structured logging" },
                        ].map((tech, i) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="card p-4 rounded-xl text-center transition-all duration-200 hover:border-oc-accent/20"
                            >
                                <p className="font-mono text-xs font-semibold text-oc-text mb-1">{tech.name}</p>
                                <p className="text-[10px] text-oc-muted uppercase tracking-widest">{tech.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <FadeUp delay={0.2}>
                        <p className="text-oc-muted text-sm italic opacity-60">
                            &ldquo;Built for engineers. Not marketers.&rdquo;
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 8 — Final CTA ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">System Intelligence</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h2
                            className="font-display font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight mx-auto"
                            style={{ fontSize: "clamp(28px, 4vw, 48px)", maxWidth: "600px" }}
                        >
                            Intelligence is a system.
                            <br />
                            <span className="gradient-text">Use one.</span>
                        </h2>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="#download" className="btn-primary text-base px-7 h-12">
                                <Download size={18} />
                                Download OClario
                            </a>
                            <Link href="/" className="btn-ghost text-base px-7 h-12">
                                View Docs <ArrowRight size={16} />
                            </Link>
                        </div>
                    </FadeUp>
                    <FadeUp delay={0.3}>
                        <p className="mt-6 text-xs text-oc-muted opacity-50">macOS · Windows · Electron app · Free beta</p>
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
