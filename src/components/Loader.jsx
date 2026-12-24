import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import logoIcon from "../assets/logo-icon.png";

// Loader Component - Futuristic Preloader / Splash Screen
export function Loader({ onFinish }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide loader after 1.8 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) setTimeout(onFinish, 600); // Trigger finish callback after exit animation
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="preloader-content">
            {/* Outer spinning cyan ring */}
            <motion.div
              className="preloader-ring ring-outer"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner spinning emerald ring */}
            <motion.div
              className="preloader-ring ring-inner"
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />

            {/* Pulsing center logo */}
            <motion.div
              className="preloader-logo-wrap"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 0.95, 1], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <img src={logoIcon} alt="Loop of R" className="preloader-logo" />
            </motion.div>
          </div>

          {/* Loading text with animated dots */}
          <motion.div
            className="preloader-text-wrap"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="preloader-text">ENTERING THE LOOP</span>
            <span className="preloader-dots">
              <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }}>.</motion.span>
              <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}>.</motion.span>
              <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}>.</motion.span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Loader;