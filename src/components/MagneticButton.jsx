import { motion, useMotionValue } from "framer-motion";
import { useRef, useEffect, forwardRef } from "react";

// Magnetic Button Component - Cursor follow effect
// Reusable component for any button that needs magnetic attraction

const MagneticButton = forwardRef(function MagneticButton({
  children,
  className = "",
  style = {},
  onClick,
  ...props
}, ref) {
  const buttonRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Combined ref for external access + internal magnetic logic
  const combinedRef = (el) => {
    buttonRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      // Magnetic strength - 0.3 gives subtle but noticeable effect
      x.set((e.clientX - centerX) * 0.3);
      y.set((e.clientY - centerY) * 0.3);
    };

    const handleLeave = () => {
      x.set(0);
      y.set(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y]);

  return (
    <motion.button
      ref={combinedRef}
      className={`magnetic-btn ${className}`}
      style={{
        ...style,
        x,
        y,
        transformOrigin: "center center",
      }}
      // Spring physics for organic magnetic feel
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
});

MagneticButton.displayName = "MagneticButton";

export default MagneticButton;