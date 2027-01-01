import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SpecularButton from "./SpecularButton";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

export interface Citation {
  title: string;
  href: string;
  publisher: string;
  excerpt?: string;
  icon?: ReactNode;
  image?: string;
  imageFit?: "cover" | "contain";
  color?: string;
}

export interface SourceStackProps {
  sources?: readonly Citation[];
  defaultOpen?: boolean;
  defaultIndex?: number;
  onOpenChange?: (open: boolean) => void;
  onSourceChange?: (index: number, source: Citation) => void;
  label?: string;
  closeLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  showCount?: boolean;
  showExcerpt?: boolean;
  newTab?: boolean;
  iconSize?: number;
  overlap?: number;
  width?: number;
  radius?: number;
  duration?: number;
  surfaceColor?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
}

export default function SourceStack({
  sources = [],
  defaultOpen = false,
  defaultIndex = 0,
  onOpenChange,
  onSourceChange,
  label = "Sources",
  closeLabel = "Tutup pendidikan",
  previousLabel = "Pendidikan sebelumnya",
  nextLabel = "Pendidikan berikutnya",
  showCount = true,
  showExcerpt = true,
  newTab = true,
  iconSize = 30,
  overlap = 9,
  width = 332,
  radius = 22,
  duration = 340,
  surfaceColor = "#070709",
  color = "#ffffff",
  className = "",
  style,
}: SourceStackProps) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const [active, setActive] = useState(defaultIndex);
  const [direction, setDirection] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const count = sources.length;
  const index = count ? Math.max(0, Math.min(active, count - 1)) : 0;
  const selected = sources[index];
  const open = expanded && !!selected;
  const size = Math.max(22, Math.min(iconSize, 40));
  const limit = Math.min(3, count);
  const first = Math.max(0, Math.min(index - 1, count - limit));
  const step = size - Math.min(size * 0.6, Math.max(0, overlap));
  const time = reduce ? 0 : Math.max(duration, 0) / 1000;
  const transition = time ? { type: "spring" as const, duration: time, bounce: 0 } : { duration: 0 };

  const toggle = (next: boolean) => {
    setExpanded(next);
    onOpenChange?.(next);
  };

  const select = (next: number, dir: number, focus = false) => {
    if (!count) return;
    const target = (count + next) % count;
    if (target === index) return;
    setDirection(dir);
    setActive(target);
    onSourceChange?.(target, sources[target]);
    if (focus) {
      requestAnimationFrame(() =>
        ref.current?.querySelector<HTMLButtonElement>(`[data-source="${target}"]`)?.focus({ preventScroll: true }),
      );
    }
  };

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;
    const outside = (event: PointerEvent) => {
      if (!node.contains(event.target as Node)) toggle(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  if (!selected) return null;

  const closedWidth = size + step * (limit - 1);
  const surfaceRadius = open ? radius : Math.min(radius, (size + 20) / 2);
  const validHref = /^(?:https?:\/\/|\/(?!\/)|#|\.\.?\/)/i.test(selected.href.trim())
    ? selected.href
    : undefined;

  return (
    <div
      ref={ref}
      className={`source-stack ${className}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          toggle(false);
          trigger.current?.focus();
          return;
        }
        if (!open || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" || event.key === "End" ? 1 : -1;
        select(event.key === "Home" ? 0 : event.key === "End" ? count - 1 : index + dir, dir, true);
      }}
      style={
        {
          "--ss-bg": surfaceColor,
          "--ss-ink": color,
          "--ss-size": `${size}px`,
          "--ss-radius": `${radius}px`,
          width: `${width}px`,
          maxWidth: "100%",
          ...style,
        } as CSSProperties
      }
    >
      <motion.div
        className="source-stack-surface"
        initial={false}
        animate={{
          width: open ? "100%" : `${closedWidth + 138}px`,
          borderRadius: open ? radius : Math.min(radius, (size + 20) / 2),
        }}
        transition={transition}
      >
        <SpecularButton
          size="lg"
          radius={surfaceRadius}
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
          className="source-stack-specular"
          tabIndex={-1}
          aria-hidden="true"
        >{""}</SpecularButton>
        <div className="source-stack-toolbar">
          <button
            type="button"
            ref={trigger}
            className="source-stack-trigger"
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? closeLabel : showCount ? `${count} ${label}` : label}
            onClick={() => toggle(!open)}
          >
            <motion.span
              className="source-stack-collapsed-label"
              aria-hidden="true"
              style={{ paddingLeft: closedWidth + 12 }}
              initial={false}
              animate={{ opacity: open ? 0 : 1, x: open ? 10 : 0 }}
              transition={{ duration: time * 0.28, delay: open ? 0 : time * 0.32 }}
            >
              {showCount ? `${count} ${label}` : label}
            </motion.span>
            <motion.span className="source-stack-chevron" animate={{ rotate: open ? 180 : 0 }} transition={transition}>
              <HugeiconsIcon icon={ArrowDown01Icon} size={17} strokeWidth={1.9} aria-hidden="true" />
            </motion.span>
          </button>

          {sources.slice(first, first + limit).map((source, offset) => {
            const sourceIndex = first + offset;
            const chosen = sourceIndex === index;
            return (
              <motion.button
                type="button"
                key={`${source.href}-${sourceIndex}`}
                className="source-stack-mark-button"
                data-source={sourceIndex}
                aria-label={source.publisher}
                aria-hidden={!open}
                disabled={!open}
                tabIndex={chosen && open ? 0 : -1}
                aria-pressed={chosen}
                style={{ zIndex: limit - offset, pointerEvents: open ? "auto" : "none" }}
                initial={false}
                animate={{
                  x: offset * (open ? size + 8 : step),
                  scale: open && !chosen ? 0.9 : 1,
                  opacity: open && !chosen ? 0.65 : 1,
                }}
                whileHover={!reduce && open ? { scale: 1.04, opacity: 1 } : undefined}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={transition}
                onClick={() => select(sourceIndex, Math.sign(sourceIndex - index))}
              >
                <span
                  className={`source-stack-mark${source.image ? ` has-image is-${source.imageFit ?? "contain"}` : ""}`}
                  style={{ background: source.image ? "#ffffff" : source.color ?? "#7c5cff" }}
                >
                  {source.image ? (
                    <img src={source.image} alt="" draggable={false} />
                  ) : (
                    source.icon ?? source.publisher.slice(0, 1).toUpperCase()
                  )}
                </span>
                <motion.span
                  className="source-stack-selected-line"
                  animate={{ scaleX: open && chosen ? 1 : 0 }}
                  transition={transition}
                />
              </motion.button>
            );
          })}

          <motion.div
            className="source-stack-arrows"
            aria-hidden={!open || count === 1}
            animate={{ opacity: open && count > 1 ? 1 : 0, x: open ? 0 : 10 }}
            transition={{ duration: time * 0.32, delay: open ? time * 0.26 : 0 }}
          >
            <button type="button" aria-label={previousLabel} onClick={() => select(index - 1, -1)}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button type="button" aria-label={nextLabel} onClick={() => select(index + 1, 1)}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        <motion.div
          id={id}
          className="source-stack-details"
          aria-hidden={!open}
          initial={false}
          animate={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
          transition={transition}
        >
          <div className="source-stack-details-inner">
            <a
              className="source-stack-preview"
              href={validHref}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener noreferrer" : undefined}
              aria-live="polite"
            >
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.span
                  key={index}
                  className="source-stack-copy"
                  custom={direction}
                  initial={{ opacity: 0, x: reduce ? 0 : direction * 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : -direction * 22 }}
                  transition={transition}
                >
                  <span className="source-stack-meta">
                    <span>{selected.publisher}</span>
                    <span>
                      {index + 1} / {count}
                    </span>
                  </span>
                  <span className="source-stack-title">
                    {selected.title}
                  </span>
                  {showExcerpt && selected.excerpt && <span className="source-stack-excerpt">{selected.excerpt}</span>}
                </motion.span>
              </AnimatePresence>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
