import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getServiceCategories } from "../../data/projects";
import { Project } from "../../types";
import { Reveal, SectionHeading, SwipeHint } from "../design/motion";
import ProjectTile from "../design/ProjectTile";

const EASE = [0.22, 1, 0.36, 1] as const;

// Featured Startup projects, shown in this order.
const FEATURED_STARTUP_IDS = ["sila-pc-streaming", "numou-learning-platform", "comprevende", "daftar-smart-ledger", "alimni-platform"];

/** Portfolio: category tabs with a sliding indicator and full-image project cards. */
const ProjectTabs = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const reduce = useReducedMotion();
  const [serviceCategories, setServiceCategories] = useState(getServiceCategories());
  const [activeTab, setActiveTab] = useState("saas");
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServiceCategories(getServiceCategories());
  }, [i18n.language]);

  const activeCategory = serviceCategories.find((cat) => cat.id === activeTab);
  const totalProjectsCount = serviceCategories.reduce((acc, cat) => acc + (cat.projects?.length || 0), 0);

  const featuredProjects = (() => {
    if (!activeCategory) return [];
    if (activeCategory.id !== "saas") return activeCategory.projects.slice(0, 3);
    return FEATURED_STARTUP_IDS.map((id) => activeCategory.projects.find((p) => p.id === id))
      .filter((p): p is Project => Boolean(p))
      .slice(0, 3);
  })();

  const selectTab = (id: string, button: HTMLButtonElement) => {
    setActiveTab(id);
    // Bring the chosen tab into view inside the strip without moving the page.
    const strip = stripRef.current;
    if (!strip) return;
    const s = strip.getBoundingClientRect();
    const c = button.getBoundingClientRect();
    if (c.left < s.left || c.right > s.right) {
      strip.scrollBy({ left: c.left + c.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
    }
  };

  const Arrow = isRTL ? ChevronLeft : ChevronRight;

  return (
    <section id="projects" className="pd-band pd-band--mesh relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 xl:px-0">
        <SectionHeading
          kicker={t("projectTabs.totalBadge", { count: totalProjectsCount })}
          title={<span className="pd-gradient-text">{t("projectTabs.title")}</span>}
          subtitle={t("projectTabs.subtitle")}
        />

        {/* Category tabs */}
        <Reveal>
          <LayoutGroup id="portfolio-tabs">
            <div
              ref={stripRef}
              role="tablist"
              className="no-scrollbar -mx-4 mb-10 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:mb-12 md:flex-wrap md:px-0"
            >
              {serviceCategories.map((category) => {
                const isActive = activeTab === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={(e) => selectTab(category.id, e.currentTarget)}
                    className={`relative flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive ? "text-white" : "text-[var(--pd-muted)] hover:text-[var(--pd-text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-pill"
                        className="absolute inset-0 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25 shadow-[0_8px_24px_-10px_rgba(34,211,238,0.6)]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    {!isActive && <span className="absolute inset-0 rounded-full border border-[var(--pd-line)] bg-[var(--pd-raise)]" />}
                    <span className="relative whitespace-nowrap">{category.title}</span>
                    <span className="relative font-[Inter] text-xs font-bold text-cyan-300/90">{category.projects?.length || 0}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          {activeCategory && (
            <motion.div
              key={activeCategory.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className="mb-8 flex flex-col gap-4 md:mb-10 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex max-w-2xl flex-col gap-2">
                  <h3 className="text-2xl font-extrabold text-[var(--pd-text)] md:text-3xl">{activeCategory.title}</h3>
                  <p className="leading-[1.85] text-[var(--pd-muted)]">{activeCategory.description}</p>
                </div>
                {activeCategory.projects.length > 0 && (
                  <Link
                    to={`/projects?category=${activeCategory.id}`}
                    className="group inline-flex shrink-0 items-center gap-3 self-start text-[15px] font-semibold text-[var(--pd-text)] lg:self-auto"
                  >
                    {t("projectTabs.viewMore")} ({activeCategory.projects.length})
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pd-line-strong)] transition-colors group-hover:border-cyan-400 group-hover:bg-cyan-400/10">
                      <Arrow className="h-4 w-4" />
                    </span>
                  </Link>
                )}
              </div>

              {featuredProjects.length > 0 && (
                <div className="no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 sm:auto-cols-[46%] lg:mx-0 lg:grid-flow-row lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
                  {featuredProjects.map((project, i) => (
                    <motion.div
                      key={project.id}
                      className="h-full snap-start"
                      initial={reduce ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.06 * i, ease: EASE }}
                    >
                      <ProjectTile project={project} isRTL={isRTL} />
                    </motion.div>
                  ))}
                </div>
              )}
              {featuredProjects.length > 1 && <SwipeHint hideFrom="lg">{t("home.swipeHint")}</SwipeHint>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectTabs;
