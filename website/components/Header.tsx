"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navItems = [
    { label: "Product", href: "/#product" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Stealth", href: "/stealth" },
    { label: "Architecture", href: "/architecture" },
    { label: "Pricing", href: "/pricing" },
    { label: "Download", href: "/#download" },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-[250ms]"
                style={{
                    height: scrolled ? "60px" : "72px",
                    background: scrolled ? "rgba(11, 12, 15, 0.8)" : "transparent",
                    backdropFilter: scrolled ? "blur(16px)" : "none",
                    WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
                    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                }}
            >
                <div className="container-oc mx-auto h-full flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex flex-col group">
                        <span
                            className="font-display font-semibold text-oc-text tracking-tight-sm transition-all duration-200"
                            style={{ fontSize: scrolled ? "20px" : "22px", letterSpacing: "-0.5%" }}
                        >
                            OClario
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.08em] text-oc-muted font-normal opacity-60 leading-none">
                            AI Interview Cracker
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-7">
                        {navItems.map((item) => (
                            <Link key={item.label} href={item.href} className="nav-link">
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        {/* Beta indicator */}
                        <div className="flex items-center gap-1.5 text-xs text-oc-cyan font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-oc-cyan animate-pulse-dot block" />
                            Beta Live
                        </div>
                        <Link href="/pricing" className="btn-primary">
                            Get Early Access
                        </Link>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(true)}
                        className="md:hidden p-2 text-oc-muted hover:text-oc-text transition-colors"
                        aria-label="Open menu"
                    >
                        <Menu size={22} />
                    </button>
                </div>
            </header>

            {/* Mobile menu slide-in */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-oc-bg/70 backdrop-blur-sm"
                            onClick={() => setMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-oc-surface border-l border-oc-border flex flex-col"
                        >
                            <div className="flex items-center justify-between px-6 py-5 border-b border-oc-border">
                                <span className="font-display font-semibold text-oc-text">OClario</span>
                                <button onClick={() => setMenuOpen(false)} className="p-1.5 text-oc-muted hover:text-oc-text transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                            <nav className="flex flex-col p-6 gap-1">
                                {navItems.map((item, i) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className="block px-3 py-3 text-oc-text-2 hover:text-oc-accent transition-colors text-sm font-medium rounded-lg hover:bg-oc-surface-2"
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>
                            <div className="mt-auto p-6 border-t border-oc-border">
                                <Link href="/pricing" className="btn-primary w-full justify-center" onClick={() => setMenuOpen(false)}>
                                    Get Early Access
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
