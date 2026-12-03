import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Project } from "../../types";
import { Reveal, pad2, trackSpotlight } from "./parts";

const VISIBLE = 6;

// Colour pools for the granite cards, cycled so neighbours never match.
const POOLS: Array<[string, string]> = [
  ["rgba(34, 211, 238, 0.18)", "rgba(167, 139, 250, 0.14)"],
  ["rgba(167, 139, 250, 0.2)", "rgba(244, 114, 182, 0.1)"],
  ["rgba(52, 211, 153, 0.16)", "rgba(56, 189, 248, 0.12)"],
  ["rgba(251, 191, 36, 0.13)", "rgba(248, 113, 113, 0.1)"],
  ["rgba(56, 189, 248, 0.18)", "rgba(52, 211, 153, 0.1)"],
  ["rgba(244, 114, 182, 0.14)", "rgba(167, 139, 250, 0.14)"],
];

const FeatureCard = ({ index, title, text }: { index: number; title?: string; text: string }) => (
  <article
    onPointerMove={trackSpotlight}
    style={{ ["--g1" as string]: POOLS[index % POOLS.length][0], ["--g2" as string]: POOLS[index % POOLS.length][1] }}
    className="pd-spot pd-granite group flex h-full flex-col gap-6 rounded-3xl p-6 md:p-7"
  >
    <span className="pd-num text-[2.75rem]" aria-hidden="true">
      {pad2(index + 1)}
    </span>
    <div className="mt-auto flex flex-col gap-2">
      {title && <h3 className="text-lg font-bold leading-snug text-[var(--pd-text)]">{title}</h3>}
      <p className={`leading-[1.85] ${title ? "text-[15px] text-[var(--pd-muted)]" : "text-base text-[var(--pd-text)]/90"}`}>{text}</p>
    </div>
  </article>
);

/**
 * Grouped features get a large typographic switcher (one word per audience or
 * module); plain feature lists become a grid of glow cards.
 */
const FeatureShowcase = ({ project }: { project: Project }) => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const groups = project.featureGroups ?? [];

  useEffect(() => {
    setActive(0);
    setShowAll(false);
  }, [project.id]);

  if (groups.length > 0) {
    const group = groups[active];
    return (
      <div>
        <Reveal>
          <LayoutGroup id="feature-groups">
            <div role="tablist" className="no-scrollbar -mx-4 mb-10 flex gap-8 overflow-x-auto border-b border-[var(--pd-line)] px-4 md:mx-0 md:gap-12 md:px-0">
              {groups.map((g, i) => (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 pb-4 text-[clamp(1.25rem,2.2vw,1.75rem)] font-extrabold transition-colors ${
                    active === i ? "text-[var(--pd-text)]" : "text-[var(--pd-subtle)] hover:text-[var(--pd-muted)]"
                  }`}
                >
                  {g.title}
                  <sup className="ms-1.5 font-[Inter] text-xs font-semibold text-[var(--pd-accent)]">{g.items.length}</sup>
                  {active === i && (
                    <motion.span
                      layoutId="feature-underline"
                      className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-gradient-to-l from-[var(--pd-accent)] to-[var(--pd-accent-2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={group.key}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {group.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                <FeatureCard index={i} title={item.title} text={item.text} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  const items = showAll ? project.features : project.features.slice(0, VISIBLE);
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((feature, i) => (
          <Reveal key={feature} delay={Math.min(i, 5) * 0.05}>
            <FeatureCard index={i} text={feature} />
          </Reveal>
        ))}
      </div>
      {project.features.length > VISIBLE && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-[var(--pd-line-strong)] px-5 text-[15px] font-semibold text-[var(--pd-text)] transition-colors hover:border-[var(--pd-accent)]"
        >
          {showAll ? t("projectDetail.showLess") : t("projectDetail.showAllFeatures", { count: project.features.length })}
          <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
};

export default FeatureShowcase;
