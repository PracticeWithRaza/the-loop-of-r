import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from 'lenis'; // Nayi official library

// Components
import Navbar from "./components/Navbar";
import { Loader } from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import { ScrollLoopMinimal } from "./components/ScrollLoop";

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Explore from "./sections/Explore";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

import "./App.css";
import "./components/CustomCursor.css";

function App() {
  const [loading, setLoading] = useState(true);

  // Lenis smooth scroll setup
  useEffect(() => {
    // Jo users motion kam karna chahte hain, unke liye smooth scroll band.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  // Fallback for loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleLoaderFinish = () => {
    setLoading(false);
  };

  return (
    <div className="app">
      <CustomCursor />

      {/* Preloader */}
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onFinish={handleLoaderFinish} />}
      </AnimatePresence>

      {/* Main Content */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ScrollLoopMinimal />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Explore />
            <Projects />
            <Contact />
          </main>
          <footer style={{ padding: '40px 0', textAlign: 'center', opacity: 0.3, fontSize: '10px', letterSpacing: '2px' }}>
            © {new Date().getFullYear()} THE LOOP OF R. ALL RIGHTS RESERVED.
          </footer>
        </motion.div>
      )}
    </div>
  );
}

export default App;
