import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { getProjects } from "../data/projects";
import { Review } from "../types";
import ReviewSystem from "../components/UI/ReviewSystem";
import SEO from "../components/SEO/SEO";
import ProjectStructuredData from "../components/SEO/ProjectStructuredData";
import { trackProjectView } from "../components/Analytics/GoogleAnalytics";
import HeroGallery from "../components/ProjectDetail/HeroGallery";
import TechMarquee from "../components/ProjectDetail/TechMarquee";
import StoryOverview from "../components/ProjectDetail/StoryOverview";
import FeatureShowcase from "../components/ProjectDetail/FeatureShowcase";
import ChallengeList from "../components/ProjectDetail/ChallengeList";
import SectionNav from "../components/ProjectDetail/SectionNav";
import { Kicker, Reveal, SectionHeading, TiltFrame, pad2 } from "../components/ProjectDetail/parts";

const WHATSAPP_NUMBER = "905313345111";
// Same container as the site header, so content lines up with the navbar.
const CONTAINER = "mx-auto w-full max-w-[1400px] px-4 xl:px-0";
const EASE = [0.22, 1, 0.36, 1] as const;

/** "نُمو — منصة تعليمية" → name "نُمو", tagline "منصة تعليمية". */
const splitTitle = (title: string) => {
  const match = title.match(/^(.+?)\s+[—–]\s+(.+)$/);
  return match ? { name: match[1], tagline: match[2] } : { name: title, tagline: "" };
};

const TECH_ICONS: Array<[RegExp, string]> = [
  [/next/i, "/images/nextjs.svg"],
  [/nest/i, "/images/nestjs.svg"],
  [/react/i, "/images/reactjs.svg"],
  [/mongo/i, "/images/mongodb.svg"],
  [/typescript/i, "/images/typescript.svg"],
  [/tailwind/i, "/images/tailwind.svg"],
  [/node/i, "/images/nodejs.svg"],
];

