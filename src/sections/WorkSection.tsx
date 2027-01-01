import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, BriefcaseBusiness, FolderKanban, X } from "lucide-react";
import OrbitMark from "../components/OrbitMark";
import PillNav from "../components/PillNav";
import Folder, { type FolderEntry } from "../components/Folder";
import {
  copy,
  experiences,
  projects,
  type Language,
  type ProjectItem,
} from "../data/portfolioData";

interface WorkSectionProps {
  language: Language;
  onOpenProject: (project: ProjectItem) => void;
}

type TabKey = "experience" | "projects" | "certification";

const PROJECT_COMPANIES: Record<string, string> = {
  "e-learning-lms": "Universitas Muhammadiyah Yogyakarta",
  sipelanduk: "UPT Disdukcapil Bengkalis",
};

interface CertificateMeta {
  title: string;
  description: { id: string; en: string };
  file: string;
  aspect: number;
}

const CERTIFICATES: CertificateMeta[] = [
  {
    title: "BNSP Software Development",
    description: {
      id: "Sertifikat Kompetensi BNSP — Software Development",
      en: "BNSP Competency Certificate — Software Development",
    },
    file: "/certificates/Sertif%20Bnsp_page-0001.jpg",
    aspect: 1240 / 1755,
  },
  {
    title: "UX Research",
    description: {
      id: "User Experience Research & Usability",
      en: "User Experience Research & Usability",
    },
    file: "/certificates/Ux%20Research_page-0001.jpg",
    aspect: 1500 / 844,
  },
  {
    title: "TOEFL Prediction",
    description: {
      id: "Sertifikat Kemampuan Bahasa Inggris (TOEFL Prediction)",
      en: "English Proficiency Certificate (TOEFL Prediction)",
    },
    file: "/certificates/TOEFL%20SERTIF_page-0001.jpg",
    aspect: 1755 / 1241,
  },
  {
    title: "Front-End Web",
    description: {
      id: "Pengembangan Web Front-End",
      en: "Front-End Web Development",
    },
    file: "/certificates/Front%20End_page-0001.jpg",
    aspect: 1500 / 844,
  },
  {
    title: "Graphic Design — MySkill",
    description: {
      id: "Kelas Singkat Graphic Design — MySkill",
      en: "Graphic Design Short Class — MySkill",
    },
    file: "/certificates/Bayhaqi%20Indra%20Maulana%20-%20E-Certif%20SC%20Graphic%20Design%20Myskill_page-0001.jpg",
    aspect: 1500 / 844,
  },
];

function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

interface PortfolioCardProps {
  index: number;
  initial: string;
  company: string;
  title: string;
  period: string;
  footerLabel: string;
  detailLabel: string;
  onOpen: () => void;
  coverImage?: string;
  projectStyle?: boolean;
  pin?: boolean;
}

