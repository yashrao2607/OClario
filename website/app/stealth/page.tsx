"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Download, ArrowRight, Eye, EyeOff, Monitor, Shield, Fingerprint, Layers, Move, Maximize2 } from "lucide-react";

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

// ─── Interactive Toggle Demo ──────────────────────────────────────
function ClickThroughDemo() {
    const [clickThrough, setClickThrough] = useState(true);

    return (
        <div className="relative">
            {/* Browser mock */}
            <div className="card rounded-2xl overflow-hidden max-w-lg mx-auto" style={{ background: "#0B0C0F" }}>
                <div className="flex items-center px-4 py-3 gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28CA41" }} />
                    </div>
                    <span className="text-xs font-mono text-oc-muted ml-2">Interview Platform — Video Call</span>
                </div>
                <div className="p-8 relative" style={{ background: "#111317", minHeight: "200px" }}>
                    {/* Simulated interview content */}
                    <div className="space-y-3 mb-6">
                        <div className="h-2 rounded bg-white/5 w-3/4" />
                        <div className="h-2 rounded bg-white/5 w-full" />
                        <div className="h-2 rounded bg-white/5 w-2/3" />
                    </div>

                    {/* OClario overlay floating on top */}
                    <motion.div
                        animate={{ opacity: 1 }}
                        className="absolute top-4 right-4 w-44"
                    >
                        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(11,12,15,0.92)", border: "1px solid rgba(107,140,255,0.2)", backdropFilter: "blur(8px)" }}>
                            <div className="px-3 py-2 flex items-center gap-1.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                <span className="text-[9px] font-mono text-oc-accent">OClario</span>
                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-oc-cyan animate-pulse" />
                            </div>
                            <div className="p-2.5 text-[9px] font-mono text-oc-muted">
                                <div className="text-oc-cyan mb-1">→ HashMap approach</div>
                                <div>O(n) time, O(n) space</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Click ripple effect */}
                    <AnimatePresence>
                        {clickThrough && (
                            <motion.div
                                key="ripple"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: [0, 0.5, 0], scale: [0.5, 1.5, 2] }}
                                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                                className="absolute left-1/3 top-1/2 w-8 h-8 rounded-full border border-oc-cyan/30 pointer-events-none"
                            />
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Toggle button */}
            <div className="flex justify-center mt-6">
                <button
                    onClick={() => setClickThrough(!clickThrough)}
                    className="flex items-center gap-3 px-5 py-3 rounded-xl font-mono text-xs transition-all duration-200 cursor-pointer"
                    style={{
                        background: clickThrough ? "rgba(0,224,199,0.08)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${clickThrough ? "rgba(0,224,199,0.25)" : "rgba(255,255,255,0.08)"}`,
                        color: clickThrough ? "#00E0C7" : "#8A8F98",
                    }}
                >
                    {clickThrough ? <EyeOff size={14} /> : <Eye size={14} />}
                    Interaction: {clickThrough ? "Click-Through" : "Interactive"}
                </button>
            </div>
        </div>
    );
}

