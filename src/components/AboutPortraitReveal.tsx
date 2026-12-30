import { useRef, useState, type PointerEvent } from "react";

interface AboutPortraitRevealProps {
  src: string;
  revealSrc: string;
  alt: string;
}

export function AboutPortraitReveal({ src, revealSrc, alt }: AboutPortraitRevealProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    el.style.setProperty("--reveal-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--reveal-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--reveal-radius", `${(rect.width * 0.25).toFixed(1)}px`);
  };

  return (
    <div
      ref={boxRef}
      className={`about-portrait ${active ? "is-active" : ""}`}
      onPointerEnter={(event) => {
        handlePointerMove(event);
        setActive(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActive(false)}
    >
      <img className="about-portrait-img about-portrait-base" src={src} alt={alt} draggable={false} />
      {/* Darkened copy of the base under the spotlight: hides the original's
          hair, ear and shoulder edges that peek past Deadpool's silhouette */}
      <div className="about-portrait-shade" aria-hidden="true">
        <img
          className="about-portrait-img about-portrait-base about-portrait-base-shade"
          src={src}
          alt=""
          draggable={false}
        />
      </div>
      <div className="about-portrait-reveal" aria-hidden="true">
        <div className="about-portrait-zoom">
          <img className="about-portrait-img about-portrait-reveal-img" src={revealSrc} alt="" draggable={false} />
        </div>
      </div>
    </div>
  );
}
