import { ReactNode, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Kicker, Reveal } from "./motion";

// Same container as the site header, so every page lines up with the navbar.
export const CONTAINER = "mx-auto w-full max-w-[1400px] px-4 xl:px-0";
export const WHATSAPP_NUMBER = "905313345111";
const EASE = [0.22, 1, 0.36, 1] as const;

/** Height of the fixed site header, for sticky bars that sit right under it. */
export const useHeaderHeight = () => {
  const [height, setHeight] = useState(72);
  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      if (header) setHeight(header.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return height;
};

/** Ambient light and a faint fading grid, shared by every page hero. */
export const HeroAmbient = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden">
    <div className="absolute -top-48 end-[-8%] h-[560px] w-[560px] rounded-full bg-cyan-500/[0.16] blur-[130px]" />
    <div className="absolute top-40 start-[-12%] h-[460px] w-[460px] rounded-full bg-violet-500/[0.13] blur-[130px]" />
    <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]" />
  </div>
);

/** Page opener: kicker, large title (with optional gradient words), subtitle and extras. */
export const PageHero = ({
  kicker,
  title,
  highlight,
  subtitle,
  children,
}: {
  kicker: ReactNode;
  title: ReactNode;
  highlight?: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) => {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: reduce ? {} : { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };
  return (
    <section className="relative pt-32 md:pt-40">
      <HeroAmbient />
      <motion.div
        className={`${CONTAINER} relative`}
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      >
        <motion.div variants={item}>
          <Kicker>{kicker}</Kicker>
        </motion.div>
        <motion.h1
          variants={item}
          className="max-w-4xl text-[clamp(2.4rem,5.2vw,4.25rem)] font-extrabold leading-[1.15] text-[var(--pd-text)] [text-wrap:balance]"
        >
          {title} {highlight && <span className="pd-gradient-text">{highlight}</span>}
        </motion.h1>
        {subtitle && (
          <motion.p variants={item} className="mt-6 max-w-[62ch] text-lg leading-[1.9] text-[var(--pd-muted)]">
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div variants={item} className="mt-8">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

/** Closing call to action with the rotating gradient border. */
export const ContactCta = ({ title, text, message }: { title?: string; text?: string; message?: string }) => {
  const { t } = useTranslation();
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message ?? t("projectDetail.cta.title"))}`;
  return (
    <Reveal className="pt-24 md:pt-32">
      <section className="pd-cta relative overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 end-[-10%] h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 start-[-5%] h-72 w-72 rounded-full bg-violet-500/20 blur-[100px]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <Kicker>{t("projectDetail.cta.kicker")}</Kicker>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1.2] text-[var(--pd-text)] [text-wrap:balance]">
              {title ?? t("projectDetail.cta.title")}
            </h2>
            <p className="text-lg leading-[1.9] text-[var(--pd-muted)]">{text ?? t("pages.cta.text")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-emerald-500 px-7 text-[17px] font-bold text-white shadow-[0_14px_40px_-14px_rgba(16,185,129,0.8)] transition-transform hover:-translate-y-0.5 lg:flex-none"
            >
              <MessageCircle className="h-5 w-5" />
              {t("projectDetail.cta.whatsapp")}
            </a>
            <Link
              to="/contact"
              className="inline-flex h-14 flex-1 items-center justify-center whitespace-nowrap rounded-2xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-7 text-[17px] font-bold text-[var(--pd-text)] transition-colors hover:bg-[var(--pd-raise-2)] lg:flex-none"
            >
              {t("projectDetail.cta.quote")}
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
};
