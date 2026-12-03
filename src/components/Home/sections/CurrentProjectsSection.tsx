import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { getCurrentProjectsData } from "../../../data/currentProjects";
import { Reveal, SectionHeading, pad2 } from "../../design/motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const RING_RADIUS = 88;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** Circular progress that fills when it scrolls into view. */
const ProgressRing = ({ value, label }: { value: number; label: string }) => {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-44 w-44 sm:h-56 sm:w-56">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="cp-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r={RING_RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        <motion.circle
          cx="100"
          cy="100"
          r={RING_RADIUS}
          fill="none"
          stroke="url(#cp-ring)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          initial={{ strokeDashoffset: reduce ? RING_LENGTH * (1 - value / 100) : RING_LENGTH }}
          whileInView={{ strokeDashoffset: RING_LENGTH * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.45))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span dir="ltr" className="font-[Inter] text-4xl font-extrabold sm:text-5xl tracking-tight text-[var(--pd-text)]">
          {value}
          <span className="text-2xl text-cyan-300">%</span>
        </span>
        <span className="mt-1 text-sm text-[var(--pd-muted)]">{label}</span>
      </div>
    </div>
  );
};

/** Projects currently in development: a glass panel with a live progress ring. */
const CurrentProjectsSection = () => {
  const { t, i18n } = useTranslation();
  const reduce = useReducedMotion();
  const [projects, setProjects] = useState(getCurrentProjectsData());
  const [activeId, setActiveId] = useState(projects[0].id);
  const project = projects.find((p) => p.id === activeId) || projects[0];

  useEffect(() => {
    setProjects(getCurrentProjectsData());
  }, [i18n.language]);

  return (
    <section id="current-projects" className="pd-band pd-band--dots relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 xl:px-0">
        <SectionHeading kicker={t("currentProjects.kicker")} title={<span className="pd-gradient-text">{t("currentProjects.title")}</span>} />

        {projects.length > 1 && (
          <Reveal>
            <LayoutGroup id="current-tabs">
              <div className="no-scrollbar -mx-4 mb-8 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:px-0">
                {projects.map((p) => {
                  const isActive = p.id === activeId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      aria-pressed={isActive}
                      className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive ? "text-white" : "text-[var(--pd-muted)] hover:text-[var(--pd-text)]"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="current-pill"
                          className="absolute inset-0 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      ) : (
                        <span className="absolute inset-0 rounded-full border border-[var(--pd-line)] bg-[var(--pd-raise)]" />
                      )}
                      <span className="relative whitespace-nowrap">{p.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </Reveal>
        )}

        <Reveal>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="pd-glass grid grid-cols-1 overflow-hidden rounded-[2rem] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
            >
              {/* Visual: live status and progress, instead of a fake screenshot */}
              <div className="relative flex flex-col items-center justify-center gap-6 overflow-hidden border-b border-white/10 px-6 py-9 sm:gap-8 sm:py-12 lg:border-b-0 lg:border-e">
                <div aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(circle_at_50%_45%,#000_20%,transparent_70%)]" />
                <div aria-hidden="true" className="absolute left-1/2 top-[42%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/25 to-violet-500/25 blur-3xl" />
                <span className="relative inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1.5 text-sm font-semibold text-amber-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
                  </span>
                  {project.status}
                </span>
                <div className="relative">
                  <ProgressRing value={project.progress} label={t("currentProjects.sections.progress")} />
                </div>
                <dl className="relative grid w-full max-w-sm grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <dt className="flex items-center gap-1.5 text-xs text-[var(--pd-muted)]">
                      <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                      {t("currentProjects.sections.startDate")}
                    </dt>
                    <dd className="truncate text-sm font-bold text-[var(--pd-text)]">{project.startDate}</dd>
                  </div>
                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <dt className="flex items-center gap-1.5 text-xs text-[var(--pd-muted)]">
                      <Clock className="h-3.5 w-3.5 text-violet-300" />
                      {t("currentProjects.sections.expectedDuration")}
                    </dt>
                    <dd className="truncate text-sm font-bold text-[var(--pd-text)]">{project.expectedDuration.trim()}</dd>
                  </div>
                </dl>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-8 p-6 md:p-10">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-extrabold leading-snug text-[var(--pd-text)] md:text-3xl">{project.name}</h3>
                  <p className="text-[17px] leading-[1.85] text-[var(--pd-muted)]">{project.tagline}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-semibold text-[var(--pd-muted)]">{t("currentProjects.sections.technologies")}</h4>
                  <div className="flex flex-wrap gap-2" dir="ltr">
                    {project.technologies.map((tech) => (
                      <span key={tech.name} className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-[Inter] text-sm font-semibold text-[var(--pd-text)]/90">
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-semibold text-[var(--pd-muted)]">{t("currentProjects.sections.features")}</h4>
                  <ol className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {project.features.map((feature, i) => (
                      <li key={feature.title} className="group flex gap-4 border-t border-white/10 py-4">
                        <span className="pd-num w-10 shrink-0 text-[1.9rem]" aria-hidden="true">
                          {pad2(i + 1)}
                        </span>
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-[var(--pd-text)]">{feature.title}</span>
                          <span className="text-sm leading-relaxed text-[var(--pd-muted)]">{feature.desc}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-auto flex flex-col gap-4 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-[var(--pd-text)]">{t("currentProjects.cta.title")}</span>
                    <span className="text-sm text-[var(--pd-muted)]">{t("currentProjects.cta.description")}</span>
                  </div>
                  <Link
                    to="/contact"
                    className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 text-sm font-bold text-white shadow-[0_10px_26px_-10px_rgba(34,211,238,0.8)] transition-transform hover:-translate-y-0.5"
                  >
                    {t("currentProjects.cta.button")}
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
};

export default CurrentProjectsSection;
