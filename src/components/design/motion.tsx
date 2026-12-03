import { PointerEvent, ReactNode, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal = ({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Render as a list item when the reveal wraps an <li> inside <ol>/<ul>. */
  as?: "div" | "li";
}) => {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
};

/** Small accent label with a short rule, used above every section title. */
export const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-[var(--pd-accent)]">
    <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--pd-accent)] rtl:bg-gradient-to-r" aria-hidden="true" />
    {children}
  </p>
);

export const SectionHeading = ({
  kicker,
  title,
  subtitle,
  aside,
}: {
  kicker: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  aside?: ReactNode;
}) => (
  <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
    <div className="max-w-3xl">
      <Kicker>{kicker}</Kicker>
      <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.25] text-[var(--pd-text)] [text-wrap:balance]">{title}</h2>
      {subtitle && <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.9] text-[var(--pd-muted)]">{subtitle}</p>}
    </div>
    {aside}
  </Reveal>
);

/** Small "swipe" hint shown under horizontal carousels on touch-size screens. */
export const SwipeHint = ({ children, hideFrom = "md" }: { children: ReactNode; hideFrom?: "md" | "lg" }) => (
  <p
    className={`mt-4 flex items-center justify-center gap-2 text-xs font-medium text-[var(--pd-subtle)] ${hideFrom === "lg" ? "lg:hidden" : "md:hidden"}`}
  >
    <span className="h-px w-6 bg-[var(--pd-line-strong)]" aria-hidden="true" />
    {children}
    <span className="h-px w-6 bg-[var(--pd-line-strong)]" aria-hidden="true" />
  </p>
);

/** Sets --x / --y on the card so the CSS glow follows the pointer (no re-render). */
export const trackSpotlight = (e: PointerEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

/** Tilts its child a few degrees toward the pointer on devices with a mouse. */
export const TiltFrame = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className={`[perspective:1400px] ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={ref} className="transition-transform duration-300 ease-out [transform-style:preserve-3d] will-change-transform">
        {children}
      </div>
    </div>
  );
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
