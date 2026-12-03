import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Project } from "../../types";
import { pad2 } from "./parts";

const EASE = [0.22, 1, 0.36, 1] as const;

const Rows = ({ project }: { project: Project }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState<number | null>(0);
  const details = project.challengeDetails ?? [];
  const Arrow = i18n.dir() === "rtl" ? ArrowLeft : ArrowRight;

  if (details.length === 0) {
    return (
      <ol>
        {project.challenges.map((c, i) => (
          <li key={c} className="group flex items-start gap-5 border-t border-[var(--pd-line)] px-5 py-6 md:gap-8 md:px-7">
            <span className="pd-num w-12 shrink-0 text-3xl md:w-16 md:text-4xl" aria-hidden="true">
              {pad2(i + 1)}
            </span>
            <p className="pt-0.5 text-[17px] leading-[1.85] text-[var(--pd-text)]/90">{c}</p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol>
      {details.map((c, i) => {
        const isOpen = open === i;
        return (
          <li key={c.title} className="group border-t border-[var(--pd-line)]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-5 px-5 py-6 text-start md:gap-8 md:px-7"
            >
              <span className={`pd-num w-12 shrink-0 text-3xl md:w-16 md:text-4xl ${isOpen ? "is-active" : ""}`} aria-hidden="true">
                {pad2(i + 1)}
              </span>
              <span className="flex-1 text-lg font-bold leading-snug text-[var(--pd-text)] md:text-xl">{c.title}</span>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen ? "rotate-45 border-[var(--pd-accent)] text-[var(--pd-accent)]" : "border-[var(--pd-line-strong)] text-[var(--pd-muted)]"
                }`}
              >
                <Plus className="h-5 w-5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 items-stretch gap-3 px-5 pb-7 md:ms-24 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5 md:px-7">
                    <div className="rounded-2xl border border-[var(--pd-line)] p-5">
                      <p className="mb-2 text-xs font-semibold text-[var(--pd-subtle)]">{t("projectDetail.problem")}</p>
                      <p className="leading-[1.85] text-[var(--pd-muted)]">{c.problem}</p>
                    </div>
                    <div className="flex items-center justify-center text-[var(--pd-accent)]" aria-hidden="true">
                      <Arrow className="h-5 w-5 rotate-90 rtl:-rotate-90 md:rotate-0 md:rtl:rotate-0" />
                    </div>
                    <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/[0.08] to-violet-400/[0.06] p-5">
                      <p className="mb-2 text-xs font-semibold text-[var(--pd-accent)]">{t("projectDetail.solution")}</p>
                      <p className="leading-[1.85] text-[var(--pd-text)]">{c.solution}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
};

/**
 * Challenges are secondary for most visitors, so the whole list starts closed
 * behind one summary row that previews the challenge titles.
 */
const ChallengeList = ({ project }: { project: Project }) => {
  const { t } = useTranslation();
  const [panelOpen, setPanelOpen] = useState(false);
  const titles = project.challengeDetails?.length ? project.challengeDetails.map((c) => c.title) : project.challenges;
  const count = titles.length;

  useEffect(() => setPanelOpen(false), [project.id]);

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--pd-line)] bg-[var(--pd-raise)]">
      <button
        type="button"
        onClick={() => setPanelOpen((v) => !v)}
        aria-expanded={panelOpen}
        className="group flex w-full items-center gap-5 p-5 text-start md:p-7"
      >
        <span className="font-[Inter] text-4xl font-extrabold leading-none text-[var(--pd-text)] md:text-5xl">{pad2(count)}</span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="text-base font-bold text-[var(--pd-text)] md:text-lg">{t("projectDetail.challengesSummary", { count })}</span>
          {project.challengeDetails?.length ? (
            <span className="line-clamp-1 text-sm text-[var(--pd-muted)]">{titles.join(" · ")}</span>
          ) : null}
        </span>
        <span
          className={`flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
            panelOpen ? "border-[var(--pd-accent)] text-[var(--pd-accent)]" : "border-[var(--pd-line-strong)] text-[var(--pd-text)] group-hover:border-[var(--pd-accent)]"
          }`}
        >
          <span className="hidden sm:inline">{panelOpen ? t("projectDetail.hide") : t("projectDetail.show")}</span>
          <ChevronDown className={`h-4 w-4 transition-transform duration-500 ${panelOpen ? "rotate-180" : ""}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {panelOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="overflow-hidden"
          >
            <Rows project={project} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChallengeList;
