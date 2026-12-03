import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Home, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO/SEO";
import { HeroAmbient } from "../components/design/PageShell";

const EASE = [0.22, 1, 0.36, 1] as const;

/** 404 page in the shared style: a large outlined number and two ways back. */
const NotFound = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const reduce = useReducedMotion();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div dir={i18n.dir()} className="pd relative flex min-h-screen items-center overflow-x-clip pb-20 pt-32">
      <SEO title={t("notFound.seo.title")} description={t("notFound.seo.description")} noIndex={true} url="/404" />
      <HeroAmbient />
      <motion.div
        className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-4 text-center"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="pd-num is-active text-[clamp(7rem,22vw,12rem)]" aria-hidden="true">
          404
        </span>
        <h1 className="mt-4 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold text-[var(--pd-text)]">{t("notFound.heading")}</h1>
        <p className="mt-4 max-w-[46ch] text-lg leading-[1.9] text-[var(--pd-muted)]">{t("notFound.message")}</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            to="/"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-6 font-bold text-white shadow-[0_12px_30px_-12px_rgba(34,211,238,0.8)] transition-transform hover:-translate-y-0.5"
          >
            <Home className="h-5 w-5" />
            {t("notFound.backToHome")}
            <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-6 font-bold text-[var(--pd-text)] transition-colors hover:bg-[var(--pd-raise-2)]"
          >
            <Search className="h-5 w-5 text-cyan-300" />
            {t("notFound.browseProjects")}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
