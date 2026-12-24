import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../assets/the-loop-logo.png";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Explore", id: "explore" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  // Scroll Spy Logic
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Detect section when it's in the middle of the screen
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach(link => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        <img src={logo} alt="The Loop of R" />
      </a>

      <div className={`nav-links ${isOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav-item ${activeSection === link.id ? "active" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            {link.name}

            {/* Glowing underline for active link with Framer Motion layoutId */}
            {activeSection === link.id && (
              <motion.span
                layoutId="nav-underline"
                className="nav-underline"
                initial={false}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">
        Let's Connect ↗
      </a>

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        className="menu-toggle"
      >
        {isOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;