import { motion, useScroll, useTransform } from "motion/react";

interface DepthLayersProps {
  mouseX: number;
  mouseY: number;
}

export function DepthLayers({ mouseX, mouseY }: DepthLayersProps) {
  const { scrollY } = useScroll();
  
  // Different parallax speeds for depth
  const layer1Y = useTransform(scrollY, [0, 1000], [0, -150]);
  const layer2Y = useTransform(scrollY, [0, 1000], [0, -100]);
  const layer3Y = useTransform(scrollY, [0, 1000], [0, -50]);

  // Mouse-based parallax for depth
  const parallax1X = (mouseX - 0.5) * -30;
  const parallax1Y = (mouseY - 0.5) * -30;
  const parallax2X = (mouseX - 0.5) * -15;
  const parallax2Y = (mouseY - 0.5) * -15;
  const parallax3X = (mouseX - 0.5) * -5;
  const parallax3Y = (mouseY - 0.5) * -5;

  return (
    <>
      {/* Back layer - deepest */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          y: layer1Y,
          x: parallax1X,
        }}
      >
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(161, 134, 111, 0.06), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(139, 111, 71, 0.05), transparent 70%)",
            filter: "blur(100px)",
          }}
        />
      </motion.div>

      {/* Middle layer */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          y: layer2Y,
          x: parallax2X,
        }}
      >
        <div 
          className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(161, 134, 111, 0.08), transparent 65%)",
            filter: "blur(60px)",
          }}
        />
      </motion.div>

      {/* Front layer - closest */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          y: layer3Y,
          x: parallax3X,
        }}
      >
        <div 
          className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(139, 111, 71, 0.1), transparent 60%)",
            filter: "blur(40px)",
          }}
        />
      </motion.div>
    </>
  );
}
