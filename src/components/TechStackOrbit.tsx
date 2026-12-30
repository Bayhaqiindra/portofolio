import { useEffect, useRef, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiDart,
  SiExpress,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiOpenjdk,
  SiPhp,
  SiPostman,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import { TbBrandMysql } from "react-icons/tb";
import { skills } from "../data/portfolioData";

interface TechMeta {
  icon: IconType;
  color: string;
}

/** Brand colors chosen for legibility on the dark page. */
const TECH_META: Record<string, TechMeta> = {
  "React.js": { icon: SiReact, color: "#61DAFB" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38BDF8" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#1572B6" },
  Flutter: { icon: SiFlutter, color: "#47C5FB" },
  Dart: { icon: SiDart, color: "#2BB2F5" },
  Laravel: { icon: SiLaravel, color: "#FF2D20" },
  PHP: { icon: SiPhp, color: "#8892BF" },
  "Express.js": { icon: SiExpress, color: "#FFFFFF" },
  "Spring Boot": { icon: SiSpringboot, color: "#6DB33F" },
  Java: { icon: SiOpenjdk, color: "#F89820" },
  MySQL: { icon: TbBrandMysql, color: "#5AA9E6" },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "#FFFFFF" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
};

const TECH_ITEMS = skills.flatMap((skill) => {
  const meta = TECH_META[skill.name];
  return meta ? [{ name: skill.name, ...meta }] : [];
});

/** Design space of the orbit board; CSS scales it with container query units. */
const DESIGN_WIDTH = 1120;
const DESIGN_HEIGHT = 470;
const ELLIPSE = { cx: 560, cy: 230, rx: 496, ry: 132, tilt: -6 };
const ICON_RADIUS = 22;

interface OrbitPoint {
  left: string;
  top: string;
}

const ORBIT_SAMPLES = 720;
const ORBIT_RAW = Array.from({ length: ORBIT_SAMPLES }, (_, index) => {
  const angle = (index / ORBIT_SAMPLES) * Math.PI * 2;
  return [ELLIPSE.rx * Math.cos(angle), ELLIPSE.ry * Math.sin(angle)] as const;
});
const ORBIT_LENGTHS = [0];
for (let index = 1; index <= ORBIT_SAMPLES; index += 1) {
  const [x0, y0] = ORBIT_RAW[index - 1];
  const [x1, y1] = ORBIT_RAW[index % ORBIT_SAMPLES];
  ORBIT_LENGTHS.push(ORBIT_LENGTHS[index - 1] + Math.hypot(x1 - x0, y1 - y0));
}
const ORBIT_TOTAL = ORBIT_LENGTHS[ORBIT_SAMPLES];
const ORBIT_TILT = (ELLIPSE.tilt * Math.PI) / 180;
const ORBIT_COS = Math.cos(ORBIT_TILT);
const ORBIT_SIN = Math.sin(ORBIT_TILT);

/** Returns the anchor position at `progress` (0–1) along the tilted ellipse by arc length. */
function orbitPointAt(progress: number): OrbitPoint {
  const wrapped = ((progress % 1) + 1) % 1;
  const target = wrapped * ORBIT_TOTAL;
  let low = 0;
  let high = ORBIT_SAMPLES;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (ORBIT_LENGTHS[mid] < target) low = mid + 1;
    else high = mid;
  }
  const step = Math.max(1, low);
  const previous = ORBIT_LENGTHS[step - 1];
  const segment = ORBIT_LENGTHS[step] - previous || 1;
  const ratio = (target - previous) / segment;
  const [x0, y0] = ORBIT_RAW[step - 1];
  const [x1, y1] = ORBIT_RAW[step % ORBIT_SAMPLES];
  const x = x0 + (x1 - x0) * ratio;
  const y = y0 + (y1 - y0) * ratio;
  const rotatedX = x * ORBIT_COS - y * ORBIT_SIN;
  const rotatedY = x * ORBIT_SIN + y * ORBIT_COS;
  return {
    left: `${(((ELLIPSE.cx + rotatedX) / DESIGN_WIDTH) * 100).toFixed(4)}%`,
    top: `${(((ELLIPSE.cy + rotatedY - ICON_RADIUS) / DESIGN_HEIGHT) * 100).toFixed(4)}%`,
  };
}

const TECH_COUNT = TECH_ITEMS.length;
const ORBIT_POINTS = TECH_ITEMS.map((_, index) => orbitPointAt(index / TECH_COUNT));

/** Seconds for one full revolution of the icon ring. */
const ORBIT_DURATION = 42;

interface TechStackOrbitProps {
  countLabel: string;
}

export function TechStackOrbit({ countLabel }: TechStackOrbitProps) {
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const items = itemRefs.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let progress = 0;
    let lastTime: number | null = null;

    const apply = (value: number) => {
      for (let index = 0; index < items.length; index += 1) {
        const element = items[index];
        if (!element) continue;
        const point = orbitPointAt(index / TECH_COUNT + value);
        element.style.left = point.left;
        element.style.top = point.top;
      }
    };

    const tick = (time: number) => {
      if (lastTime !== null) {
        progress = (progress + Math.min(time - lastTime, 100) / 1000 / ORBIT_DURATION) % 1;
      }
      lastTime = time;
      apply(progress);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      lastTime = null;
      if (motionQuery.matches) {
        apply(0);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    start();
    motionQuery.addEventListener("change", start);
    return () => {
      window.cancelAnimationFrame(frame);
      motionQuery.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="tech-stack">
      <div className="tech-stack-orbit">
        <svg
          className="tech-stack-ring"
          viewBox={`0 0 ${DESIGN_WIDTH} ${DESIGN_HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <ellipse
            cx={ELLIPSE.cx}
            cy={ELLIPSE.cy}
            rx={ELLIPSE.rx}
            ry={ELLIPSE.ry}
            transform={`rotate(${ELLIPSE.tilt} ${ELLIPSE.cx} ${ELLIPSE.cy})`}
          />
        </svg>

        <ul className="tech-stack-items">
          {TECH_ITEMS.map((tech, index) => {
            const TechIcon = tech.icon;
            return (
              <li
                key={tech.name}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                className="tech-stack-item"
                style={
                  {
                    left: ORBIT_POINTS[index].left,
                    top: ORBIT_POINTS[index].top,
                    "--tech-color": tech.color,
                  } as CSSProperties
                }
              >
                <span className="tech-stack-icon" aria-hidden="true">
                  <TechIcon />
                </span>
                <span className="tech-stack-label">{tech.name}</span>
              </li>
            );
          })}
        </ul>

        <div className="tech-stack-center">
          <strong className="tech-stack-title">
            Tech <em>Stack</em>
          </strong>
          <span className="tech-stack-count">{countLabel}</span>
        </div>
      </div>

      <div className="tech-stack-grid">
        <div className="tech-stack-grid-head">
          <strong className="tech-stack-title">
            Tech <em>Stack</em>
          </strong>
          <span className="tech-stack-count">{countLabel}</span>
        </div>
        <ul className="tech-stack-grid-list">
          {TECH_ITEMS.map((tech) => {
            const TechIcon = tech.icon;
            return (
              <li
                key={tech.name}
                className="tech-stack-grid-item"
                style={{ "--tech-color": tech.color } as CSSProperties}
              >
                <span className="tech-stack-icon" aria-hidden="true">
                  <TechIcon />
                </span>
                <span className="tech-stack-label">{tech.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default TechStackOrbit;
