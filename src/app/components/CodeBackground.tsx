import { motion } from "motion/react";
import { useEffect, useState } from "react";

const codeLines = [
  "function mergeSortDSA(arr: number[]) {",
  "  if (arr.length <= 1) return arr;",
  "  const mid = Math.floor(arr.length / 2);",
  "  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));",
  "}",
  "",
  "class BinaryTreeNode {",
  "  constructor(public val: number, public left = null, public right = null) {}",
  "}",
  "",
  "const twoSum = (nums: number[], target: number): number[] => {",
  "  const map = new Map<number, number>();",
  "  for (let i = 0; i < nums.length; i++) {",
  "    const complement = target - nums[i];",
  "    if (map.has(complement)) return [map.get(complement)!, i];",
  "    map.set(nums[i], i);",
  "  }",
  "  return [];",
  "};",
];

export function CodeBackground() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev.length >= codeLines.length) return [];
        return [...prev, prev.length];
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute top-1/4 left-[5%] w-[90%] max-w-3xl">
        {codeLines.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={
              visibleLines.includes(index)
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -20 }
            }
            transition={{ duration: 0.3 }}
            className="font-mono text-sm mb-1"
            style={{
              color: line.includes("function") || line.includes("class") || line.includes("const")
                ? "rgba(139, 92, 246, 0.6)"
                : "rgba(99, 102, 241, 0.4)",
            }}
          >
            {line || "\u00A0"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
