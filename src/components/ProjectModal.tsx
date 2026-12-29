import {
  useEffect,
  useState,
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarRange, UserRound, X } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  CodeIcon,
  Drag04Icon,
  Idea01Icon,
  Image01Icon,
  Layers01Icon,
  Target02Icon,
} from "@hugeicons/core-free-icons";
import Carousel, { type CarouselEntry } from "./Carousel";
import { copy, type Language, type ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  language: Language;
  onClose: () => void;
}

type HugeIcon = ComponentProps<typeof HugeiconsIcon>["icon"];

interface AccentTheme {
  accent: string;
  rgb: string;
  secondaryRgb: string;
}

const PROJECT_ACCENTS: Record<string, AccentTheme> = {
  "e-learning-lms": { accent: "#a79bff", rgb: "167 155 255", secondaryRgb: "92 190 255" },
  sipelanduk: { accent: "#67e6ab", rgb: "103 230 171", secondaryRgb: "244 214 94" },
  "exp-0": { accent: "#ff8c8c", rgb: "255 140 140", secondaryRgb: "255 191 112" },
  "exp-1": { accent: "#74bdff", rgb: "116 189 255", secondaryRgb: "147 160 255" },
};

const DEFAULT_ACCENT: AccentTheme = {
  accent: "#b8a4ff",
  rgb: "184 164 255",
  secondaryRgb: "127 211 255",
};

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

interface ProjectSlideProps {
  index: number;
  total: number;
  kind: "cover" | "problem" | "solution" | "highlights" | "stack";
  eyebrow: string;
  icon: HugeIcon;
  className?: string;
  children: ReactNode;
}

function ProjectSlide({
  index,
  total,
  kind,
  eyebrow,
  icon,
  className,
  children,
}: ProjectSlideProps) {
  return (
    <article className={`project-slide project-slide--${kind}${className ? ` ${className}` : ""}`}>
      <span className="project-slide-aura" aria-hidden="true" />

      <header className="project-slide-head">
        <span className="project-slide-eyebrow">
          <span className="project-slide-eyebrow-icon" aria-hidden="true">
            <HugeiconsIcon icon={icon} size={13} strokeWidth={2} />
          </span>
          <span>{eyebrow}</span>
        </span>
        <span className="project-slide-step" aria-hidden="true">
          <strong>{String(index + 1).padStart(2, "0")}</strong>
          <span>/ {String(total).padStart(2, "0")}</span>
        </span>
      </header>

      {children}

      <span className="project-slide-watermark" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
    </article>
  );
}

function ProjectSlideVisual({ icon }: { icon: HugeIcon }) {
  return (
    <div className="project-slide-visual" aria-hidden="true">
      <span className="project-slide-ring project-slide-ring--outer" />
      <span className="project-slide-ring project-slide-ring--inner" />
      <span className="project-slide-spark project-slide-spark--one" />
      <span className="project-slide-spark project-slide-spark--two" />
      <span className="project-slide-spark project-slide-spark--three" />
      <span className="project-slide-visual-core">
        <HugeiconsIcon icon={icon} size={42} strokeWidth={1.55} />
      </span>
    </div>
  );
}

