import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const demoLanguages = ["C++", "Python", "Java", "JavaScript"];

const demoSteps = [
  { id: "launch", label: "Launch", icon: "🚀" },
  { id: "language", label: "Language", icon: "⚡" },
  { id: "detect", label: "Detect", icon: "🔍" },
  { id: "solve", label: "Solve", icon: "✨" },
];

export function LiveDemo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedLang, setSelectedLang] = useState("Python");
  const [solutionTab, setSolutionTab] = useState<"brute" | "optimal">("brute");

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 3));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 0));

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Demo container */}
      <motion.div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(10, 10, 18, 0.98), rgba(15, 15, 25, 0.95))",
          border: "1px solid rgba(94, 234, 212, 0.12)",
          boxShadow: `
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 8px 24px rgba(0, 0, 0, 0.3),
            0 0 80px rgba(94, 234, 212, 0.04)
          `,
        }}
      >
        {/* Window titlebar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <div className="w-3 h-3 rounded-full bg-green-400/70" />
            </div>
            <span className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.35)" }}>
              OClario — Live Demo
            </span>
          </div>

          {/* Step progress dots */}
          <div className="flex items-center gap-1.5">
            {demoSteps.map((step, i) => (
              <motion.button
                key={step.id}
                onClick={() => setCurrentStep(i)}
                className="flex items-center gap-1 px-2 py-1 rounded-md cursor-pointer"
                style={{
                  background: i === currentStep ? "rgba(94, 234, 212, 0.12)" : "transparent",
                  border: i === currentStep ? "1px solid rgba(94, 234, 212, 0.25)" : "1px solid transparent",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-[10px]">{step.icon}</span>
                <span
                  className="text-[10px] font-medium hidden sm:inline"
                  style={{ color: i === currentStep ? "#5EEAD4" : i < currentStep ? "rgba(94, 234, 212, 0.5)" : "rgba(255,255,255,0.25)" }}
                >
                  {step.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Main content area */}
        <div className="p-6 md:p-8 min-h-[360px] flex flex-col">
          <AnimatePresence mode="wait">
            {/* Step 1: Launch */}
            {currentStep === 0 && (
              <motion.div
                key="launch"
                className="flex-1 flex flex-col items-center justify-center text-center gap-5"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                <motion.div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(94, 234, 212, 0.1), rgba(6, 182, 212, 0.08))",
                    border: "1px solid rgba(94, 234, 212, 0.2)",
                  }}
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(94, 234, 212, 0.1)",
                      "0 0 40px rgba(94, 234, 212, 0.15)",
                      "0 0 0px rgba(94, 234, 212, 0.1)",
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="text-4xl">🚀</span>
                </motion.div>

                <div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "rgba(255,255,255,0.9)" }}>
                    Launch OClario
                  </h3>
                  <p className="text-sm max-w-md" style={{ color: "rgba(255,255,255,0.4)" }}>
                    The app starts silently in the background — no setup, no distractions. Just open and go.
                  </p>
                </div>

                {/* Animated status indicators */}
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  {["System Tray Active", "Low Resource Usage", "Ready"].map((label, i) => (
                    <motion.div
                      key={label}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                      style={{
                        background: "rgba(34, 197, 94, 0.08)",
                        border: "1px solid rgba(34, 197, 94, 0.2)",
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.15 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-[11px]" style={{ color: "rgba(34, 197, 94, 0.8)" }}>{label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Language Selection */}
            {currentStep === 1 && (
              <motion.div
                key="language"
                className="flex-1 flex flex-col"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="text-lg font-semibold mb-1" style={{ color: "rgba(255,255,255,0.9)" }}>
                  Choose your language
                </h3>
                <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Select the language you'll use in the interview
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {demoLanguages.map((lang, i) => {
                    const icons: Record<string, string> = { "C++": "⚡", Python: "🐍", Java: "☕", JavaScript: "✨" };
                    const isActive = selectedLang === lang;
                    return (
                      <motion.button
                        key={lang}
                        onClick={() => setSelectedLang(lang)}
                        className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl cursor-pointer"
                        style={{
                          background: isActive ? "rgba(94, 234, 212, 0.12)" : "rgba(255,255,255,0.03)",
                          border: isActive ? "1px solid rgba(94, 234, 212, 0.4)" : "1px solid rgba(255,255,255,0.06)",
                          transition: "all 0.25s ease",
                        }}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span className="text-lg">{icons[lang]}</span>
                        <span className="text-sm font-medium" style={{ color: isActive ? "#5EEAD4" : "rgba(255,255,255,0.55)" }}>
                          {lang}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Config preview */}
                <motion.div
                  className="rounded-xl p-4 mt-auto"
                  style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.05)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <pre className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>{"// clario.config"}</span>{"\n"}
                    <span style={{ color: "#5EEAD4" }}>language</span>: <span style={{ color: "#F59E0B" }}>"{selectedLang}"</span>{"\n"}
                    <span style={{ color: "#5EEAD4" }}>mode</span>:     <span style={{ color: "#F59E0B" }}>"interview"</span>{"\n"}
                    <span style={{ color: "#5EEAD4" }}>ai</span>:       <span style={{ color: "#F59E0B" }}>"gemini-pro"</span>
                  </pre>
                </motion.div>
              </motion.div>
            )}

            {/* Step 3: Problem Detection */}
            {currentStep === 2 && (
              <motion.div
                key="detect"
                className="flex-1 flex flex-col"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="text-lg font-semibold mb-1" style={{ color: "rgba(255,255,255,0.9)" }}>
                  Problem Auto-Detection
                </h3>
                <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.35)" }}>
                  OClario scans your screen and identifies the coding problem
                </p>

                {/* Simulated screen scan */}
                <div className="rounded-xl overflow-hidden mb-4" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  {/* Fake browser bar */}
                  <div className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="w-4 h-4 rounded" style={{ background: "linear-gradient(135deg, #FFA116, #FF6B00)" }} />
                    <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>leetcode.com/problems/two-sum</span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(234, 179, 8, 0.15)", color: "#EAB308" }}>Medium</span>
                      <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>1. Two Sum</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                      Given an array of integers <code className="px-1 rounded" style={{ background: "rgba(255,255,255,0.06)" }}>nums</code> and an integer <code className="px-1 rounded" style={{ background: "rgba(255,255,255,0.06)" }}>target</code>, return indices of the two numbers such that they add up to target.
                    </p>
                  </div>
                </div>

                {/* Detection progress */}
                <div className="space-y-2.5">
                  {[
                    { text: "Screen captured", delay: 0.2 },
                    { text: "Problem identified: Two Sum", delay: 0.5 },
                    { text: "Constraints parsed: n ≤ 10⁴", delay: 0.8 },
                    { text: "Patterns matched: HashMap, Two-pointer", delay: 1.1 },
                  ].map((item) => (
                    <motion.div
                      key={item.text}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: item.delay }}
                    >
                      <motion.div
                        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(34, 197, 94, 0.15)", border: "1px solid rgba(34, 197, 94, 0.3)" }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: item.delay + 0.2, type: "spring" }}
                      >
                        <span className="text-[8px]" style={{ color: "#22C55E" }}>✓</span>
                      </motion.div>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4: Solution */}
            {currentStep === 3 && (
              <motion.div
                key="solve"
                className="flex-1 flex flex-col"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="text-lg font-semibold mb-1" style={{ color: "rgba(255,255,255,0.9)" }}>
                  Instant Solutions
                </h3>
                <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Both brute force and optimal approaches — with complexity analysis
                </p>

                {/* Tab switch */}
                <div className="flex gap-2 mb-4">
                  {(["brute", "optimal"] as const).map((tab) => {
                    const active = solutionTab === tab;
                    const color = tab === "brute" ? "#F59E0B" : "#22C55E";
                    return (
                      <button
                        key={tab}
                        onClick={() => setSolutionTab(tab)}
                        className="flex-1 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
                        style={{
                          background: active ? `${color}15` : "rgba(255,255,255,0.03)",
                          border: active ? `1px solid ${color}40` : "1px solid rgba(255,255,255,0.06)",
                          color: active ? color : "rgba(255,255,255,0.4)",
                          transition: "all 0.25s",
                        }}
                      >
                        {tab === "brute" ? "Brute Force — O(n²)" : "Optimal — O(n)"}
                      </button>
                    );
                  })}
                </div>

                {/* Code */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={solutionTab}
                    className="flex-1 rounded-xl p-4 font-mono text-xs leading-relaxed overflow-auto"
                    style={{
                      background: "rgba(0,0,0,0.35)",
                      border: `1px solid ${solutionTab === "brute" ? "rgba(245,158,11,0.2)" : "rgba(34,197,94,0.2)"}`,
                    }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {solutionTab === "brute" ? (
                      <pre style={{ color: "rgba(255,255,255,0.7)", whiteSpace: "pre-wrap" }}>
                        {`def twoSum(nums, target):
    for i in range(len(nums)):
        for j in range(i+1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`}
                      </pre>
                    ) : (
                      <pre style={{ color: "rgba(255,255,255,0.7)", whiteSpace: "pre-wrap" }}>
                        {`def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`}
                      </pre>
                    )}
                  </motion.div>
                </AnimatePresence>

                {solutionTab === "optimal" && (
                  <motion.p
                    className="text-xs mt-3 text-center"
                    style={{ color: "rgba(34, 197, 94, 0.6)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    ✨ HashMap approach: ~100x faster for large inputs
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom navigation bar */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <motion.button
            onClick={goBack}
            className="px-4 py-2 rounded-xl text-xs font-medium cursor-pointer"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.4)",
              opacity: currentStep === 0 ? 0.3 : 1,
              pointerEvents: currentStep === 0 ? "none" : "auto",
            }}
            whileHover={{ background: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.96 }}
          >
            ← Back
          </motion.button>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {demoSteps.map((_, i) => (
              <motion.div
                key={i}
                className="rounded-full"
                style={{
                  width: i === currentStep ? 20 : 6,
                  height: 6,
                  background: i === currentStep
                    ? "linear-gradient(90deg, #5EEAD4, #06B6D4)"
                    : i < currentStep
                      ? "rgba(94, 234, 212, 0.4)"
                      : "rgba(255,255,255,0.1)",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <motion.button
            onClick={currentStep < 3 ? goNext : () => setCurrentStep(0)}
            className="px-5 py-2 rounded-xl text-xs font-medium cursor-pointer"
            style={{
              background: "rgba(94, 234, 212, 0.12)",
              border: "1px solid rgba(94, 234, 212, 0.3)",
              color: "#5EEAD4",
            }}
            whileHover={{ boxShadow: "0 0 20px rgba(94, 234, 212, 0.15)" }}
            whileTap={{ scale: 0.96 }}
          >
            {currentStep < 3 ? "Next →" : "↻ Replay"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
