import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, CheckCircle2, ImageIcon, PlayCircle, Users, Zap } from "lucide-react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./ProjectModal.css";

// YouTube link se video id nikalta hai. YouTube na ho to null.
function getYouTubeId(url) {
  if (!url) return null;

  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );

  return match ? match[1] : null;
}

// Project Detail Popup Modal (details + video + screenshot gallery)
export function ProjectModal({ project, onClose }) {
  const [lightbox, setLightbox] = useState(null);

  // Modal band karte waqt lightbox bhi band.
  const handleClose = () => {
    setLightbox(null);
    onClose();
  };

  // Escape se close, aur modal khula ho to page scroll band.
  useEffect(() => {
    if (!project) return;

    const handleKey = (event) => {
      if (event.key !== "Escape") return;

      if (lightbox) setLightbox(null);
      else handleClose();
    };

    window.addEventListener("keydown", handleKey);

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [project, lightbox]); // eslint-disable-line react-hooks/exhaustive-deps

  const videoUrl = project?.video || "";
  const youtubeId = getYouTubeId(videoUrl);
  const gallery = project?.gallery || [];
  const hasMedia = Boolean(videoUrl) || gallery.length > 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="project-modal-card"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()} // Modal ke andar click se close na ho
          >
            {/* Close button */}
            <button
              className="project-modal-close"
              onClick={handleClose}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="project-modal-header">
              <div className="project-modal-icon">{project.icon}</div>

              <div className="project-modal-title-wrap">
                <span className="project-modal-category">{project.category}</span>
                <h3>{project.title}</h3>

                <div className="project-modal-meta">
                  <span className="project-modal-status">{project.status}</span>
                  {project.role && <span>ROLE: {project.role}</span>}
                  {project.duration && <span>{project.duration}</span>}
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="project-modal-body">
              <p className="project-modal-description">
                {project.longDescription || project.description}
              </p>

              {/* Who it is for */}
              {project.useCase && (
                <div className="project-modal-usecase">
                  <h4>
                    <Users size={14} />
                    WHO IT IS FOR
                  </h4>
                  <p>{project.useCase}</p>
                </div>
              )}

              {/* Why it helps */}
              {project.benefits && project.benefits.length > 0 && (
                <div className="project-modal-benefits">
                  <h4>
                    <Zap size={14} />
                    HOW IT HELPS
                  </h4>
                  <ul>
                    {project.benefits.map((benefit, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={15} className="feature-icon" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Video / Screenshots */}
              {hasMedia && (
                <div className="project-modal-media">
                  {videoUrl && (
                    <div className="project-modal-video-section">
                      <h4>
                        <PlayCircle size={14} />
                        PROJECT VIDEO
                      </h4>

                      <div className="project-modal-video">
                        {youtubeId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${youtubeId}`}
                            title={`${project.title} video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video
                            src={videoUrl}
                            poster={project.videoPoster || undefined}
                            controls
                            preload="metadata"
                            playsInline
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {gallery.length > 0 && (
                    <div className="project-modal-gallery-section">
                      <h4>
                        <ImageIcon size={14} />
                        SCREENSHOTS ({gallery.length})
                      </h4>

                      <div className="project-gallery">
                        {gallery.map((image, idx) => (
                          <button
                            type="button"
                            key={idx}
                            className="project-gallery-item"
                            onClick={() => setLightbox(image)}
                            aria-label={`Open screenshot ${idx + 1}`}
                          >
                            <img
                              src={image.src}
                              alt={image.caption || `${project.title} screenshot ${idx + 1}`}
                              loading="lazy"
                            />
                            {image.caption && (
                              <span className="project-gallery-caption">
                                {image.caption}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features List */}
              {project.features && project.features.length > 0 && (
                <div className="project-modal-features">
                  <h4>KEY HIGHLIGHTS</h4>
                  <ul>
                    {project.features.map((feature, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="feature-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Badges */}
              <div className="project-modal-tech-section">
                <h4>TECHNOLOGIES USED</h4>
                <div className="project-modal-techs">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer / Action Buttons */}
            <div className="project-modal-footer">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-btn modal-btn-secondary"
                >
                  <FaGithub size={18} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={16} />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-btn modal-btn-primary"
                >
                  <FaExternalLinkAlt size={15} />
                  <span>Live Preview</span>
                  <ArrowUpRight size={16} />
                </a>
              ) : !project.githubUrl ? (
                <div className="modal-btn-disabled">
                  <span>SOURCE CODE & DEMO ON REQUEST</span>
                </div>
              ) : null}
            </div>
          </motion.div>

          {/* Full screen screenshot viewer */}
          {lightbox && (
            <motion.div
              className="project-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
              }}
            >
              <button
                className="project-lightbox-close"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(null);
                }}
                aria-label="Close screenshot"
              >
                <X size={22} />
              </button>

              <motion.img
                src={lightbox.src}
                alt={lightbox.caption || "Screenshot"}
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.92 }}
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
