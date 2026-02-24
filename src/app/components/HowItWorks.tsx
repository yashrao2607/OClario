import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const languages = [
  { name: "C++", icon: "⚡" },
  { name: "Python", icon: "🐍" },
  { name: "Java", icon: "☕" },
  { name: "JavaScript", icon: "✨" },
  { name: "Go", icon: "🔷" },
  { name: "Rust", icon: "🦀" },
  { name: "TypeScript", icon: "💎" },
  { name: "C#", icon: "🎯" },
];

// Interactive Step 1: Animated App Launch Simulation
function AppLaunchDemo() {
  const [launched, setLaunched] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const handleLaunch = () => {
    if (launched) {
      setLaunched(false);
      setAnalyzing(false);
      return;
    }
    setLaunched(true);
    setTimeout(() => setAnalyzing(true), 800);
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-6 min-h-[320px] flex flex-col"
      style={{
        background: "linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(20, 20, 30, 0.9))",
        border: "1px solid rgba(94, 234, 212, 0.15)",
        boxShadow: `
          0 12px 40px rgba(0, 0, 0, 0.4),
          0 5px 15px rgba(0, 0, 0, 0.3),
          inset 0 1px 1px rgba(255, 255, 255, 0.05)
        `,
      }}
    >
      {/* Mini window titlebar */}
      <div className="flex items-center gap-2 mb-4 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          OClario — AI DSA Copilot
        </span>
      </div>

      {/* App content area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-5">
        <AnimatePresence mode="wait">
          {!launched ? (
            <motion.div
              key="idle"
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              {/* Breathing logo glow */}
              <motion.div
                className="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center relative"
                style={{
                  background: "linear-gradient(135deg, rgba(94, 234, 212, 0.15), rgba(6, 182, 212, 0.1))",
                  border: "1px solid rgba(94, 234, 212, 0.25)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(94, 234, 212, 0.1)",
                    "0 0 40px rgba(94, 234, 212, 0.2)",
                    "0 0 20px rgba(94, 234, 212, 0.1)",
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-3xl">🚀</span>
              </motion.div>
              <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
                Ready to launch
              </p>

              <motion.button
                onClick={handleLaunch}
                className="px-6 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, rgba(94, 234, 212, 0.2), rgba(6, 182, 212, 0.15))",
                  border: "1px solid rgba(94, 234, 212, 0.35)",
                  color: "rgba(94, 234, 212, 0.95)",
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(94, 234, 212, 0.2)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Click to Launch
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="launched"
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Status indicator */}
              <div className="flex items-center gap-2 mb-5">
                <motion.div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#5EEAD4" }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-xs font-medium" style={{ color: "#5EEAD4" }}>
                  Running in background
                </span>
              </div>

              {/* Simulated activity lines */}
              <div className="space-y-3">
                {[
                  { label: "Screen capture", delay: 0.2, width: "100%" },
                  { label: "Problem detection", delay: 0.5, width: "85%" },
                  { label: "Pattern analysis", delay: 0.8, width: "70%" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: item.delay }}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                        {item.label}
                      </span>
                      <motion.span
                        className="text-xs font-mono"
                        style={{ color: "#5EEAD4" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: analyzing ? 1 : 0 }}
                        transition={{ delay: item.delay + 0.3 }}
                      >
                        Active
                      </motion.span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg, #5EEAD4, #06B6D4)",
                        }}
                        initial={{ width: "0%" }}
                        animate={{ width: analyzing ? item.width : "0%" }}
                        transition={{ duration: 1.2, delay: item.delay + 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Reset button */}
              <motion.button
                onClick={handleLaunch}
                className="mt-5 text-xs cursor-pointer px-4 py-1.5 rounded-lg"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                whileHover={{ color: "rgba(255,255,255,0.7)", borderColor: "rgba(255,255,255,0.15)" }}
              >
                Reset demo
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Interactive Step 2: Language Selector
function LanguageSelector() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-6 min-h-[320px] flex flex-col"
      style={{
        background: "linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(20, 20, 30, 0.9))",
        border: "1px solid rgba(94, 234, 212, 0.15)",
        boxShadow: `
          0 12px 40px rgba(0, 0, 0, 0.4),
          0 5px 15px rgba(0, 0, 0, 0.3),
          inset 0 1px 1px rgba(255, 255, 255, 0.05)
        `,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
          Select your language
        </span>
        <AnimatePresence>
          {selected && (
            <motion.span
              className="text-xs px-3 py-1 rounded-full"
              style={{
                background: "rgba(94, 234, 212, 0.15)",
                color: "#5EEAD4",
                border: "1px solid rgba(94, 234, 212, 0.25)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              ✓ {selected}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Language grid */}
      <div className="grid grid-cols-2 gap-2.5 flex-1">
        {languages.map((lang, index) => {
          const isSelected = selected === lang.name;
          const isHovered = hoveredLang === lang.name;

          return (
            <motion.button
              key={lang.name}
              onClick={() => setSelected(isSelected ? null : lang.name)}
              onMouseEnter={() => setHoveredLang(lang.name)}
              onMouseLeave={() => setHoveredLang(null)}
              className="relative flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-left"
              style={{
                background: isSelected
                  ? "rgba(94, 234, 212, 0.12)"
                  : isHovered
                    ? "rgba(255, 255, 255, 0.06)"
                    : "rgba(255, 255, 255, 0.03)",
                border: isSelected
                  ? "1px solid rgba(94, 234, 212, 0.35)"
                  : "1px solid rgba(255, 255, 255, 0.06)",
                transition: "all 0.2s ease",
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Selection glow */}
              {isSelected && (
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{
                    boxShadow: "0 0 20px rgba(94, 234, 212, 0.1), inset 0 0 20px rgba(94, 234, 212, 0.05)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <span className="text-lg">{lang.icon}</span>
              <span
                className="text-sm font-medium"
                style={{
                  color: isSelected ? "#5EEAD4" : "rgba(255,255,255,0.65)",
                  transition: "color 0.2s ease",
                }}
              >
                {lang.name}
              </span>

              {/* Check indicator */}
              <AnimatePresence>
                {isSelected && (
                  <motion.span
                    className="ml-auto text-xs"
                    style={{ color: "#5EEAD4" }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    ✓
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// Interactive Step 3: API Key Setup
function ApiKeySetup() {
  const [step, setStep] = useState<"idle" | "opened" | "pasting" | "saved">("idle");
  const [keyValue, setKeyValue] = useState("");
  const maskedKey = "AIzaSy" + "•".repeat(24) + "x4Qk";

  const handleOpen = () => {
    setStep("opened");
  };

  const handlePaste = () => {
    setStep("pasting");
    let i = 0;
    const interval = setInterval(() => {
      setKeyValue(maskedKey.slice(0, i + 1));
      i++;
      if (i >= maskedKey.length) {
        clearInterval(interval);
        setTimeout(() => setStep("saved"), 500);
      }
    }, 30);
  };

  const handleReset = () => {
    setStep("idle");
    setKeyValue("");
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-6 min-h-[320px] flex flex-col"
      style={{
        background: "linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(20, 20, 30, 0.9))",
        border: "1px solid rgba(94, 234, 212, 0.15)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.4), 0 5px 15px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.05)",
      }}
    >
      {/* Titlebar */}
      <div className="flex items-center gap-2 mb-4 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.4)" }}>Settings</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <AnimatePresence mode="wait">
          {step === "idle" && (
            <motion.div key="idle" className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-5 flex items-center justify-center gap-2">
                <kbd className="px-2.5 py-1 rounded-lg text-xs font-mono" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}>Ctrl</kbd>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>+</span>
                <kbd className="px-2.5 py-1 rounded-lg text-xs font-mono" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}>,</kbd>
              </div>
              <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>Press to open settings</p>
              <motion.button
                onClick={handleOpen}
                className="px-6 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                style={{ background: "rgba(94, 234, 212, 0.15)", border: "1px solid rgba(94, 234, 212, 0.35)", color: "rgba(94, 234, 212, 0.95)" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(94, 234, 212, 0.2)" }}
                whileTap={{ scale: 0.97 }}
              >
                Open Settings
              </motion.button>
            </motion.div>
          )}

          {(step === "opened" || step === "pasting" || step === "saved") && (
            <motion.div key="settings" className="w-full" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Settings panel */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>Gemini API Key</span>
                  {step === "saved" && (
                    <motion.span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(34, 197, 94, 0.15)", color: "#22C55E", border: "1px solid rgba(34, 197, 94, 0.3)" }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      ✓ Saved
                    </motion.span>
                  )}
                </div>

                {/* API key input */}
                <div
                  className="w-full px-4 py-3 rounded-xl text-sm font-mono"
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    border: step === "saved" ? "1px solid rgba(34, 197, 94, 0.3)" : "1px solid rgba(94, 234, 212, 0.2)",
                    color: step === "saved" ? "rgba(34, 197, 94, 0.8)" : "rgba(94, 234, 212, 0.7)",
                    minHeight: "44px",
                    transition: "all 0.3s ease",
                  }}
                >
                  {keyValue || (
                    <span style={{ color: "rgba(255,255,255,0.2)" }}>Paste your API key here...</span>
                  )}
                </div>

                {step === "opened" && (
                  <motion.button
                    onClick={handlePaste}
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                    style={{ background: "rgba(94, 234, 212, 0.12)", border: "1px solid rgba(94, 234, 212, 0.3)", color: "#5EEAD4" }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  >
                    📋 Paste API Key
                  </motion.button>
                )}

                {step === "saved" && (
                  <motion.div className="flex items-center gap-2 mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <motion.div className="w-2 h-2 rounded-full" style={{ background: "#22C55E" }} animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Connected to Gemini API</span>
                  </motion.div>
                )}

                <button onClick={handleReset} className="text-xs cursor-pointer px-4 py-1.5 rounded-lg" style={{ color: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  Reset demo
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Interactive Step 4: Coding Platform Demo
function CodingPlatformDemo() {
  const [running, setRunning] = useState(false);
  const [detected, setDetected] = useState(false);

  const handleStart = () => {
    if (running) {
      setRunning(false);
      setDetected(false);
      return;
    }
    setRunning(true);
    setTimeout(() => setDetected(true), 1500);
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-6 min-h-[320px] flex flex-col"
      style={{
        background: "linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(20, 20, 30, 0.9))",
        border: "1px solid rgba(94, 234, 212, 0.15)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.4), 0 5px 15px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.05)",
      }}
    >
      {/* Fake LeetCode-like header */}
      <div className="flex items-center gap-3 mb-4 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded" style={{ background: "linear-gradient(135deg, #FFA116, #FF6B00)" }} />
          <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>LeetCode</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {running && (
            <motion.div className="flex items-center gap-1.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div className="w-2 h-2 rounded-full" style={{ background: "#5EEAD4" }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
              <span className="text-xs" style={{ color: "#5EEAD4" }}>OClario Active</span>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {/* Problem card */}
        <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(234, 179, 8, 0.15)", color: "#EAB308", border: "1px solid rgba(234, 179, 8, 0.25)" }}>Medium</span>
            <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>#1. Two Sum</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
            Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
          </p>
        </div>

        {/* Detection animation */}
        <AnimatePresence mode="wait">
          {!running ? (
            <motion.div key="start" className="flex-1 flex flex-col items-center justify-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Open a problem and let OClario work its magic</p>
              <motion.button
                onClick={handleStart}
                className="px-6 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                style={{ background: "rgba(94, 234, 212, 0.15)", border: "1px solid rgba(94, 234, 212, 0.35)", color: "#5EEAD4" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(94, 234, 212, 0.2)" }}
                whileTap={{ scale: 0.97 }}
              >
                ▶ Start Solving
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="running" className="flex-1 space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {[
                { label: "Scanning screen...", delay: 0, done: true },
                { label: "Problem detected: Two Sum", delay: 0.4, done: true },
                { label: "Analyzing constraints...", delay: 0.8, done: detected },
                { label: "Generating solutions...", delay: 1.2, done: detected },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-2.5"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: item.delay }}
                >
                  <motion.div
                    className="w-4 h-4 rounded-full flex items-center justify-center text-[8px]"
                    style={{
                      background: item.done ? "rgba(34, 197, 94, 0.2)" : "rgba(255,255,255,0.06)",
                      border: item.done ? "1px solid rgba(34, 197, 94, 0.4)" : "1px solid rgba(255,255,255,0.1)",
                      color: item.done ? "#22C55E" : "rgba(255,255,255,0.3)",
                    }}
                    animate={!item.done ? { opacity: [0.5, 1, 0.5] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    {item.done ? "✓" : ""}
                  </motion.div>
                  <span className="text-xs" style={{ color: item.done ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)" }}>{item.label}</span>
                </motion.div>
              ))}
              <button onClick={handleStart} className="mt-3 text-xs cursor-pointer px-4 py-1.5 rounded-lg" style={{ color: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.08)" }}>
                Reset demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Interactive Step 5: Solution Viewer (Brute Force vs Optimal)
function SolutionViewer() {
  const [activeTab, setActiveTab] = useState<"brute" | "optimal">("brute");

  const solutions = {
    brute: {
      label: "Brute Force",
      complexity: { time: "O(n²)", space: "O(1)" },
      code: `def twoSum(nums, target):
    for i in range(len(nums)):
        for j in range(i+1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
      color: "#F59E0B",
      bgColor: "rgba(245, 158, 11, 0.1)",
      borderColor: "rgba(245, 158, 11, 0.25)",
    },
    optimal: {
      label: "Optimal (HashMap)",
      complexity: { time: "O(n)", space: "O(n)" },
      code: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      color: "#22C55E",
      bgColor: "rgba(34, 197, 94, 0.1)",
      borderColor: "rgba(34, 197, 94, 0.25)",
    },
  };

  const current = solutions[activeTab];

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-6 min-h-[320px] flex flex-col"
      style={{
        background: "linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(20, 20, 30, 0.9))",
        border: "1px solid rgba(94, 234, 212, 0.15)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.4), 0 5px 15px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.05)",
      }}
    >
      {/* Tab switcher */}
      <div className="flex gap-2 mb-4 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
        {(["brute", "optimal"] as const).map((tab) => (
          <motion.button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer relative"
            style={{
              background: activeTab === tab ? solutions[tab].bgColor : "transparent",
              border: activeTab === tab ? `1px solid ${solutions[tab].borderColor}` : "1px solid transparent",
              color: activeTab === tab ? solutions[tab].color : "rgba(255,255,255,0.45)",
              transition: "all 0.3s ease",
            }}
            whileTap={{ scale: 0.97 }}
          >
            {solutions[tab].label}
          </motion.button>
        ))}
      </div>

      {/* Complexity badges */}
      <div className="flex gap-3 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Time:</span>
          <motion.span
            key={`time-${activeTab}`}
            className="text-xs font-mono px-2 py-0.5 rounded-md"
            style={{ background: current.bgColor, color: current.color, border: `1px solid ${current.borderColor}` }}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {current.complexity.time}
          </motion.span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Space:</span>
          <motion.span
            key={`space-${activeTab}`}
            className="text-xs font-mono px-2 py-0.5 rounded-md"
            style={{ background: current.bgColor, color: current.color, border: `1px solid ${current.borderColor}` }}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {current.complexity.space}
          </motion.span>
        </div>
      </div>

      {/* Code block */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="flex-1 rounded-xl p-4 font-mono text-xs leading-relaxed overflow-auto"
          style={{
            background: "rgba(0, 0, 0, 0.4)",
            border: `1px solid ${current.borderColor}`,
          }}
          initial={{ opacity: 0, x: activeTab === "optimal" ? 15 : -15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: activeTab === "optimal" ? -15 : 15 }}
          transition={{ duration: 0.3 }}
        >
          <pre style={{ color: "rgba(255,255,255,0.75)", whiteSpace: "pre-wrap" }}>
            {current.code}
          </pre>
        </motion.div>
      </AnimatePresence>

      {/* Comparison hint */}
      {activeTab === "brute" && (
        <motion.p
          className="text-xs mt-3 text-center"
          style={{ color: "rgba(255,255,255,0.3)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          👆 Try switching to the Optimal solution
        </motion.p>
      )}
      {activeTab === "optimal" && (
        <motion.p
          className="text-xs mt-3 text-center"
          style={{ color: "rgba(34, 197, 94, 0.6)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          ✨ ~100x faster for large inputs!
        </motion.p>
      )}
    </div>
  );
}

const steps = [
  {
    number: "01",
    title: "Open the OClario app",
    description: "Launch the desktop application and let it run quietly in the background during your interview.",
    interactive: "launch",
  },
  {
    number: "02",
    title: "Choose your preferred programming language",
    description: "Select the language you'll be using for your interview from our extensive list of supported languages.",
    interactive: "language",
  },
  {
    number: "03",
    title: "Add your Gemini API key",
    description: "Press Ctrl + , to open settings and paste your Gemini API key to power the AI engine behind OClario.",
    interactive: "apikey",
  },
  {
    number: "04",
    title: "Open any coding platform and start solving",
    description: "Navigate to LeetCode, HackerRank, or any coding platform. OClario detects the problem automatically and starts analyzing.",
    interactive: "platform",
  },
  {
    number: "05",
    title: "Get brute force & optimal solutions instantly",
    description: "OClario presents both the brute force approach and the optimal solution with time and space complexity analysis.",
    interactive: "solution",
  },
];

export function HowItWorks() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24">
      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2
          className="text-3xl md:text-4xl font-semibold mb-4"
          style={{
            color: "var(--color-foreground)",
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.02em",
          }}
        >
          How it Works
        </h2>
        <p
          className="text-lg max-w-2xl mx-auto"
          style={{ color: "var(--color-muted-foreground)" }}
        >
          Get started in seconds with our intuitive workflow
        </p>
      </motion.div>

      {/* Steps */}
      <div className="space-y-16">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative"
          >
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left side - Content */}
              <div className="flex-1 lg:text-left text-center">
                {/* Step number with glow */}
                <div className="relative inline-block mb-6">
                  {/* Glow behind number */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: "radial-gradient(circle, rgba(161, 134, 111, 0.2), transparent 70%)",
                      filter: "blur(20px)",
                      transform: "scale(1.5)",
                    }}
                    animate={{
                      opacity: [0.4, 0.6, 0.4],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  <div
                    className="relative px-5 py-2 rounded-xl font-semibold text-sm tracking-wider"
                    style={{
                      background: "linear-gradient(135deg, rgba(139, 111, 71, 0.15), rgba(161, 134, 111, 0.1))",
                      border: "1px solid rgba(161, 134, 111, 0.3)",
                      color: "var(--color-foreground)",
                      boxShadow: `
                          0 4px 12px rgba(139, 111, 71, 0.1),
                          inset 0 1px 1px rgba(255, 255, 255, 0.4)
                        `,
                    }}
                  >
                    STEP {step.number}
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-2xl md:text-3xl font-semibold mb-4"
                  style={{
                    color: "var(--color-foreground)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="text-base md:text-lg leading-relaxed max-w-lg lg:mx-0 mx-auto"
                  style={{ color: "var(--color-muted-foreground)" }}
                >
                  {step.description}
                </p>
              </div>

              {/* Right side - Interactive Element */}
              <div className="flex-1 w-full">
                <motion.div
                  className="relative group"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {/* Depth shadow */}
                  <div
                    className="absolute inset-0 translate-y-4 rounded-2xl"
                    style={{
                      background: "rgba(94, 234, 212, 0.03)",
                      filter: "blur(20px)",
                    }}
                  />

                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl -z-10 pointer-events-none opacity-0 group-hover:opacity-100"
                    style={{
                      background: "radial-gradient(ellipse at center, rgba(94, 234, 212, 0.08), transparent 70%)",
                      filter: "blur(25px)",
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Interactive component */}
                  {step.interactive === "launch" && <AppLaunchDemo />}
                  {step.interactive === "language" && <LanguageSelector />}
                  {step.interactive === "apikey" && <ApiKeySetup />}
                  {step.interactive === "platform" && <CodingPlatformDemo />}
                  {step.interactive === "solution" && <SolutionViewer />}
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
