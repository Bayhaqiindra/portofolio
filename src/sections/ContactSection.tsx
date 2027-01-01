import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageSquare, Send, UserRound } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import SpecularFrame from "../components/SpecularFrame";
import SpecularButton from "../components/SpecularButton";
import { copy, profile, type Language } from "../data/portfolioData";

function MailMarkIcon() {
  return (
    <svg className="contact-detail-glyph" viewBox="0 0 32 24" fill="none" aria-hidden="true">
      <rect x="1.5" y="4" width="5" height="17" rx="2.5" fill="#4285F4" />
      <rect x="25.5" y="4" width="5" height="17" rx="2.5" fill="#34A853" />
      <path d="M4.5 6.2 16 15.4 27.5 6.2" stroke="#EA4335" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1.5 19.2 8.8 13.6v5.9a1.5 1.5 0 0 1-1.5 1.5H3.5a2 2 0 0 1-2-2Z" fill="#FBBC04" />
    </svg>
  );
}

interface ContactSectionProps {
  language: Language;
}

export function ContactSection({ language }: ContactSectionProps) {
  const text = copy[language];
  const isId = language === "id";
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${body}`;
  };

  return (
    <section className="contact section-container" id="contact">
      <div className="contact-layout">
        <div className="contact-info">
          <h2 className="contact-section-title">
            <span>Contact </span><em>Me</em>
          </h2>
          <p className="contact-section-subtitle">
            Tertarik bekerja sama? Silakan hubungi saya.
          </p>

          <div className="contact-list" aria-label={isId ? "Informasi kontak" : "Contact information"}>
            <div className="contact-item">
              <span className="contact-item-icon"><MailMarkIcon /></span>
              <div className="contact-item-copy">
                <span className="contact-item-label">Email</span>
                <button
                  type="button"
                  className="contact-item-value contact-item-button"
                  onClick={handleCopyEmail}
                  title={copiedEmail ? text.copiedEmail : text.copyEmail}
                >
                  <span>{profile.email}</span>
                  {copiedEmail ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <a className="contact-item contact-item-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-item-icon"><FaLinkedinIn size={22} aria-hidden="true" /></span>
              <span className="contact-item-copy">
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-value">Bayhaqi Indra Maulana <ArrowUpRight size={16} aria-hidden="true" /></span>
              </span>
            </a>

            <div className="contact-item">
              <span className="contact-item-icon"><MapPin className="contact-detail-glyph" size={23} strokeWidth={1.8} aria-hidden="true" /></span>
              <div className="contact-item-copy">
                <span className="contact-item-label">{isId ? "Lokasi" : "Location"}</span>
                <span className="contact-item-value">{profile.location}</span>
                <span className="contact-item-sub">{isId ? "Tersedia untuk remote & freelance" : "Available for remote & freelance"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-column">
          <SpecularFrame
            className="contact-form-card"
            radius={20}
            lineColor="#a98bff"
            baseColor="#5b21b6"
            intensity={1.05}
            idleIntensity={0.4}
            shineSize={10}
            shineFade={43}
            thickness={1.2}
            glow={1}
            speed={0.45}
            proximity={250}
            followMouse
            autoAnimate
          >
            <div className="contact-form-heading">
              <h3>{isId ? "Hubungi Saya" : "Contact Me"}</h3>
              <p>{isId ? "Punya pertanyaan atau ide menarik? Saya terbuka untuk berdiskusi!" : "Have a question or an interesting idea? I’m open to a conversation!"}</p>
            </div>
            <form className="contact-message-form" onSubmit={handleContactSubmit}>
              <label className="contact-field">
                <span>{isId ? "Nama" : "Name"}</span>
                <span className="contact-input-wrap">
                  <UserRound size={17} aria-hidden="true" />
                  <input required value={name} onChange={(event) => setName(event.target.value)} placeholder={isId ? "Nama Anda" : "Your Name"} autoComplete="name" />
                </span>
              </label>
              <label className="contact-field">
                <span>Email</span>
                <span className="contact-input-wrap">
                  <Mail size={17} aria-hidden="true" />
                  <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={isId ? "Email Anda" : "Your Email"} autoComplete="email" />
                </span>
              </label>
              <label className="contact-field">
                <span>{isId ? "Pesan" : "Message"}</span>
                <span className="contact-input-wrap contact-textarea-wrap">
                  <MessageSquare size={17} aria-hidden="true" />
                  <textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder={isId ? "Pesan Anda" : "Your Message"} rows={5} />
                </span>
              </label>
              <SpecularButton
                type="submit"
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
                speed={0.45}
                proximity={250}
                followMouse
                autoAnimate
                className="contact-submit-specular"
              >
                <Send size={17} aria-hidden="true" />
                {isId ? "Kirim Pesan" : "Send Message"}
              </SpecularButton>
            </form>
          </SpecularFrame>
        </div>
      </div>
    </section>
  );
}
