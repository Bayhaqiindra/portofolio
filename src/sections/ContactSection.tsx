import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Check, Code, Copy, ImagePlus, Mail, MessageSquare, Send, UserRound } from "lucide-react";
import { copy, profile, type Language } from "../data/portfolioData";

interface ContactSectionProps {
  language: Language;
}

interface LocalComment {
  id: number;
  name: string;
  message: string;
  avatar?: string;
}

export function ContactSection({ language }: ContactSectionProps) {
  const text = copy[language];
  const isId = language === "id";
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [commentName, setCommentName] = useState("");
  const [commentMessage, setCommentMessage] = useState("");
  const [profilePhoto, setProfilePhoto] = useState<string>();
  const [photoError, setPhotoError] = useState("");
  const [comments, setComments] = useState<LocalComment[]>([]);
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
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handlePhotoChange = (event: FormEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    setPhotoError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError(isId ? "Pilih file gambar." : "Please choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(isId ? "Ukuran file maksimal 5 MB." : "Maximum file size is 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setProfilePhoto(typeof reader.result === "string" ? reader.result : undefined);
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = commentName.trim();
    const cleanMessage = commentMessage.trim();
    if (!cleanName || !cleanMessage) return;
    setComments((current) => [{ id: Date.now(), name: cleanName, message: cleanMessage, avatar: profilePhoto }, ...current]);
    setCommentName("");
    setCommentMessage("");
    setProfilePhoto(undefined);
    setPhotoError("");
  };

  return (
    <section className="contact section-container" id="contact">
      <div className="contact-contours" aria-hidden="true" />
      <h2 className="contact-section-title">{isId ? "Hubungi saya" : "Get in touch"}</h2>

      <div className="contact-layout">
        <div className="contact-panel contact-info-panel">
          <div className="contact-panel-heading">
            <h3>{isId ? "Hubungi" : "Contact"}</h3>
            <p>{isId ? "Punya pertanyaan atau ide menarik? Saya terbuka untuk berdiskusi!" : "Have a question or an interesting idea? I’m open to a conversation!"}</p>
          </div>

          <form className="contact-message-form" onSubmit={handleContactSubmit}>
            <label className="contact-field">
              <span>{isId ? "Nama" : "Name"}</span>
              <span className="contact-input-wrap">
                <UserRound size={16} aria-hidden="true" />
                <input required value={name} onChange={(event) => setName(event.target.value)} placeholder={isId ? "Nama Anda" : "Your name"} autoComplete="name" />
              </span>
            </label>
            <label className="contact-field">
              <span>Email</span>
              <span className="contact-input-wrap">
                <Mail size={16} aria-hidden="true" />
                <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={isId ? "Email Anda" : "Your email"} autoComplete="email" />
              </span>
            </label>
            <label className="contact-field">
              <span>{isId ? "Pesan" : "Message"}</span>
              <span className="contact-input-wrap contact-textarea-wrap">
                <MessageSquare size={16} aria-hidden="true" />
                <textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder={isId ? "Tulis pesan Anda..." : "Write your message..."} rows={4} />
              </span>
            </label>
            <button className="contact-submit" type="submit">
              <Send size={16} aria-hidden="true" />
              {isId ? "Kirim Pesan" : "Send Message"}
            </button>
          </form>

          <div className="contact-details" aria-label={isId ? "Informasi kontak" : "Contact information"}>
            <div className="contact-detail-row">
              <span>Email</span>
              <button type="button" onClick={handleCopyEmail} title={copiedEmail ? text.copiedEmail : text.copyEmail}>
                {profile.email}
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <div className="contact-detail-row">
              <span>LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">Bayhaqi Indra Maulana <ArrowUpRight size={13} /></a>
            </div>
          </div>

          <div className="contact-socials">
            <h4>{isId ? "Temukan saya" : "Find me"}</h4>
            <a className="contact-social-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-social-icon contact-social-icon-linkedin"><BriefcaseBusiness size={20} /></span>
              <span><strong>LinkedIn</strong><small>Bayhaqi Indra Maulana</small></span>
              <ArrowUpRight size={17} className="contact-social-arrow" />
            </a>
            <a className="contact-social-link" href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact-social-icon contact-social-icon-github"><Code size={20} /></span>
              <span><strong>GitHub</strong><small>@Bayhaqiindra</small></span>
              <ArrowUpRight size={17} className="contact-social-arrow" />
            </a>
          </div>
        </div>

        <div className="contact-panel comments-panel">
          <div className="comments-heading">
            <span className="comments-heading-icon"><MessageSquare size={19} aria-hidden="true" /></span>
            <h3>{isId ? "Komentar" : "Comments"} <span>({comments.length})</span></h3>
          </div>

          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <label className="contact-field">
              <span>{isId ? "Nama" : "Name"}</span>
              <input required value={commentName} onChange={(event) => setCommentName(event.target.value)} placeholder={isId ? "Masukkan nama kamu" : "Enter your name"} maxLength={60} />
            </label>
            <label className="contact-field">
              <span>{isId ? "Komentar" : "Comment"}</span>
              <textarea required value={commentMessage} onChange={(event) => setCommentMessage(event.target.value)} placeholder={isId ? "Tulis komentar kamu di sini..." : "Write your comment here..."} rows={4} maxLength={600} />
            </label>
            <div className="comment-photo-row">
              <label className="comment-photo-button">
                {profilePhoto ? <img src={profilePhoto} alt="" /> : <ImagePlus size={17} aria-hidden="true" />}
                {profilePhoto ? (isId ? "Foto dipilih" : "Photo selected") : (isId ? "Pilih Foto Profil (opsional)" : "Choose Profile Photo (optional)")}
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
              </label>
              <span>{isId ? "Maks. 5 MB" : "Max. 5 MB"}</span>
            </div>
            {photoError && <p className="comment-form-error" role="alert">{photoError}</p>}
            <button className="contact-submit comment-submit" type="submit">
              <Send size={16} aria-hidden="true" />
              {isId ? "Kirim Komentar" : "Post Comment"}
            </button>
          </form>

          <div className="comments-list" aria-live="polite">
            {comments.length === 0 ? (
              <p className="comments-empty">{isId ? "Belum ada komentar. Jadilah yang pertama berbagi kesan." : "No comments yet. Be the first to leave a note."}</p>
            ) : (
              comments.map((comment) => (
                <article className="comment-item" key={comment.id}>
                  <span className="comment-avatar">
                    {comment.avatar ? <img src={comment.avatar} alt="" /> : comment.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="comment-copy">
                    <div className="comment-meta"><strong>{comment.name}</strong><time>{isId ? "Baru saja" : "Just now"}</time></div>
                    <p>{comment.message}</p>
                  </div>
                </article>
              ))
            )}
          </div>
          <p className="comments-local-note">{isId ? "Komentar hanya tampil di sesi browser ini." : "Comments are only shown in this browser session."}</p>
        </div>
      </div>
    </section>
  );
}
