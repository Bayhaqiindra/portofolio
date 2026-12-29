import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import PillNav from "./components/PillNav";
import { ProjectModal } from "./components/ProjectModal";
import { AboutSection } from "./sections/AboutSection";
import { ContactSection } from "./sections/ContactSection";
import { DetailPage } from "./sections/DetailPage";
import { HeroSection } from "./sections/HeroSection";
import { WorkSection } from "./sections/WorkSection";
import { copy, profile, type Language, type ProjectItem } from "./data/portfolioData";
import { DETAIL_PAGES, DETAIL_SLUG_BY_PROJECT } from "./data/detailPages";

type NavSection = "home" | "about" | "work" | "contact";

const SECTION_IDS: NavSection[] = ["home", "about", "work", "contact"];

export function App() {
  const [language, setLanguage] = useState<Language>("id");
  const [activeSection, setActiveSection] = useState<NavSection>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrolledNav, setScrolledNav] = useState(false);

  const detailParam = new URLSearchParams(window.location.search).get("detail");
  const activeDetail = detailParam ? (DETAIL_PAGES[detailParam] ?? null) : null;
  const isDetailPage = activeDetail !== null;
  const lenisRef = useRef<Lenis | null>(null);
  const text = copy[language];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem("portfolio-language") as Language | null;
    if (savedLanguage === "id" || savedLanguage === "en") setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  useEffect(() => {
    if (selectedProject) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [selectedProject]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { scroll: number }) => {
      ScrollTrigger.update();
      setScrolledNav(e.scroll > 36);
      setShowScrollTop(e.scroll > 520);
    });

    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // The experience detail page is a standalone view without the home sections.
    if (isDetailPage) {
      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        lenisRef.current = null;
      };
    }

    // Returning from the detail page lands directly on the requested home section.
    const requestedSection = new URLSearchParams(window.location.search).get("section");
    if (requestedSection && (SECTION_IDS as string[]).includes(requestedSection)) {
      const alignToSection = () => {
        const target = document.getElementById(requestedSection);
        if (!target) return;
        // Lenis already subtracts each section's CSS scroll-margin; keep a 76px offset from the navbar.
        const scrollMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        lenis.scrollTo(target, { offset: scrollMargin - 76, immediate: true });
        setActiveSection(requestedSection as NavSection);
      };
      // Wait for webfonts and images so sections above the target have their final height.
      const scheduleAlign = () => {
        document.fonts.ready.then(() => requestAnimationFrame(alignToSection));
      };
      if (document.readyState === "complete") scheduleAlign();
      else window.addEventListener("load", scheduleAlign, { once: true });
      window.history.replaceState(null, "", window.location.pathname);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animationContext = gsap.context(() => {
      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      if (reducedMotion) return;

      // Hero copy lifts slightly as the hero scrolls away
      gsap.to(".hero-copy", {
        y: 60,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      // About section reveal
      gsap.from(".about-reveal", {
        opacity: 0,
        y: 36,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          once: true,
        },
      });

      // Stats cards + count-up
      gsap.from(".gsap-bento", {
        opacity: 0,
        y: 32,
        scale: 0.94,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".magic-bento",
          start: "top 85%",
          once: true,
          onEnter: () => {
            document.querySelectorAll<HTMLElement>(".bento-count").forEach((el) => {
              const target = parseFloat(el.dataset.target || "0");
              const decimals = parseInt(el.dataset.decimals || "0", 10);
              const pad = el.dataset.pad === "true";
              const counter = { value: 0 };
              gsap.to(counter, {
                value: target,
                duration: 1.35,
                ease: "power2.out",
                onUpdate: () => {
                  const formatted =
                    decimals > 0
                      ? counter.value.toFixed(decimals)
                      : Math.round(counter.value).toString();
                  el.textContent = pad && formatted.length < 2 ? `0${formatted}` : formatted;
                },
              });
            });
          },
        },
      });

      // Project cards staggered reveal
      gsap.from(".project-card", {
        opacity: 0,
        y: 44,
        rotateX: 7,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 82%",
          once: true,
        },
      });

      // Contact card reveal
      gsap.from(".contact-card", {
        opacity: 0,
        y: 36,
        scale: 0.97,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact",
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => {
      animationContext.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isDetailPage]);

  const handleOpenProject = (project: ProjectItem) => {
    const detailSlug = DETAIL_SLUG_BY_PROJECT[project.id];
    if (detailSlug) {
      window.location.href = `${window.location.pathname}?detail=${detailSlug}`;
      return;
    }
    setSelectedProject(project);
  };

  const handleDetailBack = () => {
    const tab = activeDetail?.parentTab ?? "projects";
    window.location.href = `${window.location.pathname}?section=work&tab=${tab}`;
  };

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -76, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
  };

  const navItems = [
    { label: text.nav.home, href: "#home" },
    { label: text.nav.about, href: "#about" },
    { label: text.nav.work, href: "#work" },
    { label: text.nav.contact, href: "#contact" },
  ];

  return (
    <div className={`site-shell${isDetailPage ? " site-shell--detail" : ""}`} onMouseMove={handlePointerMove}>
      {!isDetailPage && (
        <motion.div className="scroll-progress-bar" style={{ scaleX: smoothProgress }} aria-hidden="true" />
      )}

      <AnimatedBackground />
      <div className="cursor-glow" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      {activeDetail ? (
        <DetailPage
          detail={activeDetail}
          language={language}
          onToggleLanguage={() => setLanguage(language === "id" ? "en" : "id")}
          onBack={handleDetailBack}
        />
      ) : (
        <>
      <header className={`navbar ${scrolledNav ? "is-scrolled" : ""}`}>
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("home");
          }}
          aria-label={text.homeLabel}
        >
          <span className="brand-mark">B</span>
          <span>
            bayhaqi<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="navbar-pill-wrap">
          <PillNav
            items={navItems}
            activeHref={`#${activeSection}`}
            itemStyle="plain"
            hoverEffect="glide"
            indicator="pill"
            layout="joined"
            theme="dark"
            size="sm"
            surface="glass"
            collapseReserve={260}
            highlightColor="#a98bff"
            highlightTextColor="#070709"
            accessory={
              <button
                className="language-toggle"
                type="button"
                onClick={() => setLanguage(language === "id" ? "en" : "id")}
                aria-label={text.changeLanguageLabel}
              >
                <span className={language === "id" ? "active" : ""}>ID</span>
                <span>/</span>
                <span className={language === "en" ? "active" : ""}>EN</span>
              </button>
            }
            onItemClick={(item, _index, event) => {
              if (item.href?.startsWith("#")) {
                event.preventDefault();
                scrollToSection(item.href.slice(1));
              }
            }}
          />
        </div>
      </header>

      <main>
        <HeroSection language={language} onViewWork={() => scrollToSection("work")} />

        <AboutSection
          language={language}
          onContact={() => scrollToSection("contact")}
          onViewWork={() => scrollToSection("work")}
        />

        <WorkSection language={language} onOpenProject={handleOpenProject} />

        <ContactSection language={language} />
      </main>

      <footer className="footer section-container">
        <span>© 2026 {profile.name}</span>
        <span>{text.footer}</span>
        <div className="social-links">
          <a href="/resume.pdf" download="CV-Bayhaqi-Indra-Maulana.pdf">
            CV
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        language={language}
        onClose={() => setSelectedProject(null)}
      />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            className="scroll-top-btn"
            onClick={() => scrollToSection("home")}
            initial={{ opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.85 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={text.backToTopLabel}
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
        </>
      )}
    </div>
  );
}
