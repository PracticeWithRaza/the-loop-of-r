import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Gamepad2,
  Video,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import "./Explore.css";

const exploreCategories = [
  {
    number: "01",
    title: "Technology",
    subtitle: "BUILD • INNOVATE • EXPLORE",
    description:
      "Discover software development, programming, technology and digital innovations.",
    icon: <Code2 size={30} />,
    className: "technology",
  },
  {
    number: "02",
    title: "Gaming",
    subtitle: "PLAY • COMPETE • EXPERIENCE",
    description:
      "Gaming adventures, gameplay, entertainment and memorable experiences.",
    icon: <Gamepad2 size={30} />,
    className: "gaming",
  },
  {
    number: "03",
    title: "Content Creation",
    subtitle: "CREATE • SHARE • INSPIRE",
    description:
      "Videos, vlogs, reels and creative content from different parts of life.",
    icon: <Video size={30} />,
    className: "content",
  },
  {
    number: "04",
    title: "Lifestyle",
    subtitle: "LIVE • EXPERIENCE • DISCOVER",
    description:
      "Personal experiences, daily life, entertainment and everything in between.",
    icon: <Sparkles size={30} />,
    className: "lifestyle",
  },
];

function ExploreCard({ category, index }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Touch screens par 3D tilt band rahega.
    if (window.matchMedia("(hover: none)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({ x: y / 12, y: -x / 12 });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      className={`explore-card ${category.className}`}
      style={{
        rotateX: rotate.x,
        rotateY: rotate.y,
        perspective: 1000
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <div className="explore-card-top">
        <span className="explore-number">{category.number}</span>
        <div className="explore-icon">{category.icon}</div>
      </div>

      <div className="explore-card-content">
        <span className="explore-subtitle">{category.subtitle}</span>
        <h3>{category.title}</h3>
        <p>{category.description}</p>
      </div>

      <div className="explore-card-bottom">
        <span>EXPLORE MORE</span>
        <ArrowUpRight size={22} />
      </div>
    </motion.div>
  );
}

function Explore() {
  return (
    <section className="explore-section" id="explore">
      <motion.div
        className="explore-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="explore-label">EXPLORE THE POSSIBILITIES</span>
        <h2>
          One Loop. <span>Multiple Worlds.</span>
        </h2>
        <p>
          Different passions, different experiences, all connected
          through one creative journey.
        </p>
      </motion.div>

      <div className="explore-grid">
        {exploreCategories.map((category, index) => (
          <ExploreCard key={category.number} category={category} index={index} />
        ))}
      </div>

      <motion.div
        className="explore-footer-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span>DIFFERENT INTERESTS. ONE LOOP.</span>
      </motion.div>
    </section>
  );
}

export default Explore;