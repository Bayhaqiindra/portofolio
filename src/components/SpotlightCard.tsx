import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { motion } from "motion/react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function SpotlightCard({ children, className = "", onClick, ariaLabel }: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    event.currentTarget.style.setProperty("--rotate-x", `${((event.clientY - rect.top) / rect.height - 0.5) * -5}deg`);
    event.currentTarget.style.setProperty("--rotate-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 5}deg`);
  };

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (onClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <motion.article
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      whileTap={onClick ? { scale: 0.985 } : undefined}
    >
      <div className="spotlight" />
      {children}
    </motion.article>
  );
}
