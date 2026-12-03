import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getProjects, getServiceCategories } from "../data/projects";
import SEO from "../components/SEO/SEO";
import ProjectTile from "../components/design/ProjectTile";
import { CONTAINER, ContactCta, PageHero, useHeaderHeight } from "../components/design/PageShell";

const EASE = [0.22, 1, 0.36, 1] as const;

const normalizeSearch = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ـ/g, "")
    .toLowerCase()
    .trim();

/** Portfolio page: category pills and search in a sticky bar, then the project grid. */
const Projects = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const reduce = useReducedMotion();
  const headerHeight = useHeaderHeight();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get("category") || "all");
  const stripRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allProjects = useMemo(() => getProjects(), [i18n.language]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const categories = useMemo(() => getServiceCategories(), [i18n.language]);

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = allProjects;
    if (selectedCategory !== "all") list = list.filter((p) => p.category === selectedCategory);
    const query = normalizeSearch(searchTerm);
    if (query) {
      list = list.filter((p) =>
        normalizeSearch([p.title, p.description, p.id, p.liveUrl || "", ...p.technologies].join(" ")).includes(query)
      );
    }
    return list;
  }, [allProjects, selectedCategory, searchTerm]);

  const selectedInfo = categories.find((c) => c.id === selectedCategory);

  const selectCategory = (id: string, button: HTMLButtonElement) => {
    setSelectedCategory(id);
    setSearchParams(id === "all" ? {} : { category: id }, { replace: true });
    const strip = stripRef.current;
    if (!strip) return;
    const s = strip.getBoundingClientRect();
    const c = button.getBoundingClientRect();
    if (c.left < s.left || c.right > s.right) {
      strip.scrollBy({ left: c.left + c.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
    }
  };

  const pills = [{ id: "all", title: t("projects.allProjects"), count: allProjects.length }].concat(
    categories.map((c) => ({ id: c.id, title: c.title, count: c.projects.length }))
  );

  return (
    <div dir={i18n.dir()} className="pd relative min-h-screen overflow-x-clip pb-24">
      <SEO title={t("projects.seo.title")} description={t("projects.seo.description")} keywords={t("projects.seo.keywords")} url="/projects" />

      <PageHero
        kicker={t("projectTabs.totalBadge", { count: allProjects.length })}
        title={<span className="pd-gradient-text">{t("projects.title")}</span>}
        subtitle={t("projects.subtitle")}
      />

      {/* Sticky filter bar */}
      <div className="sticky z-30 mt-12 border-y border-[var(--pd-line)] bg-[#0E1526]/85 backdrop-blur-xl md:mt-16" style={{ top: headerHeight }}>
        <div className={`${CONTAINER} flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between`}>
          <LayoutGroup id="projects-filter">
            <div ref={stripRef} role="tablist" className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:px-0">
              {pills.map((pill) => {
                const isActive = selectedCategory === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={(e) => selectCategory(pill.id, e.currentTarget)}
                    className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive ? "text-white" : "text-[var(--pd-muted)] hover:text-[var(--pd-text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-pill"
                        className="absolute inset-0 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative whitespace-nowrap">{pill.title}</span>
                    <span className="relative font-[Inter] text-xs font-bold text-cyan-300/90">{pill.count}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="relative block w-full lg:w-80">
            <span className="sr-only">{t("projects.searchPlaceholder")}</span>
            <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--pd-muted)]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("projects.searchPlaceholder")}
              className="h-11 w-full rounded-full border border-[var(--pd-line-strong)] bg-white/[0.04] pe-10 ps-11 text-[15px] text-[var(--pd-text)] placeholder:text-[var(--pd-subtle)] transition-colors focus:border-cyan-400/60 focus:bg-white/[0.06] focus:shadow-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="×"
                className="absolute end-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--pd-muted)] hover:bg-white/10 hover:text-[var(--pd-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className={CONTAINER}>
        {/* Selected category intro */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedCategory}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col gap-2 pb-8 pt-12 md:pt-16"
          >
            <h2 className="text-2xl font-extrabold text-[var(--pd-text)] md:text-3xl">
              {selectedInfo ? selectedInfo.title : t("projects.allProjects")}
            </h2>
            <p className="max-w-[62ch] leading-[1.85] text-[var(--pd-muted)]">
              {selectedInfo ? selectedInfo.description : t("projects.subtitle")}
            </p>
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-6 py-16 text-center">
            <Search className="h-8 w-8 text-[var(--pd-subtle)]" />
            <p className="text-lg text-[var(--pd-muted)]">{t("projects.noResults")}</p>
          </div>
        ) : (
          <motion.div layout={!reduce} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout={!reduce}
                  className="h-full"
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04, ease: EASE }}
                >
                  <ProjectTile project={project} isRTL={isRTL} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-10 text-center text-sm text-[var(--pd-muted)]">
          {t("projects.showing")} <span className="font-[Inter] font-bold text-[var(--pd-text)]">{filtered.length}</span> {t("projects.of")}{" "}
          <span className="font-[Inter] font-bold text-[var(--pd-text)]">{allProjects.length}</span> {t("projects.project")}
          {selectedInfo && (
            <span className="text-cyan-300">
              {" "}
              {t("projects.inCategory")} {selectedInfo.title}
            </span>
          )}
        </p>

        <ContactCta />
      </div>
    </div>
  );
};

export default Projects;
