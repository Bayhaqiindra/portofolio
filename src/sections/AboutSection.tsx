import { SiGithub, SiInstagram, SiTiktok } from "react-icons/si";
import { AboutPortraitReveal } from "../components/AboutPortraitReveal";
import { SectionLabel } from "../components/SectionLabel";
import SourceStack, { type Citation } from "../components/SourceStack";
import { TechStackOrbit } from "../components/TechStackOrbit";
import { copy, profile, type Language } from "../data/portfolioData";

interface AboutSectionProps {
  language: Language;
  onContact: () => void;
}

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
      color: "#f472b6",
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
      color: "#f472b6",
      icon: "MTS",
    },
  ],
};

export function AboutSection({ language, onContact }: AboutSectionProps) {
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
          <AboutPortraitReveal src="/original.png" revealSrc="/deadpool.png" alt={profile.name} />
        </div>

        <div className="about-col-right about-reveal">
          <p className="large-copy">{text.aboutLead}</p>
          <p className="body-copy">{text.aboutBody}</p>
          <div className="about-right-actions about-social-links">
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <SiInstagram />
            </a>
            <a href={profile.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
              <SiTiktok />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <SiGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="about-details-grid">
        <div className="about-details-right about-reveal">
          <TechStackOrbit countLabel={text.skillsCount} />
        </div>
      </div>
    </section>
  );
}
