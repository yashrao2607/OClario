"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Download, ArrowRight, Check, ChevronDown, IndianRupee, TrendingUp, BookOpen, Clock, Zap, Shield, Brain, Target, Sparkles } from "lucide-react";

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

// ─── Pricing Card ─────────────────────────────────────────────────
function PricingCard({
    title,
    price,
    period,
    badge,
    savings,
    features,
    buttonText,
    isPrimary,
    delay,
}: {
    title: string;
    price: string;
    period: string;
    badge?: string;
    savings?: string;
    features: string[];
    buttonText: string;
    isPrimary: boolean;
    delay: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ y: -4, boxShadow: isPrimary ? "0 20px 60px rgba(107,140,255,0.15)" : "0 12px 40px rgba(0,0,0,0.3)" }}
            className="relative rounded-2xl p-12 transition-all duration-300 flex flex-col"
            style={{
                background: "#0F1116",
                border: isPrimary ? "1px solid rgba(107,140,255,0.3)" : "1px solid rgba(255,255,255,0.06)",
                boxShadow: isPrimary ? "0 0 40px rgba(107,140,255,0.08)" : "none",
            }}
        >
            {/* Badge */}
            {badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold font-mono"
                        style={{ background: "linear-gradient(135deg, #6B8CFF, #5A7BFF)", color: "#0B0C0F" }}>
                        <Sparkles size={12} />
                        {badge}
                    </div>
                </div>
            )}

            {/* Title */}
            <h3 className="font-display text-2xl font-semibold text-oc-text mb-6">{title}</h3>

            {/* Price */}
            <div className="flex items-baseline gap-1 mb-2">
                <span className="text-lg text-oc-muted">₹</span>
                <span className="font-display font-semibold text-oc-text" style={{ fontSize: "48px", lineHeight: 1 }}>{price}</span>
                <span className="text-oc-muted text-sm ml-1">/ {period}</span>
            </div>

            {/* Savings */}
            {savings && (
                <p className="text-sm font-mono text-oc-cyan mb-6 flex items-center gap-1.5">
                    <TrendingUp size={14} />
                    {savings}
                </p>
            )}
            {!savings && <div className="mb-6" />}

            {/* Features */}
            <ul className="space-y-3.5 mb-10 flex-1">
                {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                        <Check size={16} className="text-oc-cyan mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-oc-text-2 leading-relaxed">{feature}</span>
                    </li>
                ))}
            </ul>

            {/* Button */}
            <button
                className={`w-full flex items-center justify-center gap-2 h-12 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${isPrimary
                        ? "bg-oc-accent text-oc-bg hover:bg-oc-accent-hover hover:shadow-oc-glow hover:-translate-y-0.5"
                        : "border text-oc-text hover:border-oc-accent/40 hover:text-oc-accent hover:bg-oc-accent/5"
                    }`}
                style={!isPrimary ? { borderColor: "rgba(255,255,255,0.12)" } : {}}
            >
                {buttonText}
            </button>
        </motion.div>
    );
}

// ─── Value Block ──────────────────────────────────────────────────
function ValueBlock({ icon: Icon, title, body, delay }: { icon: React.ElementType; title: string; body: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.4 }}
            className="card p-7 rounded-2xl text-center transition-all duration-200 hover:border-oc-accent/15"
        >
            <div className="w-10 h-10 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(107,140,255,0.08)" }}>
                <Icon size={18} className="text-oc-accent" />
            </div>
            <h3 className="font-display font-semibold text-base text-oc-text mb-2">{title}</h3>
            <p className="text-sm text-oc-muted leading-relaxed">{body}</p>
        </motion.div>
    );
}

