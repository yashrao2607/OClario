import { motion } from "motion/react";
import { useState, useRef } from "react";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  platform: "Windows" | "macOS";
  variant: "primary" | "secondary";
}

export function DownloadButton({ platform, variant }: DownloadButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    // Track mouse for spotlight effect
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    // Magnetic pull
    const cx = e.clientX - rect.left - rect.width / 2;
    const cy = e.clientY - rect.top - rect.height / 2;
    buttonRef.current.style.transform = `translate(${cx * 0.1}px, ${cy * 0.1}px)`;
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    buttonRef.current.style.transform = "translate(0, 0)";
    setIsHovered(false);
  };

  const isPrimary = variant === "primary";

  return (
    <div className="relative group">
      {/* Glow behind the button */}
      <motion.div
        className="absolute -inset-1 rounded-2xl pointer-events-none"
        style={{
          background: isPrimary
            ? "linear-gradient(135deg, rgba(94, 234, 212, 0.25), rgba(6, 182, 212, 0.2))"
            : "rgba(94, 234, 212, 0.08)",
          filter: "blur(16px)",
        }}
        animate={{
          opacity: isHovered ? 1 : isPrimary ? 0.5 : 0.2,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.4 }}
      />

      <motion.button
        ref={buttonRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="relative px-8 py-4 rounded-2xl font-semibold text-sm overflow-hidden cursor-pointer"
        style={{
          background: isPrimary
            ? "linear-gradient(135deg, rgba(94, 234, 212, 0.18), rgba(6, 182, 212, 0.12))"
            : "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(30px)",
          border: isPrimary
            ? "1px solid rgba(94, 234, 212, 0.4)"
            : "1px solid rgba(255, 255, 255, 0.1)",
          color: isPrimary ? "#5EEAD4" : "rgba(255, 255, 255, 0.55)",
          boxShadow: isPrimary
            ? `
                0 8px 24px rgba(94, 234, 212, 0.12),
                0 2px 8px rgba(0, 0, 0, 0.3),
                inset 0 1px 1px rgba(255, 255, 255, 0.08)
              `
            : `
                0 4px 16px rgba(0, 0, 0, 0.2),
                0 1px 4px rgba(0, 0, 0, 0.15),
                inset 0 1px 1px rgba(255, 255, 255, 0.05)
              `,
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Cursor spotlight effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle 120px at ${mousePos.x}px ${mousePos.y}px, 
              ${isPrimary ? "rgba(94, 234, 212, 0.15)" : "rgba(255, 255, 255, 0.08)"}, 
              transparent 60%)`,
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />

        {/* Top edge highlight */}
        <div
          className="absolute top-0 left-4 right-4 h-px pointer-events-none"
          style={{
            background: isPrimary
              ? "linear-gradient(90deg, transparent, rgba(94, 234, 212, 0.4), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)",
          }}
        />

        {/* Button content */}
        <span className="relative z-10 flex items-center gap-2.5 justify-center">
          <motion.span
            animate={isPrimary && isHovered ? { y: [0, -2, 0] } : {}}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.5 }}
          >
            <Download className="w-4 h-4" />
          </motion.span>
          <span>{platform === "Windows" ? "Coming soon for Windows" : "Coming soon for Mac"}</span>
        </span>

        {/* Shimmer sweep for primary */}
        {isPrimary && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 40%, rgba(94, 234, 212, 0.12) 50%, transparent 60%)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: ["-100% 0%", "200% 0%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.button>
    </div>
  );
}
