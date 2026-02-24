import { motion } from "motion/react";
import { Brain, Zap, Target, Video, Shield, Code } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Pattern Recognition",
    description: "Automatically identifies the optimal DSA pattern for each problem.",
  },
  {
    icon: Zap,
    title: "Real-Time Thinking Support",
    description: "Get structured guidance while solving problems.",
  },
  {
    icon: Target,
    title: "Structured Interview Simulation",
    description: "Practice in realistic interview environments.",
  },
  {
    icon: Video,
    title: "Works Seamlessly During Live Interviews",
    description: "Optimized to run smoothly alongside Zoom, Google Meet, and other video platforms without performance drops.",
  },
  {
    icon: Shield,
    title: "Privacy-First & Lightweight",
    description: "Runs locally on your machine with minimal system footprint and secure architecture.",
  },
  {
    icon: Code,
    title: "Multi-Language Code Support",
    description: "Solutions in Python, Java, C++, JavaScript, and more — formatted and ready to use in your preferred language.",
  },
];

export function FeatureCards() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24">
      {/* Section header */}
      <motion.div
        className="text-center mb-16"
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
          Built for Excellence
        </h2>
        <p
          className="text-lg max-w-2xl mx-auto"
          style={{ color: "var(--color-muted-foreground)" }}
        >
          A professional toolkit designed to elevate your interview preparation
        </p>
      </motion.div>

      {/* Feature cards grid - 2 columns on mobile, 3 on tablet, optimized layout on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="relative group h-full"
          >
            {/* Depth layer 1 - Furthest back shadow */}
            <motion.div
              className="absolute inset-0 translate-y-4 rounded-2xl"
              style={{
                background: "rgba(139, 111, 71, 0.03)",
                filter: "blur(25px)",
              }}
              whileHover={{
                translateY: 8,
                opacity: 0.7,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />

            {/* Depth layer 2 - Middle shadow */}
            <motion.div
              className="absolute inset-0 translate-y-2 rounded-2xl"
              style={{
                background: "rgba(139, 111, 71, 0.04)",
                filter: "blur(15px)",
              }}
              whileHover={{
                translateY: 4,
                opacity: 0.8,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />

            {/* Main card */}
            <motion.div
              className="relative p-8 rounded-2xl transition-all duration-500 h-full flex flex-col"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
                backdropFilter: "blur(50px)",
                border: "1px solid rgba(161, 134, 111, 0.18)",
                boxShadow: `
                    0 10px 30px rgba(0,0,0,0.35),
                    0 6px 18px rgba(0,0,0,0.25),
                    inset 0 1px 2px rgba(255, 255, 255, 0.04)
                  `,
                transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease, background 0.35s ease",
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
                boxShadow: `0 18px 50px rgba(99,82,61,0.18), 0 8px 30px rgba(99,82,61,0.12)`,
                transition: { duration: 0.35, ease: "easeOut" },
              }}
            >
              {/* Top light reflection - animates subtly */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-32 rounded-t-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.35), transparent)",
                }}
                animate={{
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
              />

              {/* Warm ambient glow on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
                style={{
                  background: "radial-gradient(circle at 50% 0%, rgba(161, 134, 111, 0.12), transparent 70%)",
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Icon container with depth and light reflection */}
              <div className="relative mb-6">
                {/* Icon shadow - deeper for depth */}
                <div
                  className="absolute inset-0 translate-y-1.5 w-16 h-16 rounded-xl"
                  style={{
                    background: "rgba(139, 111, 71, 0.08)",
                    filter: "blur(8px)",
                  }}
                />

                <motion.div
                  className="relative w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-500"
                  style={{
                    background: "linear-gradient(135deg, var(--color-accent), rgba(255,255,255,0.02))",
                    border: "1px solid rgba(161, 134, 111, 0.12)",
                    boxShadow: `
                      0 6px 18px rgba(0,0,0,0.28),
                      0 3px 8px rgba(0,0,0,0.18),
                      inset 0 1px 1px rgba(255, 255, 255, 0.02)
                    `,
                  }}
                  whileHover={{
                    scale: 1.08,
                    boxShadow: `0 14px 36px rgba(99,82,61,0.16), 0 6px 20px rgba(99,82,61,0.08)`,
                  }}
                  transition={{ duration: 0.24 }}
                >
                  {/* Light reflection on icon container */}
                  <div
                    className="absolute top-1 left-1 right-1 h-5 rounded-t-lg"
                    style={{
                      background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.5), transparent)",
                    }}
                  />

                  {/* Animated glow behind icon */}
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "radial-gradient(circle, rgba(161, 134, 111, 0.15), transparent 70%)",
                      filter: "blur(10px)",
                    }}
                    animate={{
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                  />

                  <feature.icon
                    className="relative w-7 h-7"
                    style={{
                      color: "var(--color-accent-foreground)",
                      filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.45))",
                      transition: "color 0.25s ease, filter 0.25s ease",
                    }}
                  />
                </motion.div>
              </div>

              {/* Title */}
              <h3
                className="relative text-lg font-semibold mb-3 leading-snug"
                style={{
                  color: "var(--color-foreground)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "-0.01em",
                }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className="relative text-sm leading-relaxed"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                {feature.description}
              </p>

              {/* Bottom edge light reflection */}
              <div
                className="absolute bottom-0 left-0 right-0 h-16 rounded-b-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(255, 255, 255, 0.15), transparent)",
                }}
              />
            </motion.div>

            {/* Elevated shadow on hover - smooth warm glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl -z-10 pointer-events-none"
              initial={{ opacity: 0 }}
              whileHover={{
                opacity: 1,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              style={{
                background: "radial-gradient(ellipse at center, rgba(161, 134, 111, 0.15), transparent 70%)",
                filter: "blur(30px)",
              }}
            />

            {/* Outer glow layer for extra depth */}
            <motion.div
              className="absolute inset-0 rounded-2xl -z-20 pointer-events-none"
              initial={{ opacity: 0 }}
              whileHover={{
                opacity: 1,
                transition: { duration: 0.5, ease: "easeOut" }
              }}
              style={{
                boxShadow: "0 30px 60px rgba(139, 111, 71, 0.15)",
                filter: "blur(15px)",
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom center the last row on desktop for visual balance */}
      <style>{`
        @media (min-width: 1024px) {
          .grid.lg\\:grid-cols-3 > *:nth-child(4) {
            grid-column: 1 / 2;
          }
          .grid.lg\\:grid-cols-3 > *:nth-child(5) {
            grid-column: 2 / 3;
          }
        }
      `}</style>
    </div>
  );
}
