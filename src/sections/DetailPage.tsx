import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarRange,
  ChevronRight,
  CodeXml,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import Carousel, { type CarouselEntry } from "../components/Carousel";
import type { DetailPageConfig } from "../data/detailPages";
import type { Language } from "../data/portfolioData";

interface DetailPageProps {
  detail: DetailPageConfig;
  language: Language;
  onToggleLanguage: () => void;
  onBack: () => void;
}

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

export function DetailPage({
  detail,
  language,
  onToggleLanguage,
  onBack,
}: DetailPageProps) {
  const text = detail.copy[language];
  const [activeSlide, setActiveSlide] = useState(0);
  const narrow = useMediaQuery("(max-width: 380px)");
  const compact = useMediaQuery("(max-width: 640px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const aspectRatio = narrow ? 1.72 : compact ? 1.86 : 2.074;
  const backHref = `./?section=work&tab=${detail.parentTab}`;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${text.title} — ${text.company}`;
    return () => {
      document.title = previousTitle;
    };
  }, [text.title, text.company]);

  useEffect(() => {
    setActiveSlide(0);
  }, [detail.slug]);

  const slides: CarouselEntry[] = detail.images.map((image, index) => {
    const caption = text.slides[index];
    return (
      <figure className="detail-page-shot" key={image}>
        <img
          src={image}
          alt={`${text.slidesLabel} — ${caption.title}`}
          draggable={false}
          decoding="async"
        />
      </figure>
    );
  });

  const current = text.slides[activeSlide] ?? text.slides[0];

  return (
    <div className={`detail-page detail-page--${detail.theme}`}>
      <header className="detail-nav">
        <a className="brand" href="./" aria-label="Bayhaqi — beranda">
          <span className="brand-mark">B</span>
          <span>
            bayhaqi<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="detail-nav-actions">
          <button
            className="language-toggle detail-lang"
            type="button"
            onClick={onToggleLanguage}
            aria-label={text.switchLanguage}
          >
            <span className={language === "id" ? "active" : ""}>ID</span>
            <span>/</span>
            <span className={language === "en" ? "active" : ""}>EN</span>
          </button>
        </div>
      </header>

      <main className="detail-page-grid">
        <div className="detail-page-head">
          <nav className="detail-crumbs" aria-label={text.crumbLabel}>
            <a
              className="detail-back"
              href={backHref}
              onClick={(event) => {
                event.preventDefault();
                onBack();
              }}
            >
              <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>{text.back}</span>
            </a>
            <ol className="detail-crumb-list">
              <li>
                <a href={backHref}>{text.crumbWork}</a>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
              </li>
              <li className="detail-crumb-current" aria-current="page" title={text.title}>
                {text.title}
              </li>
            </ol>
          </nav>
          <h1 className="detail-page-title">{text.title}</h1>
          <ul className="detail-page-meta">
            <li>
              <BriefcaseBusiness size={13} strokeWidth={2} aria-hidden="true" />
              {text.role}
            </li>
            <li>
              <CalendarRange size={13} strokeWidth={2} aria-hidden="true" />
              {text.period}
            </li>
            <li>
              <Building2 size={13} strokeWidth={2} aria-hidden="true" />
              {text.company}
            </li>
          </ul>
          <p className="detail-page-lead">{text.lead}</p>
        </div>

        <div className="detail-page-visual">
          <div className="detail-page-carousel-wrap">
            <Carousel
              className="detail-page-carousel"
              items={slides}
              baseWidth={760}
              aspectRatio={aspectRatio}
              effect="slide"
              indicator="bars"
              frame={false}
              arrows
              loop
              autoplay={!reduceMotion}
              autoplayDelay={5200}
              pauseOnHover
              draggable
              gap={14}
              radius={compact ? 14 : 18}
              theme="dark"
              onChange={(index) => setActiveSlide(index)}
              style={
                {
                  "--carousel-ink": "#ffffff",
                  "--carousel-muted": "rgba(244, 244, 245, 0.68)",
                  "--carousel-faint": "rgba(255, 255, 255, 0.16)",
                  "--carousel-soft": "rgba(255, 255, 255, 0.42)",
                  "--carousel-tile": detail.tileGradient,
                  "--carousel-tile-edge": "rgba(255, 255, 255, 0.14)",
                  "--carousel-tile-highlight": "rgba(255, 255, 255, 0.18)",
                  "--carousel-tile-shadow": `0 36px 70px -30px rgba(0, 0, 0, 0.92), 0 30px 80px -46px rgba(${detail.accentRgb}, 0.55)`,
                  "--carousel-hover": "brightness(1.03)",
                  "--carousel-press": "brightness(0.92)",
                } as CSSProperties
              }
            />
          </div>

          <div className="detail-page-caption" aria-live="polite">
            <span className="detail-page-caption-index">
              {String(activeSlide + 1).padStart(2, "0")} / {String(detail.images.length).padStart(2, "0")}
            </span>
            <div className="detail-page-caption-copy">
              <strong>{current.title}</strong>
              <span>{current.description}</span>
            </div>
          </div>
        </div>

        <div className="detail-page-extra">
          <p className="detail-page-body">{text.body}</p>

          <h2 className="detail-page-tech-head">
            <CodeXml size={17} strokeWidth={2.1} aria-hidden="true" />
            {text.techLabel}
          </h2>
          <ul className="detail-page-tech-list">
            {detail.technologies.map((tech) => {
              const TechIcon = tech.icon;
              return (
                <li className="detail-page-tech-pill" key={tech.name}>
                  <TechIcon size={15} color={tech.color} aria-hidden="true" />
                  {tech.name}
                </li>
              );
            })}
          </ul>

          <div className="detail-page-cta">
            <p>{text.ctaTitle}</p>
            <a href={detail.copy[language].sourceUrl} target="_blank" rel="noreferrer">
              <SiGithub size={14} aria-hidden="true" />
              {text.ctaLink}
              <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
