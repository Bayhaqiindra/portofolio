import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { motion } from "motion/react";
import {
  ArrowUpRight,
} from "lucide-react";
import {
  SiCss,
  SiDart,
  SiExpress,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiOpenjdk,
  SiPhp,
  SiPostman,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { AboutPortraitReveal } from "../components/AboutPortraitReveal";
import OrbitImages, { type OrbitImage } from "../components/OrbitImages";
import { SectionLabel } from "../components/SectionLabel";
import SourceStack, { type Citation } from "../components/SourceStack";
import { copy, profile, type Language } from "../data/portfolioData";

interface AboutSectionProps {
  language: Language;
  onContact: () => void;
  onViewWork: () => void;
}

const makeIconUri = (Icon: IconType, color: string): string => {
  const markup = renderToStaticMarkup(createElement(Icon, { color, size: 80 }));
  return `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`;
};

const SKILL_ORBIT_IMAGES: OrbitImage[] = [
  { src: makeIconUri(SiReact, "#61DAFB"), alt: "React.js" },
  { src: makeIconUri(SiJavascript, "#F7DF1E"), alt: "JavaScript" },
  { src: makeIconUri(SiTailwindcss, "#06B6D4"), alt: "Tailwind CSS" },
  { src: makeIconUri(SiHtml5, "#E34F26"), alt: "HTML5" },
  { src: makeIconUri(SiCss, "#1572B6"), alt: "CSS3" },
  { src: makeIconUri(SiFlutter, "#02569B"), alt: "Flutter" },
  { src: makeIconUri(SiDart, "#0175C2"), alt: "Dart" },
  { src: makeIconUri(SiLaravel, "#FF2D20"), alt: "Laravel" },
  { src: makeIconUri(SiPhp, "#777BB4"), alt: "PHP" },
  { src: makeIconUri(SiExpress, "#ffffff"), alt: "Express.js" },
  { src: makeIconUri(SiSpringboot, "#6DB33F"), alt: "Spring Boot" },
  { src: makeIconUri(SiOpenjdk, "#f89820"), alt: "Java" },
  { src: makeIconUri(SiMysql, "#4479A1"), alt: "MySQL" },
  { src: makeIconUri(SiGit, "#F05032"), alt: "Git" },
  { src: makeIconUri(SiGithub, "#ffffff"), alt: "GitHub" },
  { src: makeIconUri(SiPostman, "#FF6C37"), alt: "Postman" },
  { src: makeIconUri(SiFigma, "#F24E1E"), alt: "Figma" },
];

const EDUCATION_SOURCES: Record<Language, Citation[]> = {
  id: [
    {
      publisher: "Universitas Muhammadiyah Yogyakarta",
      title: "Sarjana Teknologi Informasi",
      href: "https://www.umy.ac.id/",
      excerpt:
        "Menempuh pendidikan Teknologi Informasi di Universitas Muhammadiyah Yogyakarta, September 2022–Oktober 2026, dengan IPK 3,66 dari 4,00.",
      color: "#7c5cff",
      icon: "UMY",
      image: "/logos/umy.png",
      imageFit: "contain",
    },
    {
      publisher: "SMAN 1 Bengkalis",
      title: "Pendidikan Menengah Atas",
      href: "https://www.google.com/search?q=SMAN+1+Bengkalis",
      excerpt:
        "Menempuh pendidikan menengah atas di SMAN 1 Bengkalis, Kabupaten Bengkalis, Riau.",
      color: "#38bdf8",
      icon: "SMA",
      image: "/logos/sman1.png",
      imageFit: "contain",
    },
    {
      publisher: "MTsN 1 Bengkalis",
      title: "Pendidikan Menengah Pertama",
      href: "https://www.google.com/search?q=MTsN+1+Bengkalis",
      excerpt:
        "Menempuh pendidikan menengah pertama di MTsN 1 Bengkalis, Kabupaten Bengkalis, Riau.",
      color: "#f59e0b",
      icon: "MTS",
    },
  ],
  en: [
    {
      publisher: "Universitas Muhammadiyah Yogyakarta",
      title: "Bachelor of Information Technology",
      href: "https://www.umy.ac.id/",
      excerpt:
        "Studied Information Technology at Universitas Muhammadiyah Yogyakarta from September 2022 to October 2026, with a GPA of 3.66 out of 4.00.",
      color: "#7c5cff",
      icon: "UMY",
      image: "/logos/umy.png",
      imageFit: "contain",
    },
    {
      publisher: "SMAN 1 Bengkalis",
      title: "Senior High School",
      href: "https://www.google.com/search?q=SMAN+1+Bengkalis",
      excerpt: "Studied at SMAN 1 Bengkalis, Bengkalis Regency, Riau.",
      color: "#38bdf8",
      icon: "SMA",
      image: "/logos/sman1.png",
      imageFit: "contain",
    },
    {
      publisher: "MTsN 1 Bengkalis",
      title: "Junior High School",
      href: "https://www.google.com/search?q=MTsN+1+Bengkalis",
      excerpt: "Studied at MTsN 1 Bengkalis, Bengkalis Regency, Riau.",
      color: "#f59e0b",
      icon: "MTS",
    },
  ],
};

export function AboutSection({ language, onContact, onViewWork }: AboutSectionProps) {
  const text = copy[language];
  return (
    <section className="about section-container" id="about">
      <div className="about-header about-reveal">
        <SectionLabel>{text.aboutLabel}</SectionLabel>
        <h2>
          {text.aboutTitle} <em>{text.aboutTitleAccent}</em>
        </h2>
      </div>

      <div className="about-three-col">
        <div className="about-col-left about-reveal">
          <div className="about-intro-name">
            <span className="about-hi">{text.aboutHi}</span>
            <strong>Bayhaqi</strong>
            <strong>Indra Maulana</strong>
          </div>
          <SourceStack
            sources={EDUCATION_SOURCES[language]}
            label={text.educationLabel}
            closeLabel={text.stackCloseLabel}
            previousLabel={text.stackPreviousLabel}
            nextLabel={text.stackNextLabel}
            showCount={false}
            defaultOpen={false}
            iconSize={30}
            overlap={9}
            showExcerpt
            newTab
            surfaceColor="#070709"
            color="#ffffff"
            duration={340}
            width={300}
            radius={16}
            className="about-source-stack"
          />
        </div>

        <div className="about-col-center about-reveal">
          <AboutPortraitReveal src="/ori.png" revealSrc="/deadpool.png" alt={profile.name} />
        </div>

        <div className="about-col-right about-reveal">
          <p className="large-copy">{text.aboutLead}</p>
          <p className="body-copy">{text.aboutBody}</p>
          <div className="about-right-actions">
            <motion.button
              type="button"
              className="button button-secondary"
              onClick={onViewWork}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>&lt;/&gt;</span>
              {text.viewWork}
              <ArrowUpRight size={14} />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="about-details-grid">
        <div className="about-details-right about-reveal">
          <div className="toolkit-orbit-clean">
            <OrbitImages
              images={SKILL_ORBIT_IMAGES}
              shape="ellipse"
              radiusX={420}
              radiusY={105}
              rotation={-6}
              duration={32}
              itemSize={56}
              depth={0.65}
              itemRadius={0}
              shadow={0}
              showPath
              pathColor="rgba(255, 255, 255, 0.22)"
              pathWidth={1.5}
              centerContent={
                <div className="orbit-tools-center">
                  <strong className="orbit-tools-glow">{text.skillsTitle}</strong>
                  <span>{text.skillsCount}</span>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
