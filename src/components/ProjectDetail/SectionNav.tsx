import { useEffect, useRef } from "react";
import { LayoutGroup, motion, useScroll, useSpring } from "framer-motion";

interface SectionNavProps {
  sections: Array<{ id: string; label: string }>;
  active: string;
  top: number;
  label: string;
  isRTL: boolean;
  className?: string;
}

/** Sticky section switcher with a sliding pill and a reading-progress line. */
const SectionNav = ({ sections, active, top, label, isRTL, className = "" }: SectionNavProps) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Keep the active chip visible inside the horizontally scrolling strip.
  useEffect(() => {
    const strip = stripRef.current;
    const chip = strip?.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!strip || !chip) return;
    const s = strip.getBoundingClientRect();
    const c = chip.getBoundingClientRect();
    if (c.left < s.left || c.right > s.right) {
      strip.scrollBy({ left: c.left + c.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
    }
  }, [active]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav aria-label={label} className={`sticky z-40 ${className} border-y border-[var(--pd-line)] bg-[#0E1526]/85 backdrop-blur-xl`} style={{ top }}>
      <div ref={stripRef} className="no-scrollbar mx-auto flex w-full max-w-[1400px] gap-1 overflow-x-auto px-4 py-2.5 xl:px-0">
        <LayoutGroup id="section-nav">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <button
                key={s.id}
                type="button"
                data-section={s.id}
                onClick={() => go(s.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-[var(--pd-text)]" : "text-[var(--pd-muted)] hover:text-[var(--pd-text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="section-pill"
                    className="absolute inset-0 rounded-full border border-cyan-400/30 bg-cyan-400/10"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-l from-[var(--pd-accent)] to-[var(--pd-accent-2)]"
        style={{ scaleX: progress, transformOrigin: isRTL ? "right" : "left" }}
      />
    </nav>
  );
};

export default SectionNav;
