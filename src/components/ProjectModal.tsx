import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Layers, Sparkles, X } from "lucide-react";
import { copy, type Language, type ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  language: Language;
  onClose: () => void;
}

export function ProjectModal({ project, language, onClose }: ProjectModalProps) {
  const text = copy[language];

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={`modal-banner ${project.className}`}>
              <div className="modal-banner-meta">
                <span className="modal-number">{project.number}</span>
                <span className="modal-category">{project.category[language]}</span>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label={text.closeCaseLabel}
              >
                <X size={16} />
              </button>
              <h3 id="modal-project-title">{project.title}</h3>
            </div>

            <div className="modal-body">
              <div className="modal-meta-grid">
                <div className="modal-meta-item">
                  <span>{text.roleLabel}</span>
                  <strong>{project.role[language]}</strong>
                </div>
                <div className="modal-meta-item">
                  <span>{text.periodLabel}</span>
                  <strong>{project.period}</strong>
                </div>
              </div>

              <div className="modal-section">
                <h4>
                  <Layers size={14} />
                  {text.problemTitle}
                </h4>
                <p>{project.problem[language]}</p>
              </div>

              <div className="modal-section">
                <h4>
                  <Sparkles size={14} />
                  {text.solutionTitle}
                </h4>
                <p>{project.solution[language]}</p>
              </div>

              <div className="modal-section">
                <h4>
                  <CheckCircle2 size={14} />
                  {text.highlightsTitle}
                </h4>
                <ul className="modal-highlights">
                  {project.highlights[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
