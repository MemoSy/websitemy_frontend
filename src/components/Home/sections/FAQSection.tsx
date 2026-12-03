import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Kicker, Reveal, pad2 } from "../../design/motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const WHATSAPP_NUMBER = "905313345111";

/** Bulleted list where each item may start with a bold label. */
const Bullets = ({ items }: { items: Array<{ label?: string; text: string }> }) => (
  <ul className="flex flex-col gap-2.5">
    {items.map((item) => (
      <li key={`${item.label ?? ""}${item.text}`} className="flex gap-3">
        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden="true" />
        <span>
          {item.label && <strong className="font-semibold text-[var(--pd-text)]">{item.label} </strong>}
          {item.text}
        </span>
      </li>
    ))}
  </ul>
);

const FAQSection = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState<number | null>(null);
  const q = (path: string) => t(`faq.questions.${path}`);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("faq.cta.title"))}`;

  const faqs: Array<{ question: string; answer: ReactNode }> = [
    {
      question: q("q1.question"),
      answer: (
        <>
          <p>{q("q1.intro")}</p>
          <Bullets
            items={["simple", "medium", "smallStore", "largeStore", "webapp"].map((k) => ({
              label: q(`q1.pricing.${k}`),
              text: q(`q1.pricing.${k}Price`),
            }))}
          />
          <p>{q("q1.conclusion")}</p>
        </>
      ),
    },
    {
      question: q("q2.question"),
      answer: (
        <>
          <p>{q("q2.intro")}</p>
          <Bullets
            items={["simple", "medium", "store", "webapp"].map((k) => ({
              label: q(`q2.timeline.${k}`),
              text: q(`q2.timeline.${k}Time`),
            }))}
          />
          <p>{q("q2.conclusion")}</p>
        </>
      ),
    },
    {
      question: q("q4.question"),
      answer: (
        <>
          <p>
            <strong className="font-semibold text-cyan-300">{q("q4.intro")}</strong> {q("q4.introText")}
          </p>
          <Bullets items={["f1", "f2", "f3", "f4"].map((k) => ({ text: q(`q4.features.${k}`) }))} />
          <p className="font-semibold text-[var(--pd-text)]">{q("q4.trainingTitle")}</p>
          <Bullets items={["t1", "t2", "t3"].map((k) => ({ text: q(`q4.training.${k}`) }))} />
        </>
      ),
    },
    {
      question: q("q5.question"),
      answer: (
        <>
          <p className="font-semibold text-cyan-300">{q("q5.intro")}</p>
          <Bullets
            items={["s1", "s2", "s3"].map((k) => ({
              label: q(`q5.support.${k}Title`),
              text: q(`q5.support.${k}Text`),
            }))}
          />
          <p className="font-semibold text-[var(--pd-text)]">{q("q5.channelsTitle")}</p>
          <Bullets items={["c1", "c2", "c3"].map((k) => ({ text: q(`q5.channels.${k}`) }))} />
        </>
      ),
    },
  ];

  return (
    <section id="faq" className="pd-band pd-band--lines relative py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 xl:px-0">
        {/* Heading and contact box; stays in view on desktop while the questions scroll */}
        <div>
          <div className="flex flex-col gap-10 lg:sticky lg:top-36">
            <Reveal>
              <Kicker>{t("faq.badge")}</Kicker>
              <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-extrabold leading-[1.25] text-[var(--pd-text)] [text-wrap:balance]">
                {t("faq.title.part1")} <span className="pd-gradient-text">{t("faq.title.highlight")}</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.9] text-[var(--pd-muted)]">{t("faq.subtitle")}</p>
            </Reveal>

            <Reveal delay={0.1} className="hidden lg:block">
              <ContactBox whatsappUrl={whatsappUrl} />
            </Reveal>
          </div>
        </div>

        <div>
          <ol className="border-b border-[var(--pd-line)]" dir={i18n.dir()}>
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={faq.question} delay={i * 0.05} className="group border-t border-[var(--pd-line)]">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-5 py-6 text-start md:gap-7"
                    >
                      <span className={`pd-num w-12 shrink-0 text-[2.2rem] md:w-14 md:text-[2.6rem] ${isOpen ? "is-active" : ""}`} aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <span className="flex-1 text-lg font-bold leading-snug text-[var(--pd-text)] md:text-xl">{faq.question}</span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen ? "rotate-45 border-cyan-300 text-cyan-300" : "border-[var(--pd-line-strong)] text-[var(--pd-muted)]"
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
                          <div className="flex flex-col gap-4 pb-7 text-[16px] leading-[1.9] text-[var(--pd-muted)] md:ps-[5.25rem]">{faq.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                </Reveal>
              );
            })}
          </ol>

          <Reveal className="mt-10 lg:hidden">
            <ContactBox whatsappUrl={whatsappUrl} />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const ContactBox = ({ whatsappUrl }: { whatsappUrl: string }) => {
  const { t } = useTranslation();
  return (
    <div className="pd-cta relative overflow-hidden rounded-[1.75rem] p-7 md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 end-[-10%] h-48 w-48 rounded-full bg-cyan-500/20 blur-[80px]" />
      <div className="relative flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-extrabold text-[var(--pd-text)]">{t("faq.cta.title")}</h3>
          <p className="leading-[1.85] text-[var(--pd-muted)]">{t("faq.cta.subtitle")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-5 font-bold text-white shadow-[0_12px_30px_-12px_rgba(16,185,129,0.8)] transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-5 w-5" />
            {t("faq.cta.whatsapp")}
          </a>
          <Link
            to="/contact"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-5 font-bold text-[var(--pd-text)] transition-colors hover:bg-[var(--pd-raise-2)]"
          >
            <Phone className="h-5 w-5" />
            {t("faq.cta.call")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
