import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Projects.css";
import ProjectModal from "../components/ProjectModal";
import { projects, categories } from "../data/projects";

function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.type === filter);

  // 3D Tilt Hook Logic
  const TiltCard = ({ project }) => {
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
      setRotate({ x: y / 10, y: -x / 10 });
    };

    const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

    return (
      <motion.article
        ref={cardRef}
        className="project-card"
        style={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          perspective: 1000
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4 }}
        onClick={() => setSelectedProject(project)}
      >
        <div className="project-card-top">
          <span className="project-number">{project.number}</span>
          <div className="project-icon">{project.icon}</div>
        </div>
        <div className="project-card-content">
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
        <div className="project-technologies">
          {project.technologies.map((tech) => (<span key={tech}>{tech}</span>))}
        </div>
        <div className="project-card-footer">
          <span>{project.status}</span>
          <ArrowUpRight size={21} />
        </div>
      </motion.article>
    );
  };

  return (
    <section className="projects-section" id="projects">
      <motion.div className="projects-heading" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <span className="projects-label">MY CREATIVE WORK</span>
        <h2>Ideas Into <span>Reality.</span></h2>
        <div className="projects-filter">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={filter === cat ? 'active' : ''}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div className="projects-grid" layout>
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <TiltCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export default Projects;