// ─── Icon Switcher Animation ──────────────────────────────────────
function IconSwitcher() {
    const [activeIcon, setActiveIcon] = useState(0);
    const icons = [
        { name: "Terminal", icon: "▸_", color: "#6B8CFF" },
        { name: "Activity Monitor", icon: "◎", color: "#00E0C7" },
        { name: "System Settings", icon: "⚙", color: "#8A8F98" },
    ];

    // Auto-advance
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIcon((prev) => (prev + 1) % icons.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [icons.length]);

    return (
        <div className="space-y-4">
            {icons.map((item, i) => (
                <motion.div
                    key={item.name}
                    animate={{
                        opacity: i === activeIcon ? 1 : 0.3,
                        scale: i === activeIcon ? 1.02 : 1,
                        borderColor: i === activeIcon ? `${item.color}40` : "rgba(255,255,255,0.06)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 px-5 py-3.5 rounded-xl cursor-pointer"
                    style={{ background: "#111317", border: "1px solid rgba(255,255,255,0.06)" }}
                    onClick={() => setActiveIcon(i)}
                >
                    <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{ background: `${item.color}15`, color: item.color }}
                    >
                        {item.icon}
                    </div>
                    <div>
                        <p className="font-mono text-xs text-oc-text font-medium">{item.name}</p>
                        <p className="text-[10px] text-oc-muted">
                            {i === activeIcon ? "Active disguise" : "Available"}
                        </p>
                    </div>
                    {i === activeIcon && (
                        <motion.span
                            layoutId="active-badge"
                            className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded"
                            style={{ background: `${item.color}15`, color: item.color }}
                        >
                            ACTIVE
                        </motion.span>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

// ─── Screen Share Comparison ──────────────────────────────────────
function ScreenShareComparison() {
    const [sharing, setSharing] = useState(false);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {/* Sharing ON */}
            <motion.div
                className="card rounded-2xl overflow-hidden cursor-pointer"
                style={{ background: "#0B0C0F", border: sharing ? "1px solid rgba(0,224,199,0.3)" : "1px solid rgba(255,255,255,0.06)" }}
                onClick={() => setSharing(true)}
                whileHover={{ scale: 1.02 }}
            >
                <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="font-mono text-xs text-oc-muted">Screen-Share: ON</span>
                </div>
                <div className="p-6 h-32 flex items-center justify-center relative">
                    <div className="space-y-2 w-full">
                        <div className="h-1.5 rounded bg-white/5 w-4/5" />
                        <div className="h-1.5 rounded bg-white/5 w-full" />
                    </div>
                    <motion.div
                        animate={{ opacity: sharing ? 0 : 1, x: sharing ? 20 : 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute top-3 right-3 w-16 h-12 rounded-lg"
                        style={{ background: "rgba(107,140,255,0.1)", border: "1px solid rgba(107,140,255,0.2)" }}
                    >
                        <div className="p-1.5 text-[7px] font-mono text-oc-accent">OClario</div>
                    </motion.div>
                    {sharing && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-3 right-3 text-[10px] font-mono text-oc-cyan"
                        >
                            Overlay hidden ✓
                        </motion.p>
                    )}
                </div>
            </motion.div>

            {/* Sharing OFF */}
            <motion.div
                className="card rounded-2xl overflow-hidden cursor-pointer"
                style={{ background: "#0B0C0F", border: !sharing ? "1px solid rgba(0,224,199,0.3)" : "1px solid rgba(255,255,255,0.06)" }}
                onClick={() => setSharing(false)}
                whileHover={{ scale: 1.02 }}
            >
                <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="font-mono text-xs text-oc-muted">Screen-Share: OFF</span>
                </div>
                <div className="p-6 h-32 flex items-center justify-center relative">
                    <div className="space-y-2 w-full">
                        <div className="h-1.5 rounded bg-white/5 w-4/5" />
                        <div className="h-1.5 rounded bg-white/5 w-full" />
                    </div>
                    <motion.div
                        animate={{ opacity: !sharing ? 1 : 0.3, x: !sharing ? 0 : -10 }}
                        transition={{ duration: 0.4 }}
                        className="absolute top-3 right-3 w-16 h-12 rounded-lg"
                        style={{ background: "rgba(107,140,255,0.1)", border: "1px solid rgba(107,140,255,0.2)" }}
                    >
                        <div className="p-1.5 text-[7px] font-mono text-oc-accent">OClario</div>
                    </motion.div>
                    {!sharing && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-3 right-3 text-[10px] font-mono text-oc-cyan"
                        >
                            Overlay restored ✓
                        </motion.p>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────
export default function StealthPage() {
    return (
        <>
            {/* ═══ SECTION 1 — The Stealth Philosophy ═══ */}
            <section className="min-h-[70vh] flex items-center relative" style={{ background: "#0B0C0F" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(107,140,255,0.06), transparent 65%)" }} />
                <div className="container-oc mx-auto pt-40 pb-24 relative z-10 text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">Stealth Mode</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h1
                            className="font-display font-semibold text-oc-text leading-[1.1] tracking-tight-sm mb-6 mx-auto"
                            style={{ fontSize: "clamp(36px, 5vw, 56px)", maxWidth: "720px" }}
                        >
                            Invisible When It Needs To Be.
                            <br />
                            <span className="gradient-text">Present When You Need It.</span>
                        </h1>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <p className="text-oc-text-2 mx-auto leading-relaxed" style={{ fontSize: "20px", maxWidth: "620px", opacity: 0.75, lineHeight: "1.6" }}>
                            OClario was designed as a real-time overlay system.
                            It respects pressure. It respects focus.
                            And it never interrupts the flow of your interview.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 2 — Always-On-Top Intelligence ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: laptop mock */}
                        <FadeUp>
                            <div className="card rounded-2xl overflow-hidden" style={{ background: "#0B0C0F" }}>
                                <div className="flex items-center px-4 py-3 gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28CA41" }} />
                                    </div>
                                    <span className="text-xs font-mono text-oc-muted ml-2">Interview Platform (Full Screen)</span>
                                </div>
                                <div className="p-6 relative" style={{ background: "#111317", minHeight: "220px" }}>
                                    {/* Interview content */}
                                    <div className="space-y-3 pr-20">
                                        <div className="h-2 rounded bg-white/5 w-4/5" />
                                        <div className="h-2 rounded bg-white/5 w-full" />
                                        <div className="h-2 rounded bg-white/5 w-3/4" />
                                        <div className="h-2 rounded bg-white/5 w-5/6 mt-4" />
                                        <div className="h-2 rounded bg-white/5 w-2/3" />
                                    </div>

                                    {/* OClario overlay */}
                                    <motion.div
                                        animate={{ y: [0, -3, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="absolute top-4 right-4 w-40 group"
                                    >
                                        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(11,12,15,0.95)", border: "1px solid rgba(107,140,255,0.25)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
                                            <div className="px-3 py-2 flex items-center gap-1.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                                <span className="text-[9px] font-mono text-oc-accent font-medium">OClario</span>
                                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-oc-cyan animate-pulse" />
                                            </div>
                                            <div className="p-2.5 text-[9px] font-mono text-oc-muted space-y-1">
                                                <div className="text-oc-cyan">→ Use HashMap</div>
                                                <div>O(n) time</div>
                                            </div>
                                        </div>
                                        {/* Hover tooltip */}
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono text-oc-muted bg-oc-bg px-2 py-1 rounded border border-oc-border">
                                            Re-asserted. Always-on-top.
                                        </div>
                                    </motion.div>

                                    {/* Reassert animation */}
                                    <motion.div
                                        animate={{ opacity: [0, 0.5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
                                        className="absolute top-3 right-3 w-42 h-24 rounded-xl pointer-events-none"
                                        style={{ border: "1px solid rgba(107,140,255,0.3)" }}
                                    />
                                </div>
                            </div>
                        </FadeUp>

                        {/* Right: details */}
                        <div>
                            <FadeUp>
                                <p className="mono-label mb-4">Window Enforcement</p>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight">
                                    Always-On-Top Intelligence
                                </h2>
                            </FadeUp>
                            <div className="space-y-3">
                                {[
                                    { icon: Monitor, text: "Always-on-top enforcement" },
                                    { icon: Shield, text: "Platform-aware window strategy" },
                                    { icon: Layers, text: "Re-assertion under focus shifts" },
                                    { icon: Maximize2, text: "Cross-workspace compatibility" },
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.text}
                                        initial={{ opacity: 0, x: 16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                        className="flex items-center gap-4 py-3 px-4 rounded-lg transition-colors duration-150 hover:bg-oc-accent/5 group"
                                        style={{ borderLeft: "2px solid rgba(107,140,255,0.3)" }}
                                    >
                                        <item.icon size={16} className="text-oc-muted group-hover:text-oc-accent transition-colors" />
                                        <span className="font-display font-medium text-base text-oc-text-2">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 3 — Click-Through Invisibility ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-12">
                            <p className="mono-label mb-4">Interaction Control</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-4">
                                Click-Through Invisibility
                            </h2>
                            <p className="text-oc-muted max-w-lg mx-auto">
                                Click-through mode allows your interview platform to receive input — while OClario remains visible.
                            </p>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.15}>
                        <ClickThroughDemo />
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 4 — Process Disguise System ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: icon switcher */}
                        <FadeUp>
                            <IconSwitcher />
                        </FadeUp>

                        {/* Right: explanation */}
                        <div>
                            <FadeUp>
                                <p className="mono-label mb-4">Process Control</p>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight">
                                    Process Disguise System
                                </h2>
                            </FadeUp>
                            <div className="space-y-3">
                                {[
                                    { icon: Fingerprint, text: "Taskbar hiding" },
                                    { icon: Eye, text: "App name masking" },
                                    { icon: Layers, text: "Icon switching" },
                                    { icon: Shield, text: "Content protection attempts" },
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.text}
                                        initial={{ opacity: 0, x: 16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                        className="flex items-center gap-4 py-3 px-4 rounded-lg transition-colors duration-150 hover:bg-oc-accent/5"
                                        style={{ borderLeft: "2px solid rgba(255,255,255,0.08)" }}
                                    >
                                        <item.icon size={16} className="text-oc-muted" />
                                        <span className="font-display font-medium text-base text-oc-text-2">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 5 — Screen-Share Behavior ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-12">
                            <p className="mono-label mb-4">Adaptive Behavior</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-4">
                                Screen-Share Behavior Control
                            </h2>
                            <p className="text-oc-muted max-w-lg mx-auto">
                                When screen-sharing is detected, OClario adapts. When sharing ends, control returns instantly.
                            </p>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.15}>
                        <ScreenShareComparison />
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 6 — Precision Window Control ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto text-center">
                    <FadeUp>
                        <p className="mono-label mb-4">Precision Control</p>
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm mb-8">
                            Bound-Window Layout
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <div className="max-w-md mx-auto">
                            {/* Animated bound windows */}
                            <motion.div
                                animate={{ x: [0, 8, 0, -8, 0] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="space-y-2"
                            >
                                {/* Command bar */}
                                <div className="card rounded-lg px-4 py-2 flex items-center gap-2 mx-4" style={{ background: "rgba(17,19,23,0.95)" }}>
                                    <div className="w-3 h-3 rounded bg-oc-accent/20 flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-oc-accent" />
                                    </div>
                                    <span className="text-[10px] font-mono text-oc-muted flex-1">Command Bar</span>
                                    <Move size={10} className="text-oc-muted" />
                                </div>

                                {/* Two windows */}
                                <div className="flex gap-2 mx-2">
                                    <div className="card rounded-lg flex-1 p-3" style={{ background: "#0B0C0F" }}>
                                        <span className="text-[9px] font-mono text-oc-muted">Chat Window</span>
                                    </div>
                                    <div className="card rounded-lg flex-1 p-3" style={{ background: "#0B0C0F" }}>
                                        <span className="text-[9px] font-mono text-oc-muted">Response Window</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.2}>
                        <div className="flex flex-wrap justify-center gap-4 mt-10">
                            {["Bound-window layout", "Gap control", "Multi-display awareness"].map((item) => (
                                <span key={item} className="text-xs font-mono text-oc-muted px-3 py-1.5 rounded-lg bg-oc-surface border border-oc-border">
                                    {item}
                                </span>
                            ))}
                        </div>
                        <p className="mt-6 text-xs font-mono text-oc-muted opacity-40 italic">
                            &ldquo;Optimized for always-on-top usage, not traditional app behavior.&rdquo;
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 7 — Final CTA ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">Stealth Intelligence</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h2
                            className="font-display font-semibold text-oc-text tracking-tight-sm mb-8 leading-tight mx-auto"
                            style={{ fontSize: "clamp(28px, 4vw, 48px)", maxWidth: "560px" }}
                        >
                            Clarity Should Never
                            <br />
                            <span className="gradient-text">Be Visible.</span>
                        </h2>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="#download" className="btn-primary text-base px-7 h-12">
                                <Download size={18} />
                                Download OClario
                            </a>
                            <Link href="/architecture" className="btn-ghost text-base px-7 h-12">
                                View Architecture <ArrowRight size={16} />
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
