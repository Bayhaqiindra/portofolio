import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ProfileCard from "../components/ProfileCard";
import SpecularButton from "../components/SpecularButton";
import { copy, profile, type Language } from "../data/portfolioData";

interface HeroSectionProps {
  language: Language;
  onViewWork: () => void;
}

export function HeroSection({ language, onViewWork }: HeroSectionProps) {
  const text = copy[language];

  return (
    <section className="hero section-container" id="home">
      <div className="hero-copy">
        <h1>
          <motion.span
            className="hero-line-block"
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {text.heroLead}{" "}
            <span className="gradient-text">
              <span className="shiny-text">{text.heroAccent}.</span>
            </span>
          </motion.span>
        </h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {text.heroDescription}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpecularButton
            size="lg"
            radius={15}
            tint="#7c5cff"
            tintOpacity={0.05}
            textColor="#ffffff"
            lineColor="#a98bff"
            baseColor="#5b21b6"
            intensity={1.05}
            idleIntensity={0.4}
            shineSize={10}
            shineFade={43}
            thickness={1.2}
            glow={1}
            followMouse
            autoAnimate
            speed={0.45}
            proximity={250}
            onClick={onViewWork}
          >
            {text.viewWork} <ArrowUpRight size={16} />
          </SpecularButton>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <ProfileCard
          name={profile.name}
          title={profile.role}
          avatarUrl="/SRY01507.jpg"
          iconUrl="/icon-pattern.svg"
          holo={0.8}
          glare={0.5}
          tiltStrength={12}
          parallax={8}
          radius={16}
          enableTilt
          intro
          theme="dark"
        />
      </motion.div>
    </section>
  );
}
