import type { CSSProperties } from "react";

interface OrbitMarkProps {
  size?: number;
  className?: string;
}

/**
 * Decorative atom/orbit mark. Two counter-rotating elliptical rings with a
 * pulsing core — pure SVG + CSS so it stays crisp at any size and never blocks
 * on a JS animation runtime. Used in the About stats card and Contact card.
 */
export function OrbitMark({ size = 38, className = "" }: OrbitMarkProps) {
  return (
    <svg
      className={`orbit-mark${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      style={{ width: size, height: size } as CSSProperties}
    >
      <g className="orbit-ring orbit-ring--a">
        <ellipse cx="40" cy="40" rx="29" ry="13" stroke="currentColor" strokeWidth="2" opacity="0.9" />
        <circle cx="69" cy="40" r="3" fill="#f472b6" />
      </g>
      <g className="orbit-ring orbit-ring--b">
        <ellipse cx="40" cy="40" rx="29" ry="13" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <circle cx="11" cy="40" r="2.6" fill="currentColor" />
      </g>
      <circle className="orbit-core" cx="40" cy="40" r="5" fill="currentColor" />
    </svg>
  );
}

export default OrbitMark;