function PortfolioCard({
  index,
  initial,
  company,
  title,
  period,
  footerLabel,
  detailLabel,
  onOpen,
  coverImage,
  projectStyle = false,
  pin = false,
}: PortfolioCardProps) {
  return (
    <article
      className={`portfolio-card accent-${index + 1}${coverImage ? " portfolio-card--cover" : ""}${projectStyle ? " portfolio-card--project" : ""}`}
      style={{ "--i": index } as CSSProperties}
      onMouseMove={trackSpotlight}
    >
      <div className="portfolio-card-inner">
        {coverImage && <img className="portfolio-cover-image" src={coverImage} alt="" aria-hidden="true" />}
        {coverImage && <span className="portfolio-cover-shade" aria-hidden="true" />}
        <span className="portfolio-watermark" aria-hidden="true">
          {initial}
        </span>

        <div className="portfolio-card-top">
          <span className="portfolio-period">{period}</span>
          <OrbitMark size={40} className="portfolio-orbit" />
        </div>

        <div className="portfolio-card-main">
          <span className="portfolio-card-company">{company}</span>
          <h3 className="portfolio-card-title">{title}</h3>
        </div>

        <div className="portfolio-card-actions">
          <span className={`portfolio-card-role${pin ? " portfolio-location-chip" : ""}`}>
            {footerLabel}
          </span>
          <button type="button" className="portfolio-detail-btn" aria-label={detailLabel} onClick={onOpen}>
            <span>{detailLabel}</span>
            <span className="portfolio-detail-icon" aria-hidden="true">
              <ArrowUpRight size={14} strokeWidth={2.4} />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function WorkSection({ language, onOpenProject }: WorkSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>(() => {
    if (typeof window === "undefined") return "projects";
    const tab = new URLSearchParams(window.location.search).get("tab");
    return tab === "experience" || tab === "certification" || tab === "projects" ? tab : "projects";
  });
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateMeta | null>(null);
  const [compactFolder, setCompactFolder] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches
  );
  const detailLabel = language === "id" ? "Detail" : "Details";
  const text = copy[language];

  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const syncFolderLayout = () => setCompactFolder(query.matches);

    syncFolderLayout();
    query.addEventListener("change", syncFolderLayout);
    return () => query.removeEventListener("change", syncFolderLayout);
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate]);

  const navItems = useMemo(
    () => [
      {
        label: language === "id" ? "Pengalaman" : "Experience",
        href: "#experience",
        icon: <BriefcaseBusiness aria-hidden="true" />,
        count: experiences.length,
      },
      {
        label: language === "id" ? "Proyek" : "Projects",
        href: "#projects",
        icon: <FolderKanban aria-hidden="true" />,
        count: projects.length,
      },
      {
        label: language === "id" ? "Sertifikat" : "Certificates",
        href: "#certification",
        icon: <Award aria-hidden="true" />,
        count: CERTIFICATES.length,
      },
    ],
    [language]
  );

  const activeHref =
    activeTab === "experience"
      ? "#experience"
      : activeTab === "certification"
      ? "#certification"
      : "#projects";

  const certificateFolders = useMemo(
    () =>
      [
        { key: "bnsp", label: "BNSP", certs: [CERTIFICATES[0]] },
        { key: "toefl", label: "TOEFL", certs: [CERTIFICATES[2]] },
        { key: "myskill", label: "My Skill", certs: [CERTIFICATES[1], CERTIFICATES[3], CERTIFICATES[4]] },
      ].map((folder) => ({
        ...folder,
        items: folder.certs.map<FolderEntry>((cert) => ({
          title: cert.title,
          description: cert.description[language],
          image: cert.file,
          alt: cert.title,
          aspect: cert.aspect,
        })),
      })),
    [language]
  );

  return (
    <>
      <section id="work" className="section">
        <div className="portfolio-header">
          <h2 className="portfolio-heading">
            <span>My </span><em>Portfolio</em>
          </h2>

          <div className="portfolio-tabs-wrap">
            <PillNav
              items={navItems}
              activeHref={activeHref}
              onItemClick={(item) => {
                if (item.href === "#experience") setActiveTab("experience");
                else if (item.href === "#certification") setActiveTab("certification");
                else setActiveTab("projects");
              }}
              itemStyle="plain"
              hoverEffect="glide"
              indicator="pill"
              layout="joined"
              theme="dark"
              highlightColor="#0b659f"
              highlightTextColor="#ffffff"
              collapse="never"
            />
          </div>
        </div>

        {activeTab === "projects" && (
          <div className={`portfolio-projects-grid${projects.length === 2 ? " is-pair" : ""}`}>
            {projects.map((project, idx) => {
              const company = PROJECT_COMPANIES[project.id] ?? "Bayhaqi Studio";

              return (
                <PortfolioCard
                  key={project.id}
                  index={idx}
                  initial={project.title.trim().charAt(0).toUpperCase()}
                  company={company}
                  title={project.title}
                  period={project.period}
                  footerLabel={project.role[language]}
                  detailLabel={detailLabel}
                  projectStyle
                  coverImage={project.coverImage}
                  onOpen={() => onOpenProject(project)}
                />
              );
            })}
          </div>
        )}

        {activeTab === "experience" && (
          <div className="portfolio-projects-grid is-experience">
            {experiences.map((exp, idx) => (
              <PortfolioCard
                key={idx}
                index={idx}
                initial={exp.mark}
                company={exp.company}
                title={exp.role[language]}
                period={exp.period}
                footerLabel={exp.location}
                detailLabel={detailLabel}
                coverImage={
                  exp.company === "PT Medlab Nusantara"
                    ? "/portfolio/medlab-nusantara.png"
                    : exp.company === "BPKP"
                      ? "/portfolio/bpkp-blue-wave.png"
                      : undefined
                }
                pin
                onOpen={() => {
                  const coverImage =
                    exp.company === "PT Medlab Nusantara"
                      ? "/portfolio/medlab-nusantara.png"
                      : exp.company === "BPKP"
                        ? "/portfolio/bpkp-blue-wave.png"
                        : undefined;

                  onOpenProject({
                    id: `exp-${idx}`,
                    number: `0${idx + 1}`,
                    title: exp.company,
                    kind: "experience",
                    coverImage,
                    category: { id: "Pengalaman Kerja", en: "Work Experience" },
                    period: exp.period,
                    role: exp.role,
                    description: exp.description,
                    problem: exp.description,
                    solution: exp.description,
                    highlights: {
                      id: exp.stack,
                      en: exp.stack,
                    },
                    tags: exp.stack,
                    className: exp.markClass,
                  });
                }}
              />
            ))}
          </div>
        )}

        {activeTab === "certification" && (
          <div className="portfolio-cert-stage">
            <div className="portfolio-cert-folders">
              {certificateFolders.map((folder) => (
                <Folder
                  key={folder.key}
                  mode="flap"
                  variant="glass"
                  color="#2a1844"
                  theme="dark"
                  label={folder.label}
                  items={folder.items}
                  layout={compactFolder ? "stack" : "spread"}
                  size={compactFolder ? 1 : 1.05}
                  zoomOnClick={false}
                  modalOpen={Boolean(selectedCertificate)}
                  onItemClick={(_item, index) => {
                    const cert = folder.certs[index];
                    if (cert) setSelectedCertificate(cert);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {createPortal(
        <AnimatePresence>
          {selectedCertificate && (
            <motion.div
              className="cert-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={selectedCertificate.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedCertificate(null)}
              onWheel={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="cert-lightbox-close"
                onClick={() => setSelectedCertificate(null)}
                aria-label={text.closeCertLabel}
                autoFocus
              >
                <X size={18} />
              </button>

              <motion.figure
                className="cert-lightbox-figure"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  className="cert-lightbox-img"
                  src={selectedCertificate.file}
                  alt={selectedCertificate.title}
                />
                <figcaption className="cert-lightbox-caption">
                  <span className="cert-lightbox-title">{selectedCertificate.title}</span>
                  <span className="cert-lightbox-desc">
                    {selectedCertificate.description[language]}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

export default WorkSection;
