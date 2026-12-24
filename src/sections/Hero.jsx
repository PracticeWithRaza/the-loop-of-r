import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import logoIcon from "../assets/logo-icon.png";
import "./Hero.css";
import MagneticButton from "../components/MagneticButton";

// Deterministic ambient particles to avoid re-render jumps
const ambientParticles = [
  { id: 1, top: "18%", left: "12%", size: 4, duration: 6, delay: 0 },
  { id: 2, top: "35%", left: "28%", size: 6, duration: 8, delay: 1 },
  { id: 3, top: "70%", left: "15%", size: 3, duration: 7, delay: 2 },
  { id: 4, top: "85%", left: "40%", size: 5, duration: 9, delay: 0.5 },
  { id: 5, top: "25%", left: "65%", size: 4, duration: 6.5, delay: 1.5 },
  { id: 6, top: "60%", left: "80%", size: 6, duration: 7.5, delay: 2.5 },
  { id: 7, top: "80%", left: "90%", size: 3, duration: 8.5, delay: 3 },
  { id: 8, top: "15%", left: "85%", size: 5, duration: 6.8, delay: 1 },
];

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Background neon glow effects */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      {/* Ambient Floating Neon Particles */}
      <div className="hero-particles-container" aria-hidden="true">
        {ambientParticles.map((p) => (
          <motion.div
            key={p.id}
            className="hero-particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Content Left */}
      <div className="hero-content">
        <motion.div
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot"></span>
          WELCOME TO MY DIGITAL WORLD
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          DIFFERENT
          <br />
          <span>INTERESTS.</span>
          <br />
          ONE LOOP.
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Exploring technology, building digital experiences,
          creating content and sharing my journey with the world.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <MagneticButton
            className="hero-btn-primary"
            onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore My World
            <ArrowUpRight size={18} />
          </MagneticButton>

          <MagneticButton
            className="hero-btn-secondary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Projects
            <ArrowUpRight size={18} />
          </MagneticButton>
        </motion.div>

        <motion.div
          className="hero-creator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          CREATED BY <span>RAZA AHMED</span>
        </motion.div>
      </div>

      {/* Hero Visual Right */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{
          duration: 1.2,
          delay: 0.3,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>
        <div className="hero-logo-glow"></div>

        <img
          src={logoIcon}
          alt="The Loop of R Icon"
          className="hero-logo"
        />
      </motion.div>
    </section>
  );
}

export default Hero;