import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Project } from "../../types";
import { Kicker, Reveal, pad2 } from "./parts";

const COLLAPSED_LINES = 4;
const EASE = [0.22, 1, 0.36, 1] as const;

/** First sentence of a paragraph and the text after it. */
const splitLead = (text: string) => {
  const match = text.match(/^.+?[.!؟?](?=\s|$)/);
  if (!match) return { first: text, rest: "" };
  return { first: match[0].trim(), rest: text.slice(match[0].length).trim() };
};

/**
 * A paragraph that opens and closes with an animated height. Collapsed it shows
 * a few lines fading out; the toggle appears only when text is actually hidden.
 */
const ExpandableText = ({ text, label, className = "" }: { text: string; label: { more: string; less: string }; className?: string }) => {
  const [open, setOpen] = useState(false);
  const [heights, setHeights] = useState<{ collapsed: number; full: number } | null>(null);
  const innerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => setOpen(false), [text]);

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const measure = () => {
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || 32;
      setHeights({ collapsed: Math.ceil(lineHeight * COLLAPSED_LINES), full: el.scrollHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  const clamps = !!heights && heights.full > heights.collapsed + 2;

  return (
    <div className={className}>
      <motion.div
        className="relative overflow-hidden"
        initial={false}
        animate={{ height: !heights ? "auto" : clamps && !open ? heights.collapsed : heights.full }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p ref={innerRef} className="text-lg leading-[2] text-[var(--pd-muted)]">
          {text}
        </p>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--pd-bg)] to-transparent"
          initial={false}
          animate={{ opacity: clamps && !open ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      {clamps && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="group mt-6 inline-flex items-center gap-3 text-[15px] font-semibold text-[var(--pd-text)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pd-line-strong)] transition-colors group-hover:border-[var(--pd-accent)] group-hover:bg-cyan-400/10">
            <ArrowDown className={`h-4 w-4 transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
          </span>
          {open ? label.less : label.more}
        </button>
      )}
    </div>
  );
};

const StoryOverview = ({ project }: { project: Project }) => {
  const { t } = useTranslation();
  const headlineRef = useRef<HTMLParagraphElement>(null);
  // How many words of the headline fit in two lines (null = all of them).
  const [fitWords, setFitWords] = useState<number | null>(null);

  const h = project.highlights;
  const lead = splitLead(project.fullDescription);
  const headline = h ? h.idea : lead.first;
  const words = headline.split(/\s+/);

  // Cap the headline at two lines, cutting at a whole word. The paragraph below
  // then continues from that exact word, so the text reads on without repeating.
  useLayoutEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    let lastWidth = -1;
    const measure = () => {
      const width = el.clientWidth;
      if (width === lastWidth || width === 0) return;
      lastWidth = width;
      const probe = document.createElement("p");
      probe.className = el.className.replace("line-clamp-2", "");
      probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;top:0;width:${width}px`;
      el.parentElement!.appendChild(probe);
      // "Fewer than three lines": Arabic diacritics make line boxes a few px taller than line-height.
      const maxHeight = parseFloat(getComputedStyle(el).lineHeight) * 2.6;
      probe.textContent = headline;
      if (probe.scrollHeight <= maxHeight) {
        setFitWords(null);
      } else {
        let lo = 1;
        let hi = words.length - 1;
        while (lo < hi) {
          const mid = Math.ceil((lo + hi) / 2);
          probe.textContent = `${words.slice(0, mid).join(" ")} …`;
          if (probe.scrollHeight <= maxHeight) lo = mid;
          else hi = mid - 1;
        }
        setFitWords(lo);
      }
      probe.remove();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
    // words derives from headline
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headline]);

  const cut = fitWords !== null && fitWords < words.length;
  const shownHeadline = cut ? `${words.slice(0, fitWords).join(" ")} …` : headline;
  const remainder = cut ? `… ${words.slice(fitWords).join(" ")}` : "";
  const body = h ? project.fullDescription : [remainder, lead.rest].filter(Boolean).join(" ");
  const labels = { more: t("projectDetail.readMore"), less: t("projectDetail.showLess") };

  return (
    <div>
      <Reveal>
        <Kicker>{h ? `${pad2(1)} · ${t("projectDetail.summary.idea")}` : t("projectDetail.sections.overview")}</Kicker>
        <p
          ref={headlineRef}
          title={cut ? headline : undefined}
          className="line-clamp-2 max-w-[48ch] pb-1.5 text-[clamp(1.3rem,2.15vw,2rem)] font-bold leading-[1.6] text-[var(--pd-text)]"
        >
          {shownHeadline}
        </p>
      </Reveal>

      {h && (
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {[
            { label: t("projectDetail.summary.built"), text: h.built },
            { label: t("projectDetail.summary.result"), text: h.result },
          ].map((c, i) => (
            <Reveal key={c.label} delay={0.08 * i}>
              <div className="relative border-t border-[var(--pd-line)] pt-6">
                <motion.span
                  aria-hidden="true"
                  className="absolute -top-px start-0 h-px bg-gradient-to-l from-[var(--pd-accent)] to-[var(--pd-accent-2)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: 72 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + 0.1 * i }}
                />
                <p className="mb-3 text-sm font-semibold text-[var(--pd-muted)]">
                  <span className="font-[Inter] text-[var(--pd-accent)]">{pad2(i + 2)}</span> · {c.label}
                </p>
                <p className="text-lg leading-[1.9] text-[var(--pd-text)]/90">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {body && (
        <Reveal delay={0.1} className={`max-w-[72ch] ${h ? "mt-12" : "mt-8"}`}>
          {h && <p className="mb-3 text-sm font-semibold text-[var(--pd-muted)]">{t("projectDetail.fullStory")}</p>}
          <ExpandableText text={body} label={labels} />
        </Reveal>
      )}
    </div>
  );
};

export default StoryOverview;