export function ProjectModal({ project, language, onClose }: ProjectModalProps) {
  const text = copy[language];
  const narrow = useMediaQuery("(max-width: 360px)");
  const phone = useMediaQuery("(max-width: 520px)");
  const compact = useMediaQuery("(max-width: 640px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const aspectRatio = narrow ? 0.94 : phone ? 1.12 : compact ? 1.62 : 1.78;
  const accent = (project && PROJECT_ACCENTS[project.id]) || DEFAULT_ACCENT;
  const isExperience = project?.kind === "experience";
  const total = project ? (isExperience ? 3 : 4) : 0;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  const projectSlides: CarouselEntry[] = project
    ? isExperience
      ? [
          <ProjectSlide
            key={`${project.id}-cover`}
            index={0}
            total={total}
            kind="cover"
            eyebrow={project.category[language]}
            icon={Image01Icon}
            className={project.coverImage ? "has-emblem" : undefined}
          >
            {project.coverImage && (
              <div className="project-slide-emblem" aria-hidden="true">
                <img src={project.coverImage} alt="" draggable={false} />
                <span className="project-slide-emblem-shine" />
              </div>
            )}
            <div className="project-slide-cover">
              <h4 className="project-slide-title project-slide-title--cover">{project.title}</h4>
              <p className="project-slide-body">{project.description[language]}</p>
              <div className="project-slide-chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-slide-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ProjectSlide>,
          <ProjectSlide
            key={`${project.id}-contribution`}
            index={1}
            total={total}
            kind="solution"
            eyebrow={text.experienceContributionHeadline}
            icon={Idea01Icon}
          >
            <div className="project-slide-content">
              <div className="project-slide-copy">
                <h4 className="project-slide-title">{project.role[language]}</h4>
                <p className="project-slide-body">{project.description[language]}</p>
              </div>
              <ProjectSlideVisual icon={Idea01Icon} />
            </div>
          </ProjectSlide>,
          <ProjectSlide
            key={`${project.id}-stack`}
            index={2}
            total={total}
            kind="stack"
            eyebrow={text.skillsTitle}
            icon={CodeIcon}
          >
            <div className="project-slide-content project-slide-content--stacked">
              <div className="project-slide-copy project-slide-copy--wide">
                <h4 className="project-slide-title">{text.experienceStackHeadline}</h4>
              </div>
              <div className="project-slide-stack">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-slide-stack-item">
                    <span className="project-slide-stack-icon" aria-hidden="true">
                      <HugeiconsIcon icon={CodeIcon} size={16} strokeWidth={1.9} />
                    </span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ProjectSlide>,
        ]
      : [
          <ProjectSlide
            key={`${project.id}-cover`}
            index={0}
            total={total}
            kind="cover"
            eyebrow={project.category[language]}
            icon={Image01Icon}
            className={project.coverImage ? "has-emblem" : undefined}
          >
            {project.coverImage && (
              <div className="project-slide-emblem" aria-hidden="true">
                <img src={project.coverImage} alt="" draggable={false} />
                <span className="project-slide-emblem-shine" />
              </div>
            )}
            <div className="project-slide-cover">
              <h4 className="project-slide-title project-slide-title--cover">{project.title}</h4>
              <p className="project-slide-body">{project.description[language]}</p>
              <div className="project-slide-chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-slide-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ProjectSlide>,
          <ProjectSlide
            key={`${project.id}-problem`}
            index={1}
            total={total}
            kind="problem"
            eyebrow={text.problemTitle}
            icon={Alert02Icon}
          >
            <div className="project-slide-content">
              <div className="project-slide-copy">
                <h4 className="project-slide-title">{text.problemHeadline}</h4>
                <p className="project-slide-body">{project.problem[language]}</p>
              </div>
              <ProjectSlideVisual icon={Target02Icon} />
            </div>
          </ProjectSlide>,
          <ProjectSlide
            key={`${project.id}-solution`}
            index={2}
            total={total}
            kind="solution"
            eyebrow={text.solutionTitle}
            icon={Idea01Icon}
          >
            <div className="project-slide-content">
              <div className="project-slide-copy">
                <h4 className="project-slide-title">{text.solutionHeadline}</h4>
                <p className="project-slide-body">{project.solution[language]}</p>
              </div>
              <ProjectSlideVisual icon={Idea01Icon} />
            </div>
          </ProjectSlide>,
          <ProjectSlide
            key={`${project.id}-highlights`}
            index={3}
            total={total}
            kind="highlights"
            eyebrow={text.highlightsTitle}
            icon={Layers01Icon}
          >
            <div className="project-slide-content project-slide-content--stacked">
              <div className="project-slide-copy project-slide-copy--wide">
                <h4 className="project-slide-title">{text.highlightsHeadline}</h4>
              </div>
              <ol className="project-slide-highlights">
                {project.highlights[language].map((highlight, index) => (
                  <li key={highlight} className="project-slide-highlight">
                    <span className="project-slide-highlight-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p>{highlight}</p>
                  </li>
                ))}
              </ol>
            </div>
          </ProjectSlide>,
        ]
    : [];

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
            style={
              {
                "--project-accent": accent.accent,
                "--project-accent-rgb": accent.rgb,
                "--project-accent-two-rgb": accent.secondaryRgb,
              } as CSSProperties
            }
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
                autoFocus
              >
                <X size={17} />
              </button>
              <h3 id="modal-project-title">{project.title}</h3>
            </div>

            <div className="modal-body">
              <div className="modal-case-head">
                <span className="modal-case-label">
                  <span aria-hidden="true" />
                  {text.caseStudyLabel}
                </span>
                <span className="modal-case-hint">
                  <HugeiconsIcon icon={Drag04Icon} size={14} strokeWidth={1.9} aria-hidden="true" />
                  {text.carouselHint}
                </span>
              </div>

              <Carousel
                className="project-detail-carousel"
                items={projectSlides}
                baseWidth={712}
                aspectRatio={aspectRatio}
                effect="cube"
                indicator="bars"
                frame={false}
                arrows
                loop
                autoplay={!reduceMotion}
                autoplayDelay={5800}
                pauseOnHover
                draggable
                gap={16}
                radius={22}
                theme="dark"
                style={
                  {
                    "--carousel-ink": "#ffffff",
                    "--carousel-muted": "rgba(244, 244, 245, 0.68)",
                    "--carousel-faint": "rgba(255, 255, 255, 0.2)",
                    "--carousel-soft": "rgba(255, 255, 255, 0.46)",
                    "--carousel-tile": "linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.05) 100%)",
                    "--carousel-tile-edge": "rgba(255, 255, 255, 0.12)",
                    "--carousel-tile-highlight": "rgba(255, 255, 255, 0.16)",
                    "--carousel-tile-shadow": "0 18px 40px -18px rgba(0, 0, 0, 0.85)",
                  } as CSSProperties
                }
              />

              <div className="modal-meta-grid">
                <div className="modal-meta-item">
                  <span>
                    <UserRound size={12} strokeWidth={2.2} aria-hidden="true" />
                    {text.roleLabel}
                  </span>
                  <strong>{project.role[language]}</strong>
                </div>
                <div className="modal-meta-item">
                  <span>
                    <CalendarRange size={12} strokeWidth={2.2} aria-hidden="true" />
                    {text.periodLabel}
                  </span>
                  <strong>{project.period}</strong>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
