import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const navItems = [
    { label: "Download", href: "#download", sectionId: "download" },
    { label: "Build", href: "#build", sectionId: "build" },
    { label: "How it works", href: "#how-it-works", sectionId: "how-it-works" },
    { label: "About Us", href: "#about-us", sectionId: "about-us" },
];

interface HeaderProps {
    onNavigate?: (sectionId: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div
                className="mx-auto transition-all duration-500"
                style={{
                    maxWidth: scrolled ? "900px" : "100%",
                    margin: scrolled ? "12px auto 0" : "0 auto",
                    borderRadius: scrolled ? "16px" : "0",
                    background: scrolled
                        ? "rgba(20, 20, 22, 0.75)"
                        : "rgba(20, 20, 22, 0.4)",
                    backdropFilter: "blur(24px) saturate(1.4)",
                    WebkitBackdropFilter: "blur(24px) saturate(1.4)",
                    borderBottom: scrolled
                        ? "none"
                        : "1px solid rgba(255, 255, 255, 0.06)",
                    border: scrolled
                        ? "1px solid rgba(255, 255, 255, 0.08)"
                        : "none",
                    borderBottomWidth: scrolled ? "1px" : "1px",
                    borderBottomStyle: "solid",
                    borderBottomColor: scrolled
                        ? "rgba(255, 255, 255, 0.08)"
                        : "rgba(255, 255, 255, 0.06)",
                    boxShadow: scrolled
                        ? "0 8px 32px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
                        : "none",
                }}
            >
                <div className="flex items-center justify-between px-6 py-3">
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="flex items-center gap-2.5 group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {/* Clario Logo Icon - Geometric C */}
                        <div className="relative w-9 h-9 flex items-center justify-center">
                            <svg
                                width="36"
                                height="36"
                                viewBox="0 0 100 100"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {/* Top diamond shape */}
                                <path
                                    d="M50 5 L75 25 L50 45 L25 25 Z"
                                    fill="url(#topGradient)"
                                    opacity="0.95"
                                />
                                {/* Bottom-left triangle */}
                                <path
                                    d="M25 25 L50 45 L25 65 Z"
                                    fill="url(#leftGradient)"
                                    opacity="0.85"
                                />
                                {/* Bottom-right triangle */}
                                <path
                                    d="M75 25 L75 65 L50 45 Z"
                                    fill="url(#rightGradient)"
                                    opacity="0.7"
                                />
                                {/* Bottom diamond */}
                                <path
                                    d="M25 65 L50 45 L75 65 L50 85 Z"
                                    fill="url(#bottomGradient)"
                                    opacity="0.9"
                                />
                                {/* Inner circle cutout overlay */}
                                <circle
                                    cx="50"
                                    cy="45"
                                    r="14"
                                    fill="rgba(20, 20, 22, 1)"
                                />
                                {/* Inner dot */}
                                <circle
                                    cx="50"
                                    cy="45"
                                    r="6"
                                    fill="url(#dotGradient)"
                                />
                                <defs>
                                    <linearGradient
                                        id="topGradient"
                                        x1="25"
                                        y1="5"
                                        x2="75"
                                        y2="45"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0%" stopColor="#5CEAD4" />
                                        <stop offset="100%" stopColor="#06B6D4" />
                                    </linearGradient>
                                    <linearGradient
                                        id="leftGradient"
                                        x1="25"
                                        y1="25"
                                        x2="50"
                                        y2="65"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0%" stopColor="#06B6D4" />
                                        <stop offset="100%" stopColor="#0891B2" />
                                    </linearGradient>
                                    <linearGradient
                                        id="rightGradient"
                                        x1="75"
                                        y1="25"
                                        x2="50"
                                        y2="65"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0%" stopColor="#67E8F9" />
                                        <stop offset="100%" stopColor="#22D3EE" />
                                    </linearGradient>
                                    <linearGradient
                                        id="bottomGradient"
                                        x1="25"
                                        y1="45"
                                        x2="75"
                                        y2="85"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0%" stopColor="#0E7490" />
                                        <stop offset="100%" stopColor="#155E75" />
                                    </linearGradient>
                                    <linearGradient
                                        id="dotGradient"
                                        x1="44"
                                        y1="39"
                                        x2="56"
                                        y2="51"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0%" stopColor="#67E8F9" />
                                        <stop offset="100%" stopColor="#06B6D4" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <span
                            className="text-xl font-bold tracking-tight transition-colors duration-300"
                            style={{
                                color: "rgba(255, 255, 255, 0.95)",
                                fontFamily: "var(--font-display)",
                                letterSpacing: "-0.02em",
                            }}
                        >
                            OClario
                        </span>
                    </motion.a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 group"
                                style={{
                                    color: "rgba(255, 255, 255, 0.65)",
                                }}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.1 * (index + 1),
                                    ease: "easeOut",
                                }}
                                whileHover={{
                                    color: "rgba(255, 255, 255, 1)",
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    if (onNavigate) {
                                        onNavigate(item.sectionId);
                                    }
                                }}
                                onMouseEnter={(e) => {
                                    const target = e.currentTarget;
                                    target.style.background = "rgba(255, 255, 255, 0.06)";
                                }}
                                onMouseLeave={(e) => {
                                    const target = e.currentTarget;
                                    target.style.background = "transparent";
                                }}
                            >
                                {item.label}
                                {/* Hover underline glow */}
                                <motion.span
                                    className="absolute bottom-0.5 left-4 right-4 h-px rounded-full"
                                    style={{
                                        background:
                                            "linear-gradient(90deg, transparent, rgba(94, 234, 212, 0.6), transparent)",
                                    }}
                                    initial={{ scaleX: 0, opacity: 0 }}
                                    whileHover={{ scaleX: 1, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                        style={{
                            background: "rgba(255, 255, 255, 0.06)",
                        }}
                    >
                        <motion.span
                            className="block w-5 h-0.5 rounded-full"
                            style={{ background: "rgba(255, 255, 255, 0.8)" }}
                            animate={
                                mobileMenuOpen
                                    ? { rotate: 45, y: 4 }
                                    : { rotate: 0, y: 0 }
                            }
                            transition={{ duration: 0.3 }}
                        />
                        <motion.span
                            className="block w-5 h-0.5 rounded-full"
                            style={{ background: "rgba(255, 255, 255, 0.8)" }}
                            animate={
                                mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }
                            }
                            transition={{ duration: 0.2 }}
                        />
                        <motion.span
                            className="block w-5 h-0.5 rounded-full"
                            style={{ background: "rgba(255, 255, 255, 0.8)" }}
                            animate={
                                mobileMenuOpen
                                    ? { rotate: -45, y: -4 }
                                    : { rotate: 0, y: 0 }
                            }
                            transition={{ duration: 0.3 }}
                        />
                    </motion.button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.nav
                            className="md:hidden overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                            <div
                                className="px-4 pb-4 pt-1 flex flex-col gap-1"
                                style={{
                                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                                }}
                            >
                                {navItems.map((item, index) => (
                                    <motion.a
                                        key={item.label}
                                        href={item.href}
                                        className="px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200"
                                        style={{
                                            color: "rgba(255, 255, 255, 0.7)",
                                        }}
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{
                                            duration: 0.3,
                                            delay: 0.05 * index,
                                        }}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setMobileMenuOpen(false);
                                            if (onNavigate) {
                                                onNavigate(item.sectionId);
                                            }
                                        }}
                                        onMouseEnter={(e) => {
                                            const target = e.currentTarget;
                                            target.style.background =
                                                "rgba(255, 255, 255, 0.06)";
                                            target.style.color =
                                                "rgba(255, 255, 255, 1)";
                                        }}
                                        onMouseLeave={(e) => {
                                            const target = e.currentTarget;
                                            target.style.background = "transparent";
                                            target.style.color =
                                                "rgba(255, 255, 255, 0.7)";
                                        }}
                                    >
                                        {item.label}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
}
