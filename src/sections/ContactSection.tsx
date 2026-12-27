import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { OrbitMark } from "../components/OrbitMark";
import { SectionLabel } from "../components/SectionLabel";
import { copy, profile, type Language } from "../data/portfolioData";

interface ContactSectionProps {
  language: Language;
}

export function ContactSection({ language }: ContactSectionProps) {
  const text = copy[language];
  const [copiedEmail, setCopiedEmail] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="contact section-container" id="contact">
      <div className="contact-card">
        <div className="contact-glow" />
        <div className="contact-orbit" aria-hidden="true">
          <OrbitMark size={96} />
        </div>
        <SectionLabel>{text.contactLabel}</SectionLabel>
        <h2>
          {text.contactTitle}
          <br />
          <span>{text.contactAccent}</span>
        </h2>
        <p>{text.contactBody}</p>
        <div className="contact-actions">
          <motion.a
            className="button button-light"
            href={`mailto:${profile.email}`}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={14} />
            {text.contactButton}
            <ArrowUpRight size={14} />
          </motion.a>
          <motion.button
            type="button"
            className="button button-ghost-light"
            onClick={handleCopyEmail}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
            {copiedEmail ? text.copiedEmail : text.copyEmail}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
