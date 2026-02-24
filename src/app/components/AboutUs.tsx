import { useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { Sparkles, BookOpen, Rocket, Crosshair, Eye, UsersRound } from "lucide-react";

/* ─────────────────────────────────────────────
   Shared Glassmorphism Card Wrapper
   ───────────────────────────────────────────── */
function GlassCard({
    children,
    className = "",
    hover = true,
}: {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-150, 150], [4, -4]);
    const rotateY = useTransform(x, [-150, 150], [-4, 4]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!hover) return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            className={`relative rounded-2xl overflow-hidden ${className}`}
            style={{
                background:
                    "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                backdropFilter: "blur(40px)",
                border: "1px solid rgba(161, 134, 111, 0.18)",
                boxShadow: `
          0 12px 40px rgba(0, 0, 0, 0.35),
          0 5px 15px rgba(0, 0, 0, 0.25),
          inset 0 1px 1px rgba(255, 255, 255, 0.04)
        `,
                perspective: 800,
                rotateX: hover ? rotateX : 0,
                rotateY: hover ? rotateY : 0,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={
                hover
                    ? {
                        borderColor: "rgba(94, 234, 212, 0.25)",
                        boxShadow: `
              0 18px 50px rgba(99,82,61,0.18),
              0 8px 30px rgba(99,82,61,0.12),
              inset 0 1px 1px rgba(255,255,255,0.06)
            `,
                    }
                    : undefined
            }
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
            {/* Top light reflection */}
            <div
                className="absolute top-0 left-0 right-0 h-24 rounded-t-2xl pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to bottom, rgba(255,255,255,0.04), transparent)",
                }}
            />
            {children}
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   Section Icon Badge
   ───────────────────────────────────────────── */
function SectionIcon({
    icon: Icon,
    delay = 0,
}: {
    icon: React.ElementType;
    delay?: number;
}) {
    return (
        <motion.div
            className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6"
            style={{
                background:
                    "linear-gradient(135deg, rgba(94, 234, 212, 0.12), rgba(6, 182, 212, 0.08))",
                border: "1px solid rgba(94, 234, 212, 0.2)",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            {/* Breathing glow */}
            <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(94, 234, 212, 0.15), transparent 70%)",
                    filter: "blur(8px)",
                }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <Icon
                className="relative w-6 h-6"
                style={{
                    color: "#5EEAD4",
                    filter: "drop-shadow(0 2px 6px rgba(94, 234, 212, 0.3))",
                }}
            />
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   1️⃣  Hero Statement
   ───────────────────────────────────────────── */
function HeroStatement() {
    return (
        <motion.div
            className="text-center mb-20 relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
        >
            {/* Decorative ambient glow */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse, rgba(94, 234, 212, 0.08), transparent 70%)",
                    filter: "blur(60px)",
                }}
                animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Section label */}
            <motion.div
                className="inline-block px-5 py-2 rounded-full mb-8"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(94, 234, 212, 0.1), rgba(6, 182, 212, 0.05))",
                    border: "1px solid rgba(94, 234, 212, 0.2)",
                }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: "#5EEAD4" }}
                >
                    About Us
                </span>
            </motion.div>

            {/* Main heading */}
            <motion.h2
                className="relative mb-6"
                style={{
                    fontSize: "clamp(2rem, 5vw, 3.8rem)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >
                {["We're", "Redefining", "How", "Developers", "Solve", "Problems."].map(
                    (word, i) => (
                        <motion.span
                            key={word}
                            className="inline-block mr-[0.25em]"
                            initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.25 + i * 0.08, ease: "easeOut" }}
                            style={
                                word === "Redefining"
                                    ? {
                                        background:
                                            "linear-gradient(135deg, #5EEAD4, #06B6D4, #67E8F9)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                    }
                                    : { color: "rgba(255,255,255,0.95)" }
                            }
                        >
                            {word}
                        </motion.span>
                    )
                )}

                {/* Shimmer sweep */}
                <motion.span
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(105deg, transparent 40%, rgba(94,234,212,0.1) 50%, transparent 60%)",
                        backgroundSize: "200% 100%",
                    }}
                    animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 5,
                        ease: "easeInOut",
                    }}
                />
            </motion.h2>

            {/* Subtitle */}
            <motion.p
                className="text-lg md:text-xl max-w-2xl mx-auto"
                style={{ color: "var(--color-muted-foreground)", lineHeight: 1.8 }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
            >
                Clario is built to eliminate friction from coding and empower developers
                with instant, intelligent assistance.
            </motion.p>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   2️⃣  Our Story
   ───────────────────────────────────────────── */
function OurStory() {
    const [revealed, setRevealed] = useState(false);

    const lines = [
        "Every developer knows the frustration of getting stuck on a problem and spending hours searching for answers across multiple tabs, blogs, and forums.",
        "We experienced the same struggle. That's why we built Clario — an AI agent designed to remove unnecessary searching and bring clarity instantly.",
    ];

    return (
        <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onViewportEnter={() => setRevealed(true)}
        >
            <GlassCard className="p-8 md:p-12">
                <div className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                    {/* Left side — icon + title */}
                    <div className="md:min-w-[200px] shrink-0">

                        <motion.h3
                            className="text-2xl md:text-3xl font-bold mb-2"
                            style={{
                                color: "var(--color-foreground)",
                                fontFamily: "var(--font-display)",
                                letterSpacing: "-0.02em",
                            }}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                        >
                            Our Story
                        </motion.h3>
                        <motion.div
                            className="h-1 rounded-full w-12"
                            style={{
                                background:
                                    "linear-gradient(90deg, #5EEAD4, rgba(6, 182, 212, 0.3))",
                            }}
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        />
                    </div>

                    {/* Right side — story text with reveal */}
                    <div className="flex-1 space-y-5">
                        {/* Big decorative quote mark */}
                        <motion.div
                            className="text-6xl leading-none font-serif select-none"
                            style={{ color: "rgba(94, 234, 212, 0.15)" }}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            "
                        </motion.div>

                        {lines.map((line, i) => (
                            <motion.p
                                key={i}
                                className="text-base md:text-lg leading-relaxed relative"
                                style={{ color: "var(--color-muted-foreground)" }}
                                initial={{ opacity: 0, x: -15 }}
                                animate={revealed ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.7, delay: 0.3 + i * 0.25, ease: "easeOut" }}
                            >
                                {line}
                            </motion.p>
                        ))}

                        {/* Closing quote */}
                        <motion.div
                            className="text-6xl leading-none font-serif select-none text-right"
                            style={{ color: "rgba(94, 234, 212, 0.15)" }}
                            initial={{ opacity: 0 }}
                            animate={revealed ? { opacity: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.9 }}
                        >
                            "
                        </motion.div>
                    </div>
                </div>
            </GlassCard>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   3️⃣  What We Are Building
   ───────────────────────────────────────────── */
function WhatWeAreBuilding() {
    const bullets = [
        {
            text: "An AI-powered coding agent that works seamlessly in the background",
            icon: "⚡",
        },
        {
            text: "Automatically fetches DSA problems from supported platforms",
            icon: "🔍",
        },
        {
            text: "Generates both brute-force and optimized solutions in seconds",
            icon: "🚀",
        },
        {
            text: "Provides structured logic that helps developers truly understand patterns",
            icon: "🧠",
        },
        {
            text: "Focus on learning and improving — not just giving answers",
            icon: "📈",
        },
    ];

    return (
        <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="flex flex-col lg:flex-row gap-10 items-start">
                {/* Left column — heading */}
                <motion.div
                    className="lg:w-5/12 lg:sticky lg:top-32"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >

                    <h3
                        className="text-2xl md:text-3xl font-bold mb-4"
                        style={{
                            color: "var(--color-foreground)",
                            fontFamily: "var(--font-display)",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        What We Are Building
                    </h3>
                    <motion.div
                        className="h-1 rounded-full w-12 mb-5"
                        style={{
                            background:
                                "linear-gradient(90deg, #5EEAD4, rgba(6, 182, 212, 0.3))",
                        }}
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    />
                    <p
                        className="text-base leading-relaxed"
                        style={{ color: "var(--color-muted-foreground)" }}
                    >
                        Clario is an AI-powered coding agent that works seamlessly in the
                        background. Our focus is not just giving answers — but providing
                        structured logic that helps developers truly understand patterns and
                        improve.
                    </p>
                </motion.div>

                {/* Right column — animated bullets */}
                <div className="lg:w-7/12 space-y-4">
                    {bullets.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: "easeOut" }}
                        >
                            <GlassCard className="p-5 group" hover={false}>
                                <motion.div
                                    className="flex items-start gap-4"
                                    whileHover={{ x: 6 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                >
                                    {/* Bullet icon */}
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-lg"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(94, 234, 212, 0.1), rgba(6, 182, 212, 0.05))",
                                            border: "1px solid rgba(94, 234, 212, 0.15)",
                                        }}
                                    >
                                        {item.icon}
                                    </div>
                                    {/* Text */}
                                    <p
                                        className="text-sm md:text-base leading-relaxed pt-1.5"
                                        style={{ color: "var(--color-muted-foreground)" }}
                                    >
                                        {item.text}
                                    </p>
                                </motion.div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   4️⃣  Our Mission
   ───────────────────────────────────────────── */
function OurMission() {
    return (
        <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="relative overflow-hidden rounded-2xl p-10 md:p-14 text-center">
                {/* Animated gradient border effect via pseudo-layers */}
                <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                        background: `
              linear-gradient(135deg, 
                rgba(94, 234, 212, 0.15), 
                rgba(6, 182, 212, 0.08), 
                rgba(161, 134, 111, 0.1), 
                rgba(94, 234, 212, 0.12)
              )`,
                        backgroundSize: "300% 300%",
                    }}
                    animate={{
                        backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Inner card */}
                <div
                    className="relative rounded-2xl p-10 md:p-14"
                    style={{
                        background:
                            "linear-gradient(135deg, rgba(10, 10, 14, 0.95), rgba(15, 15, 22, 0.9))",
                        border: "1px solid rgba(94, 234, 212, 0.12)",
                    }}
                >
                    {/* Large ambient glow */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[250px] pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse, rgba(94, 234, 212, 0.06), transparent 70%)",
                            filter: "blur(50px)",
                        }}
                        animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />

                    <motion.h3
                        className="relative text-2xl md:text-3xl font-bold mb-6"
                        style={{
                            color: "var(--color-foreground)",
                            fontFamily: "var(--font-display)",
                            letterSpacing: "-0.02em",
                        }}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Our Mission
                    </motion.h3>

                    <motion.div
                        className="h-1 rounded-full w-16 mx-auto mb-8"
                        style={{
                            background:
                                "linear-gradient(90deg, transparent, #5EEAD4, transparent)",
                        }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    />

                    <motion.p
                        className="relative text-xl md:text-2xl font-medium leading-relaxed max-w-3xl mx-auto"
                        style={{
                            background:
                                "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.65))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                    >
                        To help developers focus on{" "}
                        <span
                            style={{
                                background:
                                    "linear-gradient(135deg, #5EEAD4, #06B6D4)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            thinking and learning
                        </span>{" "}
                        — not searching and scrolling.
                    </motion.p>

                    <motion.p
                        className="relative text-sm mt-6"
                        style={{ color: "var(--color-muted-foreground)" }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        Saving developers thousands of hours by delivering clarity
                        instantly.
                    </motion.p>
                </div>
            </div>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   5️⃣  Our Vision — Full-Width Roadmap
   ───────────────────────────────────────────── */
function OurVision() {
    const milestones = [
        {
            label: "Today",
            title: "AI DSA Copilot",
            description:
                "Instant brute-force and optimized solutions for coding problems across all major platforms.",
            icon: "🚀",
            accent: "#22C55E",
            accentBg: "rgba(34, 197, 94, 0.12)",
            accentBorder: "rgba(34, 197, 94, 0.25)",
            features: ["LeetCode & HackerRank", "Brute-force + optimal", "Multi-language support"],
        },
        {
            label: "Next",
            title: "Interview Companion",
            description:
                "Real-time guidance during live interviews — think clearly under pressure.",
            icon: "🎯",
            accent: "#5EEAD4",
            accentBg: "rgba(94, 234, 212, 0.08)",
            accentBorder: "rgba(94, 234, 212, 0.2)",
            features: ["Live interview mode", "Behavioral prep", "System design scenarios"],
        },
        {
            label: "Future",
            title: "Full-Stack Mentor",
            description:
                "Supporting developers throughout their entire problem-solving journey — from DSA to building real-world systems.",
            icon: "🌟",
            accent: "#67E8F9",
            accentBg: "rgba(103, 232, 249, 0.08)",
            accentBorder: "rgba(103, 232, 249, 0.2)",
            features: ["Full-stack guidance", "Architecture advice", "Code review & refactoring"],
        },
    ];

    return (
        <motion.div
            className=""
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Section header */}
            <div className="text-center mb-14">
                <motion.h3
                    className="text-2xl md:text-3xl font-bold mb-4"
                    style={{
                        color: "var(--color-foreground)",
                        fontFamily: "var(--font-display)",
                        letterSpacing: "-0.02em",
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    Our Vision
                </motion.h3>
                <motion.p
                    className="text-base md:text-lg max-w-2xl mx-auto"
                    style={{ color: "var(--color-muted-foreground)" }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                >
                    To become the ultimate AI coding companion that supports developers
                    throughout their entire problem-solving journey.
                </motion.p>
            </div>

            {/* Full-width horizontal roadmap */}
            <div className="relative">
                {/* Horizontal connecting line behind the cards */}
                <motion.div
                    className="absolute top-[72px] left-0 right-0 h-px hidden lg:block"
                    style={{
                        background:
                            "linear-gradient(90deg, transparent 5%, rgba(94, 234, 212, 0.3) 20%, rgba(94, 234, 212, 0.4) 50%, rgba(94, 234, 212, 0.3) 80%, transparent 95%)",
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
                />

                {/* Background ambient glow */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse at center, rgba(94, 234, 212, 0.04), transparent 70%)",
                        filter: "blur(80px)",
                    }}
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Cards grid — full width 3 columns */}
                <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                    {milestones.map((milestone, i) => (
                        <motion.div
                            key={milestone.title}
                            className="relative"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.7,
                                delay: 0.2 + i * 0.15,
                                ease: "easeOut",
                            }}
                        >
                            {/* Step circle on the connecting line */}
                            <motion.div
                                className="relative z-10 w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                                style={{
                                    background: `linear-gradient(135deg, ${milestone.accentBg}, rgba(6, 182, 212, 0.06))`,
                                    border: `2px solid ${milestone.accentBorder}`,
                                    boxShadow: `0 0 20px ${milestone.accentBg}, 0 8px 25px rgba(0,0,0,0.3)`,
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    boxShadow: `0 0 35px ${milestone.accentBorder}`,
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                {/* Pulsing ring on "Today" */}
                                {i === 0 && (
                                    <motion.div
                                        className="absolute inset-0 rounded-full pointer-events-none"
                                        style={{
                                            border: `2px solid ${milestone.accent}`,
                                        }}
                                        animate={{
                                            scale: [1, 1.4, 1.4],
                                            opacity: [0.6, 0, 0],
                                        }}
                                        transition={{
                                            duration: 2.5,
                                            repeat: Infinity,
                                            ease: "easeOut",
                                        }}
                                    />
                                )}
                                <span className="text-2xl">{milestone.icon}</span>
                            </motion.div>

                            {/* Card body */}
                            <GlassCard className="relative p-6 md:p-8 h-full" hover={true}>
                                {/* Large decorative step number in background */}
                                <div
                                    className="absolute top-4 right-5 select-none pointer-events-none"
                                    style={{
                                        fontSize: "6rem",
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 900,
                                        lineHeight: 1,
                                        color: "transparent",
                                        WebkitTextStroke: `1px rgba(94, 234, 212, 0.06)`,
                                    }}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </div>

                                <div className="relative">
                                    {/* Phase label */}
                                    <motion.span
                                        className="inline-block text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-4"
                                        style={{
                                            background: milestone.accentBg,
                                            color: milestone.accent,
                                            border: `1px solid ${milestone.accentBorder}`,
                                        }}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.4 + i * 0.15,
                                        }}
                                    >
                                        {i === 0 ? "● " : ""}
                                        {milestone.label}
                                    </motion.span>

                                    {/* Title */}
                                    <h4
                                        className="text-xl md:text-2xl font-bold mb-3"
                                        style={{
                                            color: "var(--color-foreground)",
                                            fontFamily: "var(--font-display)",
                                            letterSpacing: "-0.02em",
                                        }}
                                    >
                                        {milestone.title}
                                    </h4>

                                    {/* Description */}
                                    <p
                                        className="text-sm md:text-base leading-relaxed mb-5"
                                        style={{ color: "var(--color-muted-foreground)" }}
                                    >
                                        {milestone.description}
                                    </p>

                                    {/* Feature list */}
                                    <div className="space-y-2.5">
                                        {milestone.features.map((feature, fi) => (
                                            <motion.div
                                                key={feature}
                                                className="flex items-center gap-2.5"
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.4,
                                                    delay: 0.5 + i * 0.15 + fi * 0.08,
                                                }}
                                            >
                                                <div
                                                    className="w-1.5 h-1.5 rounded-full shrink-0"
                                                    style={{
                                                        background: milestone.accent,
                                                        boxShadow: `0 0 6px ${milestone.accentBorder}`,
                                                    }}
                                                />
                                                <span
                                                    className="text-xs md:text-sm"
                                                    style={{
                                                        color: "var(--color-muted-foreground)",
                                                    }}
                                                >
                                                    {feature}
                                                </span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Bottom accent bar */}
                                    <motion.div
                                        className="mt-6 h-0.5 rounded-full"
                                        style={{
                                            background: `linear-gradient(90deg, ${milestone.accent}, transparent)`,
                                            opacity: 0.3,
                                        }}
                                        initial={{ scaleX: 0, originX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.8,
                                            delay: 0.6 + i * 0.15,
                                        }}
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   6️⃣  Who It's For
   ───────────────────────────────────────────── */
function WhoItsFor() {
    const personas = [
        {
            emoji: "🎓",
            title: "Students",
            description: "Preparing for coding interviews at top tech companies",
            accent: "#5EEAD4",
        },
        {
            emoji: "💻",
            title: "Developers",
            description: "Practicing DSA to sharpen problem-solving skills",
            accent: "#06B6D4",
        },
        {
            emoji: "🏆",
            title: "Competitive Programmers",
            description: "Seeking speed and precision in contest environments",
            accent: "#67E8F9",
        },
        {
            emoji: "⚡",
            title: "Anyone Who Values Clarity",
            description: "Developers who want speed, structure, and instant understanding",
            accent: "#22D3EE",
        },
    ];

    return (
        <motion.div
            className=""
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Header */}
            <div className="text-center mb-14">

                <motion.h3
                    className="text-2xl md:text-3xl font-bold mb-4"
                    style={{
                        color: "var(--color-foreground)",
                        letterSpacing: "-0.02em",
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    Who It's For
                </motion.h3>
                <motion.p
                    className="text-base md:text-lg max-w-xl mx-auto"
                    style={{ color: "var(--color-muted-foreground)" }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                >
                    Clario is built for anyone who wants to code smarter, not harder.
                </motion.p>
            </div>

            {/* Persona cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {personas.map((persona, i) => (
                    <motion.div
                        key={persona.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.5,
                            delay: 0.2 + i * 0.1,
                            ease: "easeOut",
                        }}
                    >
                        <GlassCard className="p-6 h-full group" hover={true}>
                            <div className="relative flex flex-col items-center text-center h-full">
                                {/* Large emoji */}
                                <motion.div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
                                    style={{
                                        background: `linear-gradient(135deg, ${persona.accent}15, ${persona.accent}08)`,
                                        border: `1px solid ${persona.accent}30`,
                                    }}
                                    whileHover={{
                                        scale: 1.12,
                                        boxShadow: `0 0 25px ${persona.accent}25`,
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 350,
                                        damping: 18,
                                    }}
                                >
                                    {persona.emoji}
                                </motion.div>

                                {/* Title */}
                                <h4
                                    className="text-base font-semibold mb-2"
                                    style={{
                                        color: "var(--color-foreground)",
                                        letterSpacing: "-0.01em",
                                    }}
                                >
                                    {persona.title}
                                </h4>

                                {/* Description */}
                                <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: "var(--color-muted-foreground)" }}
                                >
                                    {persona.description}
                                </p>


                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   7️⃣  Our Team
   ───────────────────────────────────────────── */
function OurTeam() {
    const teamMembers = [
        {
            name: "Kislay Kumar",
            role: "Website Builder & Marketing",
            email: "Kislaykumar20092002@gmail.com",
            photo: new URL("../../assets/team/kislay.png", import.meta.url).href,
        },
        {
            name: "Krish Rathi",
            role: "App Builder & Marketing",
            email: "krishrathi877@gmail.com",
            photo: new URL("../../assets/team/krish.png", import.meta.url).href,
        },
        {
            name: "Yash Yadav",
            role: "App Builder",
            email: "yashrao2607@gmail.com",
            photo: new URL("../../assets/team/yash.png", import.meta.url).href,
        },
        {
            name: "Yuvraj Arora",
            role: "App Builder",
            email: "yuvraj.arora.23cse@bmu.edu.in",
            photo: new URL("../../assets/team/yuvraj.png", import.meta.url).href,
        },
    ];

    return (
        <motion.div
            className=""
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Header */}
            <div className="text-center mb-14">

                <motion.h3
                    className="text-2xl md:text-3xl font-bold mb-4"
                    style={{
                        color: "var(--color-foreground)",
                        letterSpacing: "-0.02em",
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    Meet the Team
                </motion.h3>
                <motion.p
                    className="text-base md:text-lg max-w-xl mx-auto"
                    style={{ color: "var(--color-muted-foreground)" }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                >
                    The people behind Clario — passionate about building tools that
                    make developers' lives easier.
                </motion.p>
            </div>

            {/* Team grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member, i) => (
                    <motion.div
                        key={member.name}
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.15 + i * 0.12,
                            ease: "easeOut",
                        }}
                    >
                        <GlassCard className="p-0 h-full group overflow-hidden" hover={true}>
                            <div className="relative flex flex-col items-center h-full">
                                {/* Photo container */}
                                <div
                                    className="w-full aspect-square overflow-hidden relative"
                                    style={{
                                        borderBottom: "1px solid rgba(94, 234, 212, 0.1)",
                                    }}
                                >
                                    {/* Gradient overlay on image */}
                                    <div
                                        className="absolute inset-0 z-10 pointer-events-none"
                                        style={{
                                            background:
                                                "linear-gradient(to bottom, transparent 50%, rgba(10, 10, 14, 0.9) 100%)",
                                        }}
                                    />

                                    {/* Hover glow on image */}
                                    <motion.div
                                        className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100"
                                        style={{
                                            background:
                                                "radial-gradient(circle at 50% 30%, rgba(94, 234, 212, 0.08), transparent 70%)",
                                        }}
                                        transition={{ duration: 0.5 }}
                                    />

                                    <motion.img
                                        src={member.photo}
                                        alt={member.name}
                                        className="w-full h-full object-cover object-center"
                                        style={{ filter: "brightness(0.9) contrast(1.05)" }}
                                        whileHover={{ scale: 1.06 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                    />
                                </div>

                                {/* Info section */}
                                <div className="relative px-5 py-5 text-center w-full flex flex-col items-center">
                                    {/* Name */}
                                    <h4
                                        className="text-base font-semibold mb-1.5"
                                        style={{
                                            color: "var(--color-foreground)",
                                            letterSpacing: "-0.01em",
                                        }}
                                    >
                                        {member.name}
                                    </h4>

                                    {/* Role badge */}
                                    <motion.span
                                        className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-3"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(94, 234, 212, 0.1), rgba(6, 182, 212, 0.05))",
                                            border: "1px solid rgba(94, 234, 212, 0.18)",
                                            color: "#5EEAD4",
                                        }}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.3 + i * 0.1,
                                        }}
                                    >
                                        {member.role}
                                    </motion.span>

                                    {/* Email */}
                                    <motion.a
                                        href={`mailto:${member.email}`}
                                        className="text-xs flex items-center gap-1.5 group/email"
                                        style={{
                                            color: "var(--color-muted-foreground)",
                                            textDecoration: "none",
                                        }}
                                        whileHover={{ color: "#5EEAD4" }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <svg
                                            width="12"
                                            height="12"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect
                                                width="20"
                                                height="16"
                                                x="2"
                                                y="4"
                                                rx="2"
                                            />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                        <span className="truncate max-w-[180px]">
                                            {member.email}
                                        </span>
                                    </motion.a>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   Main Export
   ───────────────────────────────────────────── */
export function AboutUs() {
    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-24">
            <HeroStatement />
            <OurStory />
            <WhatWeAreBuilding />
            <OurMission />
            <div style={{ height: '160px' }} />
            <OurVision />
            <div style={{ height: '160px' }} />
            <WhoItsFor />
            <div style={{ height: '160px' }} />
            <OurTeam />
        </div>
    );
}
