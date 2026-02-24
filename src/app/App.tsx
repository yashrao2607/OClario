import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DepthLayers } from "./components/DepthLayers";
import { FloatingElements } from "./components/FloatingElements";
import { LiveDemo } from "./components/AppMockup";
import { DownloadButton } from "./components/DownloadButton";

import { FeatureCards } from "./components/FeatureCards";
import { HowItWorks } from "./components/HowItWorks";
import { Header } from "./components/Header";
import { AboutUs } from "./components/AboutUs";

// Overlay that dims everything EXCEPT the target section (cutout via clip-path)
function DimOverlay({ sectionId }: { sectionId: string }) {
  const [cutout, setCutout] = useState<{ top: number; left: number; width: number; height: number } | null>(null);

  useEffect(() => {
    const el = document.getElementById(sectionId);
    if (el) {
      const r = el.getBoundingClientRect();
      const pad = 16; // padding around the section
      setCutout({
        top: r.top - pad,
        left: r.left - pad,
        width: r.width + pad * 2,
        height: r.height + pad * 2,
      });
    }
  }, [sectionId]);

  if (!cutout) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Build a polygon that covers the entire viewport but has a rectangular hole
  // where the target section is. The polygon traces the outer edge clockwise,
  // then the inner cutout counter-clockwise.
  const clipPath = `polygon(
    0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%,
    ${cutout.left}px ${cutout.top}px,
    ${cutout.left}px ${cutout.top + cutout.height}px,
    ${cutout.left + cutout.width}px ${cutout.top + cutout.height}px,
    ${cutout.left + cutout.width}px ${cutout.top}px,
    ${cutout.left}px ${cutout.top}px
  )`;

  return (
    <>
      {/* Dark overlay with cutout hole */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0, 0, 0, 0.6)",
          clipPath,
          pointerEvents: "none",
          zIndex: 45,
        }}
      />
      {/* Glow border around the highlighted section */}
      <div
        style={{
          position: "fixed",
          left: cutout.left,
          top: cutout.top,
          width: cutout.width,
          height: cutout.height,
          borderRadius: "20px",
          border: "2px solid rgba(94, 234, 212, 0.4)",
          boxShadow: `
            0 0 30px rgba(94, 234, 212, 0.2),
            0 0 60px rgba(94, 234, 212, 0.1),
            inset 0 0 30px rgba(94, 234, 212, 0.05)
          `,
          pointerEvents: "none",
          zIndex: 46,
        }}
      />
    </>
  );
}

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // After scroll starts, trigger the highlight effect
      setTimeout(() => {
        setHighlightedSection(sectionId);
        setTimeout(() => setHighlightedSection(null), 1200);
      }, 600);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalized position (0 to 1)
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
      // Actual cursor position
      setCursorPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    // Enable dark theme globally by adding the `dark` class to the root element
    document.documentElement.classList.add("dark");
    return () => document.documentElement.classList.remove("dark");
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Header Navigation */}
      <Header onNavigate={handleNavigate} />

      {/* WebGL-inspired depth layers with parallax */}
      <DepthLayers mouseX={mousePosition.x} mouseY={mousePosition.y} />

      {/* Radial ambient lighting that follows cursor */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle 800px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
              rgba(161, 134, 111, 0.1) 0%, 
              transparent 60%)
          `,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
      />

      {/* Subtle background grid texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 82, 61, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 82, 61, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Soft warm glow following cursor - very subtle */}
      <motion.div
        className="fixed pointer-events-none z-40"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: "translate(-50%, -50%)",
        }}
        transition={{ type: "spring", damping: 40, stiffness: 200 }}
      >
        <motion.div
          style={{
            width: "600px",
            height: "600px",
            background: "radial-gradient(circle, rgba(161, 134, 111, 0.04), rgba(139, 111, 71, 0.02) 40%, transparent 65%)",
            filter: "blur(60px)",
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Floating glassmorphism elements with depth */}
      <FloatingElements mouseX={mousePosition.x} mouseY={mousePosition.y} />

      {/* Main hero content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
        >
          {/* Main heading — animated gradient with shimmer */}
          <motion.h1
            className="relative mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            {/* Word-by-word stagger animation */}
            {["Crack", "Any", "DSA", "Interview."].map((word, i) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.7,
                  delay: 0.3 + i * 0.12,
                  ease: "easeOut",
                }}
                style={{
                  // "DSA" gets the accent color
                  ...(word === "DSA"
                    ? {
                      background: "linear-gradient(135deg, #5EEAD4, #06B6D4, #67E8F9)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      textShadow: "none",
                    }
                    : {
                      color: "rgba(255, 255, 255, 0.95)",
                      textShadow: "0 2px 12px rgba(0,0,0,0.3)",
                    }),
                }}
              >
                {word}
              </motion.span>
            ))}

            {/* Shimmer sweep overlay */}
            <motion.span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(105deg, transparent 40%, rgba(94, 234, 212, 0.12) 50%, transparent 60%)",
                backgroundSize: "200% 100%",
              }}
              animate={{
                backgroundPosition: ["-100% 0%", "200% 0%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 4,
                ease: "easeInOut",
              }}
            />
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            style={{
              color: "var(--color-foreground)",
              fontFamily: "var(--font-body)",
              lineHeight: 1.8,
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            OClario is your AI-powered desktop copilot that helps you think clearly, solve optimally, and perform confidently in interviews.
          </motion.p>

          {/* CTA Buttons with depth */}
          <motion.div
            id="download"
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 scroll-mt-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            <DownloadButton platform="Windows" variant="primary" />
            <DownloadButton platform="macOS" variant="secondary" />
          </motion.div>

          {/* Version info */}
          <motion.div
            className="text-xs tracking-wide font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            style={{
              color: "var(--color-muted-foreground)",
            }}
          >
            Version 1.0 • Secure • Lightweight • Runs Locally
          </motion.div>
        </motion.div>

        {/* Interactive Live Demo */}
        <motion.div
          className="w-full max-w-6xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        >
          <LiveDemo />
        </motion.div>

      </div>

      {/* Feature highlight section */}
      <div id="build" className="relative z-10 scroll-mt-20">
        <FeatureCards />
      </div>

      {/* How It Works section */}
      <div id="how-it-works" className="relative z-10 scroll-mt-20">
        <HowItWorks />
      </div>

      {/* About Us section */}
      <div id="about-us" className="relative z-10 scroll-mt-20">
        <AboutUs />
      </div>

      {/* Section highlight overlay — dims everything except the active section */}
      <AnimatePresence>
        {highlightedSection && (
          <motion.div
            key="dim-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ pointerEvents: "none" }}
          >
            <DimOverlay sectionId={highlightedSection} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom ambient light with depth */}
      <div className="fixed bottom-0 left-0 right-0 h-96 pointer-events-none -z-10">
        <motion.div
          className="h-full"
          style={{
            background: "radial-gradient(ellipse at bottom, rgba(161, 134, 111, 0.1), transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}