import { motion, useScroll, useTransform } from "framer-motion";

// ScrollLoop Indicator - Circular progress ring showing scroll progress
// Fixed position top-right, shows how far down the page user has scrolled

export function ScrollLoop() {
  const { scrollYProgress } = useScroll();

  // Rotate the ring based on scroll progress
  const rotate = useTransform(scrollYProgress, [0, 1], ["0deg", "360deg"]);

  // Stroke dashoffset for the progress ring animation
  const strokeDashoffset = useTransform(scrollYProgress, [0, 1], [125.6, 0]);

  // Subtle scale pulse at start/end
  const scale = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0.8, 1, 1, 0.8]);

  return (
    <motion.div
      className="scroll-loop-indicator"
      style={{ rotate, scale }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 50 50" className="scroll-loop-svg">
        {/* Background track */}
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="rgba(0, 201, 141, 0.15)"
          strokeWidth="3"
          className="scroll-loop-track"
        />

        {/* Progress ring - animated */}
        <motion.circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#00c98d"
          strokeWidth="3"
          strokeDasharray="125.6"
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="scroll-loop-progress"
          style={{
            transformOrigin: "25px 25px",
            rotate: -90
          }}
        />

        {/* Center dot - pulses */}
        <motion.circle
          cx="25"
          cy="25"
          r="6"
          fill="#00c98d"
          className="scroll-loop-core"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {/* Optional: Scroll percentage text */}
      <motion.span
        className="scroll-loop-percent"
        style={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      >
        {Math.round(useTransform(scrollYProgress, [0, 1], [0, 100]))}%
      </motion.span>
    </motion.div>
  );
}

// Alternative: Simplified version without percentage text (cleaner)
export function ScrollLoopMinimal() {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], ["0deg", "360deg"]);
  const strokeDashoffset = useTransform(scrollYProgress, [0, 1], [125.6, 0]);

  return (
    <motion.div
      className="scroll-loop-indicator scroll-loop-minimal"
      style={{ rotate }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 50 50" className="scroll-loop-svg">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="rgba(0, 201, 141, 0.15)"
          strokeWidth="3"
        />
        <motion.circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#00c98d"
          strokeWidth="3"
          strokeDasharray="125.6"
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transformOrigin: "25px 25px", rotate: -90 }}
        />
        <circle
          cx="25"
          cy="25"
          r="5"
          fill="#00c98d"
          opacity="0.8"
        />
      </svg>
    </motion.div>
  );
}

export default ScrollLoop;