// ─── FAQ Item ─────────────────────────────────────────────────────
function FAQItem({ question, answer, delay }: { question: string; answer: string; delay: number }) {
    const [open, setOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="border-b"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
            >
                <span className="font-display font-medium text-base text-oc-text group-hover:text-oc-accent transition-colors pr-4">
                    {question}
                </span>
                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={18} className="text-oc-muted flex-shrink-0" />
                </motion.div>
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="text-sm text-oc-muted leading-relaxed pb-5 pr-8">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────
export default function PricingPage() {
    const features = [
        "Full AI Interview Cracker access",
        "Screenshot analysis",
        "Live speech intelligence",
        "Typed chat support",
        "Always-on-top overlay",
        "Stealth controls",
        "All architecture features",
    ];

    const faqItems = [
        {
            question: "Does it work on all platforms?",
            answer: "OClario is an Electron-based desktop application that runs on macOS and Windows. Linux compatibility is in development with some limitations noted in our documentation.",
        },
        {
            question: "Is it safe to use?",
            answer: "OClario runs locally on your machine. All processing is done through secure API connections. We implement content protection and stealth features to maintain your privacy.",
        },
        {
            question: "Does it record my data?",
            answer: "OClario does not record or store your interview sessions. Session memory exists only during runtime and is cleared when the app is closed. No data is transmitted to external servers beyond the AI inference calls.",
        },
        {
            question: "Can I cancel anytime?",
            answer: "Yes. You can cancel your subscription at any time. Your access continues until the end of your current billing period. No questions asked.",
        },
        {
            question: "Is yearly refundable?",
            answer: "We offer a 7-day refund window for yearly subscriptions if you are not satisfied. After 7 days, the subscription is non-refundable but can be cancelled at any time.",
        },
    ];

    return (
        <>
            {/* ═══ SECTION 1 — Access Philosophy ═══ */}
            <section className="min-h-[60vh] flex items-center relative" style={{ background: "#0B0C0F" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(107,140,255,0.06), transparent 65%)" }} />
                <div className="container-oc mx-auto pt-40 pb-16 relative z-10 text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">Access & Pricing</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h1
                            className="font-display font-semibold text-oc-text leading-[1.1] tracking-tight-sm mb-6 mx-auto"
                            style={{ fontSize: "clamp(36px, 5vw, 56px)", maxWidth: "720px" }}
                        >
                            Preparation Is Cheap.
                            <br />
                            <span className="gradient-text">Missed Opportunities Aren&apos;t.</span>
                        </h1>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <p className="text-oc-text-2 mx-auto leading-relaxed" style={{ fontSize: "20px", maxWidth: "560px", opacity: 0.75 }}>
                            One interview can change your career.
                            OClario is designed to increase clarity, confidence, and real-time performance under pressure.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ═══ SECTION 2 — Pricing Cards ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                        <PricingCard
                            title="Monthly Access"
                            price="200"
                            period="month"
                            features={features}
                            buttonText="Start Monthly"
                            isPrimary={false}
                            delay={0.1}
                        />
                        <PricingCard
                            title="Yearly Access"
                            price="2,000"
                            period="year"
                            badge="Most Chosen"
                            savings="Save ₹400 compared to monthly"
                            features={features}
                            buttonText="Get Yearly Access"
                            isPrimary={true}
                            delay={0.2}
                        />
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 3 — Why This Pricing Makes Sense ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-16">
                            <p className="mono-label mb-4">Value Logic</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                Why This Pricing Makes Sense
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <ValueBlock
                            icon={IndianRupee}
                            title="One Interview ≠ ₹200"
                            body="A single offer can increase your salary by lakhs per year. ₹200/month is less than one meal."
                            delay={0.1}
                        />
                        <ValueBlock
                            icon={BookOpen}
                            title="Tools Cost More"
                            body="Courses, coaching, mock interviews — often cost thousands. OClario gives real-time intelligence at a fraction."
                            delay={0.2}
                        />
                        <ValueBlock
                            icon={Clock}
                            title="Long-Term Wins"
                            body="Consistency builds confidence. Yearly access ensures you're ready — not scrambling before interviews."
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 4 — Comparison ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-16">
                            <p className="mono-label mb-4">The Difference</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                Clarity vs Chaos
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        {/* Without */}
                        <FadeUp delay={0.1}>
                            <div className="card rounded-2xl p-8" style={{ background: "#0B0C0F" }}>
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-red-500/60" />
                                    <h3 className="font-display font-semibold text-base text-oc-muted">Without OClario</h3>
                                </div>
                                <ul className="space-y-3.5">
                                    {[
                                        "Panic under pressure",
                                        "Forgetting edge cases",
                                        "Weak code explanations",
                                        "Poor structured answers",
                                    ].map((item) => (
                                        <li key={item} className="flex items-center gap-3">
                                            <span className="w-4 h-px bg-red-500/30 flex-shrink-0" />
                                            <span className="text-sm text-oc-muted">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </FadeUp>

                        {/* With */}
                        <FadeUp delay={0.2}>
                            <div className="card rounded-2xl p-8" style={{ background: "#0B0C0F", border: "1px solid rgba(0,224,199,0.15)" }}>
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-oc-cyan" />
                                    <h3 className="font-display font-semibold text-base text-oc-text">With OClario</h3>
                                </div>
                                <ul className="space-y-3.5">
                                    {[
                                        "Structured solutions",
                                        "Real-time clarification",
                                        "Strong technical articulation",
                                        "Calm, controlled delivery",
                                    ].map((item) => (
                                        <li key={item} className="flex items-center gap-3">
                                            <Check size={14} className="text-oc-cyan flex-shrink-0" />
                                            <span className="text-sm text-oc-text-2">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </FadeUp>
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 5 — FAQ ═══ */}
            <section className="section" style={{ background: "#0B0C0F" }}>
                <div className="container-oc mx-auto">
                    <FadeUp>
                        <div className="text-center mb-12">
                            <p className="mono-label mb-4">Questions</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-oc-text tracking-tight-sm">
                                Frequently Asked
                            </h2>
                        </div>
                    </FadeUp>

                    <div className="max-w-2xl mx-auto">
                        {faqItems.map((faq, i) => (
                            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} delay={i * 0.06} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ SECTION 6 — Final CTA ═══ */}
            <section className="section" style={{ background: "#111317" }}>
                <div className="container-oc mx-auto text-center">
                    <FadeUp>
                        <p className="mono-label mb-6">Take Control</p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h2
                            className="font-display font-semibold text-oc-text tracking-tight-sm mb-3 leading-tight mx-auto"
                            style={{ fontSize: "clamp(28px, 4vw, 48px)", maxWidth: "560px" }}
                        >
                            Crack Interviews.
                        </h2>
                        <h2
                            className="font-display font-semibold text-oc-text tracking-tight-sm mb-3 leading-tight mx-auto"
                            style={{ fontSize: "clamp(28px, 4vw, 48px)", maxWidth: "560px" }}
                        >
                            Not Under Pressure.
                        </h2>
                        <h2
                            className="font-display font-semibold tracking-tight-sm mb-8 leading-tight mx-auto gradient-text"
                            style={{ fontSize: "clamp(28px, 4vw, 48px)", maxWidth: "560px" }}
                        >
                            Under Control.
                        </h2>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="#download" className="btn-primary text-base px-7 h-12">
                                <Download size={18} />
                                Download OClario
                            </a>
                            <button className="btn-ghost text-base px-7 h-12">
                                Start Yearly Access <ArrowRight size={16} />
                            </button>
                        </div>
                    </FadeUp>
                    <FadeUp delay={0.3}>
                        <p className="mt-6 text-xs text-oc-muted opacity-50">
                            Minimal investment for maximum control.
                        </p>
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