const ProjectDetail = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const reduce = useReducedMotion();
  const { id } = useParams<{ id: string }>();

  const [projects, setProjects] = useState(getProjects());
  const project = projects.find((p) => p.id === id);
  const [projectReviews, setProjectReviews] = useState<Review[]>(project?.reviews || []);
  const [headerHeight, setHeaderHeight] = useState(72);
  const [activeSection, setActiveSection] = useState("overview");
  const [showBar, setShowBar] = useState(false);
  const heroCtaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProjects(getProjects());
  }, [i18n.language]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (project) trackProjectView(project.id, project.title);
  }, [project]);

  // The site header is fixed; the section bar sticks right under it.
  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      if (header) setHeaderHeight(header.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-project-bar", showBar);
    return () => document.body.classList.remove("has-project-bar");
  }, [showBar]);

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const others = projects.filter((p) => p.id !== project.id);
    const sameCategory = others.filter((p) => p.category === project.category);
    const rest = others.filter((p) => p.category !== project.category);
    return [...sameCategory, ...rest].slice(0, 3);
  }, [projects, project]);

  const hasChallenges = !!project && (project.challengeDetails?.length || project.challenges.length) > 0;
  const hasFeatures = !!project && (project.featureGroups?.length || project.features.length) > 0;

  const sections = useMemo(
    () =>
      [
        { id: "overview", label: t("projectDetail.nav.overview"), show: true },
        { id: "video", label: t("projectDetail.nav.video"), show: !!project?.youtubeVideo },
        { id: "features", label: t("projectDetail.nav.features"), show: hasFeatures },
        { id: "challenges", label: t("projectDetail.nav.challenges"), show: hasChallenges },
        { id: "tech", label: t("projectDetail.nav.tech"), show: (project?.technologies.length ?? 0) > 0 },
        { id: "reviews", label: t("projectDetail.nav.reviews"), show: true },
      ].filter((s) => s.show),
    [t, project?.youtubeVideo, project?.technologies.length, hasFeatures, hasChallenges]
  );

  // Highlight the section currently under the sticky bar. Six rect reads per
  // scroll event is cheap, and React skips re-rendering when the id is unchanged.
  useEffect(() => {
    const onScroll = () => {
      const line = headerHeight + 120;
      let current = sections[0]?.id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      if (current) setActiveSection(current);
      // Mobile action bar appears once the hero buttons are above the viewport.
      // (Checked on scroll rather than with an observer, which misses fast jumps
      // from below the fold straight past the buttons.)
      const cta = heroCtaRef.current;
      if (cta) setShowBar(cta.getBoundingClientRect().bottom < 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections, headerHeight]);

  if (!project) {
    return (
      <div className="pd flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">{t("projectDetail.notFound")}</h2>
          <Link to="/" className="text-cyan-400 transition-colors hover:text-cyan-300">
            {t("projectDetail.backToHome")}
          </Link>
        </div>
      </div>
    );
  }

  const averageRating =
    projectReviews.length > 0
      ? projectReviews.reduce((sum, review) => sum + review.rating, 0) / projectReviews.length
      : project.rating ?? 0;

  const projectSEO = {
    title: `${project.title} ${t("projectDetail.seo.titleSuffix")}`,
    description: `${project.description}${project.duration ? ` ${t("projectDetail.seo.descriptionDuration")} ${project.duration}.` : ""}${averageRating > 0 ? ` ${t("projectDetail.seo.descriptionRating")} ${averageRating.toFixed(1)}/5` : ""}`,
    keywords: `${project.title}, ${project.technologies.join(", ")}, ${t("projectDetail.seo.descriptionPrefix")}, ${project.category}`,
    url: `/project/${project.id}`,
  };

  const { name, tagline } = splitTitle(project.title);
  const categoryLabel = t(`projectTabs.categories.${project.category}.title`, { defaultValue: project.category });
  const isLive = !!project.liveUrl && !project.liveUrlIsPlaceholder;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("projectDetail.whatsappMessage", { name }))}`;
  const githubUrl = project.githubUrl && /^https?:\/\//.test(project.githubUrl) ? project.githubUrl : undefined;
  const LinkArrow = isRTL ? ChevronLeft : ChevronRight;

  const slides = [
    { src: project.image, alt: project.imageAlt || project.title },
    ...(project.gallery ?? []).filter((g) => g.src !== project.image),
  ].filter((s) => !!s.src);

  const facts = (
    project.facts ??
    [
      project.duration ? { label: t("projectDetail.facts.duration"), value: project.duration } : null,
      { label: t("projectDetail.facts.category"), value: categoryLabel },
      { label: t("projectDetail.facts.technologies"), value: t("projectDetail.facts.techCount", { count: project.technologies.length }) },
      averageRating > 0 ? { label: t("projectDetail.facts.rating"), value: `${averageRating.toFixed(1)} / 5` } : null,
    ].filter((f): f is { label: string; value: string } => !!f)
  ).slice(0, 4);

  const infoRows = [
    project.duration ? { label: t("projectDetail.facts.duration"), value: project.duration } : null,
    { label: t("projectDetail.facts.category"), value: categoryLabel },
    project.delivery ? { label: t("projectDetail.facts.delivery"), value: project.delivery } : null,
  ].filter((r): r is { label: string; value: string } => !!r);

  const techIcons = project.technologies
    .map((tech) => ({ tech, icon: TECH_ICONS.find(([re]) => re.test(tech))?.[1] }))
    .filter((x): x is { tech: string; icon: string } => !!x.icon)
    .slice(0, 5);

  const sectionStyle = { scrollMarginTop: headerHeight + 64 };

  const PrimaryButton = ({ className = "" }: { className?: string }) =>
    project.liveUrl ? (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-6 font-semibold text-white shadow-[0_12px_32px_-12px_rgba(34,211,238,0.7)] transition-transform hover:-translate-y-0.5 ${className}`}
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" aria-hidden="true" />
        <ExternalLink className="relative h-5 w-5" />
        <span className="relative">{project.liveUrlLabel || t("projectDetail.visit")}</span>
      </a>
    ) : null;

  const SimilarButton = ({ className = "", short = false }: { className?: string; short?: boolean }) => (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-6 font-semibold text-[var(--pd-text)] transition-colors hover:border-emerald-400/50 hover:bg-[var(--pd-raise-2)] ${className}`}
    >
      <MessageCircle className="h-5 w-5 text-emerald-400" />
      {short ? t("projectDetail.similarShort") : t("projectDetail.similar")}
    </a>
  );

  const heroItem = {
    hidden: reduce ? {} : { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <>
      <SEO {...projectSEO} />
      <ProjectStructuredData project={project} averageRating={averageRating} reviewCount={projectReviews.length} />

      <div dir={i18n.dir()} className="pd relative min-h-screen overflow-x-clip pb-28 lg:pb-24">
        {/* Ambient light and a faint grid behind the hero. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1000px] overflow-hidden">
          <div className="absolute -top-48 end-[-8%] h-[560px] w-[560px] rounded-full bg-cyan-500/[0.16] blur-[130px]" />
          <div className="absolute top-40 start-[-12%] h-[460px] w-[460px] rounded-full bg-violet-500/[0.13] blur-[130px]" />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]" />
        </div>

        {/* ---------- Hero ---------- */}
        <div className={`${CONTAINER} relative pt-28 md:pt-36`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] xl:gap-20">
            <motion.div
              className="order-2 flex min-w-0 flex-col gap-7 lg:order-1"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              <motion.nav variants={heroItem} aria-label="breadcrumb" className="flex items-center gap-1.5 text-sm text-[var(--pd-muted)]">
                <Link to="/projects" className="transition-colors hover:text-[var(--pd-text)]">
                  {t("projectDetail.works")}
                </Link>
                <LinkArrow className="h-4 w-4 text-[var(--pd-subtle)]" />
                <span className="truncate text-[var(--pd-text)]/80">{categoryLabel}</span>
              </motion.nav>

              <motion.div variants={heroItem} className="flex flex-col gap-4">
                {isLive && (
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 text-sm font-medium text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {t("projectDetail.live")}
                  </span>
                )}
                <h1 className="text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[1.1] text-[var(--pd-text)] [text-wrap:balance]">{name}</h1>
                {tagline && <p className="pd-gradient-text text-[clamp(1.25rem,2.2vw,1.85rem)] font-bold leading-snug">{tagline}</p>}
              </motion.div>

              <motion.p variants={heroItem} className="max-w-[58ch] text-[17px] leading-[1.95] text-[var(--pd-muted)]">
                {project.description}
              </motion.p>

              {facts.length > 0 && (
                <motion.dl
                  variants={heroItem}
                  className={`grid grid-cols-2 gap-2.5 ${facts.length >= 4 ? "sm:grid-cols-4 lg:grid-cols-2 2xl:grid-cols-4" : facts.length === 3 ? "sm:grid-cols-3" : ""}`}
                >
                  {facts.map((fact, i) => (
                    <div
                      key={fact.label}
                      className={`flex min-w-0 flex-col gap-1 rounded-2xl border border-[var(--pd-line)] bg-[var(--pd-raise)] px-4 py-3.5 ${
                        facts.length % 2 === 1 && i === facts.length - 1 ? "col-span-2 sm:col-span-1" : ""
                      }`}
                    >
                      <dt className="truncate text-xs text-[var(--pd-muted)]">{fact.label}</dt>
                      <dd className="truncate text-[15px] font-bold text-[var(--pd-text)]" title={fact.value}>
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              )}

              <motion.div variants={heroItem} ref={heroCtaRef} className="flex flex-wrap gap-3 pt-1">
                <PrimaryButton className="flex-1 sm:flex-none" />
                <SimilarButton className="flex-1 sm:flex-none" />
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("projectDetail.sourceCode")}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] hover:bg-[var(--pd-raise-2)]"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative order-1 min-w-0 lg:order-2"
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500/25 via-transparent to-violet-500/25 blur-3xl" />
              <TiltFrame className="relative">
                <HeroGallery slides={slides} />
              </TiltFrame>
            </motion.div>
          </div>
        </div>

        {/* Direct child of the page wrapper: a sticky element only sticks within its parent's height. */}
        <SectionNav
          className="mt-16 md:mt-24"
          sections={sections}
          active={activeSection}
          top={headerHeight}
          label={t("projectDetail.nav.label")}
          isRTL={isRTL}
        />

        <div className={CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 xl:gap-24">
            <main className="min-w-0">
              {/* ---------- Overview ---------- */}
              <section id="overview" style={sectionStyle} className="pt-20 md:pt-28">
                <StoryOverview project={project} />

                {project.objectives.length > 0 && (
                  <div className="mt-20 md:mt-24">
                    <Reveal>
                      <Kicker>{t("projectDetail.sections.objectives")}</Kicker>
                      <h3 className="mb-10 text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold text-[var(--pd-text)]">{t("projectDetail.goalsTitle")}</h3>
                    </Reveal>
                    <ol className="grid grid-cols-1 gap-x-12 sm:grid-cols-2">
                      {project.objectives.map((objective, i) => (
                        <Reveal as="li" key={objective} delay={(i % 2) * 0.08} className="group flex h-full gap-5 border-t border-[var(--pd-line)] py-7">
                            <span className="pd-num w-14 shrink-0 text-[2.6rem]" aria-hidden="true">
                              {pad2(i + 1)}
                            </span>
                            <p className="pt-1 text-[17px] leading-[1.85] text-[var(--pd-text)]/90">{objective}</p>
                        </Reveal>
                      ))}
                    </ol>
                  </div>
                )}
              </section>

              {/* ---------- Video ---------- */}
              {project.youtubeVideo && (
                <section id="video" style={sectionStyle} className="pt-24 md:pt-32">
                  <SectionHeading kicker={t("projectDetail.nav.video")} title={t("projectDetail.headings.video", { name })} />
                  <Reveal>
                    <div className="relative aspect-video w-full max-w-full overflow-hidden rounded-3xl border border-[var(--pd-line)] bg-black shadow-[0_30px_80px_-30px_rgba(34,211,238,0.35)]">
                      <iframe
                        className="absolute inset-0 h-full w-full"
                        src={project.youtubeVideo}
                        title={project.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </Reveal>
                </section>
              )}

              {/* ---------- Features ---------- */}
              {hasFeatures && (
                <section id="features" style={sectionStyle} className="pd-band pd-band--mesh mt-24 py-20 md:mt-32 md:py-28">
                  <SectionHeading kicker={t("projectDetail.nav.features")} title={t("projectDetail.headings.features")} />
                  <FeatureShowcase project={project} />
                </section>
              )}

              {/* ---------- Challenges ---------- */}
              {hasChallenges && (
                <section id="challenges" style={sectionStyle} className="pt-24 md:pt-32">
                  <SectionHeading
                    kicker={t("projectDetail.nav.challenges")}
                    title={project.challengeDetails?.length ? t("projectDetail.headings.challengesSolved") : t("projectDetail.headings.challenges")}
                  />
                  <ChallengeList project={project} />
                </section>
              )}

              {/* ---------- Technologies ---------- */}
              {project.technologies.length > 0 && (
                <section id="tech" style={sectionStyle} className="pd-band pd-band--dots mt-24 py-20 md:mt-32 md:py-28">
                  <SectionHeading kicker={t("projectDetail.nav.tech")} title={t("projectDetail.headings.tech")} />
                  <Reveal>
                    <TechMarquee items={project.technologies} />
                  </Reveal>
                </section>
              )}

              {/* ---------- Reviews ---------- */}
              <section id="reviews" style={sectionStyle} className="pt-24 md:pt-32">
                <SectionHeading kicker={t("projectDetail.nav.reviews")} title={t("projectDetail.headings.reviews")} />
                <Reveal>
                  <ReviewSystem onReviewsChange={setProjectReviews} projectId={project.id} />
                </Reveal>
              </section>
            </main>

            {/* ---------- Desktop side card ---------- */}
            <aside className="hidden lg:block">
              <div
                className="pd-glass sticky flex flex-col gap-6 rounded-3xl p-7"
                style={{ top: headerHeight + 88, marginTop: 112 }}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-[var(--pd-text)]">{t("projectDetail.info")}</h2>
                  {isLive && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {t("projectDetail.live")}
                    </span>
                  )}
                </div>
                <dl className="flex flex-col">
                  {infoRows.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 border-t border-[var(--pd-line)] py-3.5 text-sm first:border-t-0 first:pt-0">
                      <dt className="shrink-0 text-[var(--pd-muted)]">{row.label}</dt>
                      <dd className="text-end font-semibold leading-relaxed text-[var(--pd-text)]">{row.value}</dd>
                    </div>
                  ))}
                  {project.status && (
                    <div className="border-t border-[var(--pd-line)] pt-3.5 text-sm">
                      <dt className="mb-1 text-[var(--pd-muted)]">{t("projectDetail.facts.status")}</dt>
                      <dd className="font-semibold leading-relaxed text-[var(--pd-text)]">{project.status}</dd>
                    </div>
                  )}
                </dl>
                {techIcons.length > 0 && (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-black/20 px-4 py-3">
                    <span className="text-sm text-[var(--pd-muted)]">{t("projectDetail.facts.technologies")}</span>
                    <div className="flex -space-x-2 rtl:space-x-reverse" dir="ltr">
                      {techIcons.map(({ tech, icon }) => (
                        <span key={tech} title={tech} className="flex h-8 w-8 items-center justify-center rounded-full bg-white p-1.5 ring-2 ring-[var(--pd-bg-solid-2)]">
                          <img src={icon} alt={tech} className="h-full w-full object-contain" />
                        </span>
                      ))}
                      {project.technologies.length > techIcons.length && (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pd-bg-solid-2)] font-[Inter] text-[11px] font-bold text-[var(--pd-muted)] ring-2 ring-[var(--pd-bg-solid-2)]">
                          +{project.technologies.length - techIcons.length}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-3">
                  <PrimaryButton className="w-full" />
                  <SimilarButton className="w-full" />
                </div>
              </div>
            </aside>
          </div>

          {/* ---------- Related projects ---------- */}
          {relatedProjects.length > 0 && (
            <section className="pd-band pd-band--lines mt-24 py-20 md:mt-32 md:py-28">
              <SectionHeading
                kicker={t("projectDetail.sections.related")}
                title={t("projectDetail.headings.related")}
                aside={
                  <Link to="/projects" className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-[var(--pd-text)]">
                    {t("projectDetail.allWorks")}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pd-line-strong)] transition-colors group-hover:border-[var(--pd-accent)]">
                      <LinkArrow className="h-4 w-4" />
                    </span>
                  </Link>
                }
              />
              <div className="no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-5 overflow-x-auto px-4 sm:auto-cols-[46%] md:mx-0 md:grid-flow-row md:grid-cols-3 md:overflow-visible md:px-0">
                {relatedProjects.map((p, i) => {
                  const rel = splitTitle(p.title);
                  return (
                    <Reveal key={p.id} delay={i * 0.08} className="snap-start">
                      <Link
                        to={`/project/${p.id}`}
                        className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--pd-line)] bg-[var(--pd-bg-solid-2)] sm:aspect-[4/4.4]"
                      >
                        <img
                          src={p.image}
                          alt={p.imageAlt || p.title}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1526] via-[#0E1526]/55 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                          <div className="flex min-w-0 flex-col gap-1.5">
                            <span className="text-xs font-semibold text-[var(--pd-accent)]">
                              {t(`projectTabs.categories.${p.category}.title`, { defaultValue: p.category })}
                            </span>
                            <h3 className="text-xl font-extrabold leading-snug text-white [text-wrap:balance]">{rel.name}</h3>
                            {rel.tagline && <p className="line-clamp-1 text-sm text-white/70">{rel.tagline}</p>}
                          </div>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0E1526] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
                            <ArrowUpRight className={`h-5 w-5 ${isRTL ? "-scale-x-100" : ""}`} />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          )}

          {/* ---------- Contact band ---------- */}
          <Reveal className="pt-24 md:pt-32">
            <section className="pd-cta relative overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute -top-32 end-[-10%] h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 start-[-5%] h-72 w-72 rounded-full bg-violet-500/20 blur-[100px]" />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex max-w-2xl flex-col gap-4">
                  <Kicker>{t("projectDetail.cta.kicker")}</Kicker>
                  <h2 className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1.2] text-[var(--pd-text)] [text-wrap:balance]">
                    {t("projectDetail.cta.title")}
                  </h2>
                  <p className="text-lg leading-[1.9] text-[var(--pd-muted)]">{t("projectDetail.cta.text", { name })}</p>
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
        </div>
      </div>

      {/* ---------- Mobile action bar ---------- */}
      <div
        className={`pd fixed inset-x-0 bottom-0 z-40 border-t border-[var(--pd-line)] !bg-[#0E1526]/90 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 lg:hidden ${
          showBar ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        dir={i18n.dir()}
        aria-hidden={!showBar}
      >
        <div className="mx-auto flex max-w-xl gap-2">
          {project.liveUrl ? <PrimaryButton className="flex-1 !px-3" /> : null}
          <SimilarButton className="flex-1 !px-3" short />
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;
