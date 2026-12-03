import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Kicker, Reveal, pad2 } from "../../design/motion";

const CARD_KEYS = ["card1", "card2", "card3", "card4"];
const EASE = [0.22, 1, 0.36, 1] as const;

const Step = ({ cardKey, index }: { cardKey: string; index: number }) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLLIElement>(null);
  // A step lights up once it reaches the middle of the screen, and stays lit.
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduce = useReducedMotion();
  const highlights = t(`stackCards.cards.${cardKey}.highlights`, { returnObjects: true });

  return (
    <li ref={ref} className="relative ps-14 md:ps-20">
      {/* Node on the line */}
      <span
        aria-hidden="true"
        className={`absolute start-[13px] top-2 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 transition-all duration-500 md:start-[21px] ${
          reached ? "border-cyan-300 bg-[#0E1526] shadow-[0_0_0_6px_rgba(34,211,238,0.12),0_0_22px_rgba(34,211,238,0.6)]" : "border-[var(--pd-line-strong)] bg-[#0E1526]"
        }`}
      >
        <span className={`h-2 w-2 rounded-full transition-all duration-500 ${reached ? "scale-100 bg-cyan-300" : "scale-0 bg-transparent"}`} />
      </span>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="group flex flex-col gap-4 pb-14 md:pb-20"
      >
        <span className={`pd-num text-[3.25rem] md:text-[4.25rem] ${reached ? "is-active" : ""}`} aria-hidden="true">
          {pad2(index + 1)}
        </span>
        <h3 className="text-2xl font-extrabold leading-snug text-[var(--pd-text)] md:text-[1.75rem]">{t(`stackCards.cards.${cardKey}.title`)}</h3>
        <p className="max-w-[52ch] text-[17px] leading-[1.9] text-[var(--pd-muted)]">{t(`stackCards.cards.${cardKey}.description`)}</p>
        {Array.isArray(highlights) && (
          <div className="flex flex-wrap gap-2">
            {(highlights as string[]).map((h) => (
              <span key={h} className="rounded-full border border-[var(--pd-line)] bg-[var(--pd-raise)] px-3.5 py-1.5 text-sm text-[var(--pd-text)]/85">
                {h}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </li>
  );
};

/**
 * How we work: the intro stays in view on desktop while the steps scroll past
 * a line that fills with scroll progress. Replaces the old pinned stack cards,
 * so the page never stops scrolling here.
 */
const ProcessTimeline = () => {
  const { t, i18n } = useTranslation();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 xl:px-0">
        <div>
          <Reveal className="lg:sticky lg:top-36">
            <Kicker>{t("stackCards.badge")}</Kicker>
            <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-extrabold leading-[1.25] text-[var(--pd-text)] [text-wrap:balance]">
              {t("stackCards.title.part1")} <span className="pd-gradient-text">{t("stackCards.title.highlight")}</span>
              {t("stackCards.title.part2")}
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.9] text-[var(--pd-muted)]">{t("stackCards.subtitle")}</p>
            <div aria-hidden="true" className="mt-10 hidden h-40 w-40 rounded-full bg-gradient-to-tr from-cyan-500/25 to-violet-500/25 blur-3xl lg:block" />
          </Reveal>
        </div>

        <div className="relative">
          {/* Track and its scroll-linked fill */}
          <div aria-hidden="true" className="absolute bottom-16 start-6 top-3 w-px bg-[var(--pd-line-strong)] md:start-8" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-16 start-6 top-3 w-px origin-top bg-gradient-to-b from-cyan-300 via-sky-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.7)] md:start-8"
            style={{ scaleY: fill }}
          />
          <ol ref={listRef} className="relative" dir={i18n.dir()}>
            {CARD_KEYS.map((key, i) => (
              <Step key={key} cardKey={key} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
