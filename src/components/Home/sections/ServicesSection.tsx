import { useState } from "react";
import { ArrowUpRight, Check, HeartHandshake } from "lucide-react";
import { useTranslation } from "react-i18next";
import CostCalculatorModal from "../../CostCalculatorModal";
import { soundEffects } from "../../../utils/soundEffects";
import { Reveal, SectionHeading, SwipeHint, pad2, trackSpotlight } from "../../design/motion";

interface Service {
  key: string;
  /** Project type id the cost calculator pre-selects. */
  projectType: string;
  price: string;
  sampleUrl: string;
  featured?: boolean;
  free?: boolean;
}

const SERVICES: Service[] = [
  { key: "service1", projectType: "personal", price: "$300", sampleUrl: "https://websitemy.com/" },
  { key: "service2", projectType: "ecommerce", price: "$500", sampleUrl: "https://camera-shop-teal.vercel.app/ar", featured: true },
  { key: "service3", projectType: "startup", price: "$1,000", sampleUrl: "https://www.comprevende.com" },
  { key: "service4", projectType: "branding", price: "$250", sampleUrl: "https://www.arabiaswim.com" },
];

// The free community initiative is not a priced service, so it gets its own band.
const COMMUNITY: Service = { key: "service5", projectType: "community", price: "$0", sampleUrl: "https://podcasts-nu.vercel.app/", free: true };

// Colour pools for the granite cards, so neighbours never match.
const POOLS: Array<[string, string]> = [
  ["rgba(34, 211, 238, 0.16)", "rgba(167, 139, 250, 0.12)"],
  ["rgba(34, 211, 238, 0.2)", "rgba(167, 139, 250, 0.2)"],
  ["rgba(167, 139, 250, 0.18)", "rgba(244, 114, 182, 0.1)"],
  ["rgba(52, 211, 153, 0.15)", "rgba(56, 189, 248, 0.12)"],
];

const ServiceCard = ({ service, index, onQuote }: { service: Service; index: number; onQuote: () => void }) => {
  const { t } = useTranslation();
  const k = `services.${service.key}`;
  const featured = !!service.featured;

  return (
    <article
      onPointerMove={featured ? undefined : trackSpotlight}
      style={featured ? undefined : { ["--g1" as string]: POOLS[index][0], ["--g2" as string]: POOLS[index][1] }}
      className={`group relative flex h-full flex-col gap-6 overflow-hidden rounded-[1.75rem] p-6 md:p-7 ${
        featured ? "pd-cta shadow-[0_30px_80px_-30px_rgba(34,211,238,0.45)]" : "pd-spot pd-granite"
      }`}
    >
      {featured && (
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 end-[-20%] h-56 w-56 rounded-full bg-cyan-500/25 blur-[80px]" />
      )}
      <div className="relative flex items-start justify-between gap-4">
        <span className={`pd-num text-[2.6rem] ${featured ? "is-active" : ""}`} aria-hidden="true">
          {pad2(index + 1)}
        </span>
        {featured && (
          <span className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-3 py-1 text-xs font-bold text-white shadow-[0_0_18px_rgba(34,211,238,0.45)]">
            {t(`${k}.badge`)}
          </span>
        )}
      </div>

      <div className="relative flex flex-col gap-2.5">
        <h3 className="text-xl font-extrabold leading-snug text-[var(--pd-text)]">{t(`${k}.title`)}</h3>
        <p className="text-[15px] leading-[1.85] text-[var(--pd-muted)]">{t(`${k}.description`)}</p>
      </div>

      <ul className="relative flex flex-col gap-2.5">
        {[1, 2, 3].map((n) => (
          <li key={n} className="flex items-start gap-2.5 text-sm text-[var(--pd-text)]/85">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {t(`${k}.feature${n}`)}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex flex-col gap-4 border-t border-[var(--pd-line)] pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-[var(--pd-muted)]">{service.free ? t("services.pricing.free") : t("services.pricing.from")}</span>
          <span dir="ltr" className="pd-gradient-text font-[Inter] text-[2rem] font-extrabold leading-none tracking-tight">
            {service.price}
          </span>
        </div>
        <button
          type="button"
          onClick={onQuote}
          className={`h-12 w-full rounded-xl text-[15px] font-bold transition-all ${
            featured
              ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-[0_12px_30px_-12px_rgba(34,211,238,0.8)] hover:-translate-y-0.5"
              : "border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] text-[var(--pd-text)] hover:border-cyan-400/60 hover:bg-cyan-400/10"
          }`}
        >
          {service.free ? t("services.cta.details") : t("services.cta.quote")}
        </button>
        <a
          href={service.sampleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[var(--pd-muted)] transition-colors hover:text-cyan-300"
        >
          {t("services.cta.viewSample")}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 rtl:-scale-x-100" />
        </a>
      </div>
    </article>
  );
};

/** Warm, full-width band for the free community initiative. */
const CommunityBand = ({ onDetails }: { onDetails: () => void }) => {
  const { t } = useTranslation();
  const k = `services.${COMMUNITY.key}`;
  return (
    <div className="relative mt-5 overflow-hidden rounded-[1.75rem] border border-emerald-300/20 bg-[linear-gradient(120deg,rgba(16,185,129,0.12),rgba(251,191,36,0.07)_55%,rgba(244,114,182,0.08))] p-6 md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 start-[-6%] h-56 w-56 rounded-full bg-emerald-400/20 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 end-[10%] h-56 w-56 rounded-full bg-amber-300/15 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background:repeating-linear-gradient(135deg,rgba(255,255,255,0.03)_0_1px,transparent_1px_14px)]" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex items-start gap-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/15 text-emerald-300 shadow-[0_0_30px_-6px_rgba(52,211,153,0.6)]">
            <HeartHandshake className="h-7 w-7" />
          </span>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-extrabold text-[var(--pd-text)] md:text-2xl">{t(`${k}.title`)}</h3>
              <span className="rounded-full border border-emerald-300/30 bg-emerald-400/15 px-3 py-0.5 text-xs font-bold text-emerald-300">
                {t("services.pricing.free")}
              </span>
            </div>
            <p className="max-w-[56ch] leading-[1.85] text-[var(--pd-muted)]">{t(`${k}.description`)}</p>
            <ul className="mt-1 flex flex-wrap gap-2">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-sm text-[var(--pd-text)]/90">
                  <Check className="h-3.5 w-3.5 text-emerald-300" strokeWidth={3} />
                  {t(`${k}.feature${n}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
          <button
            type="button"
            onClick={onDetails}
            className="h-12 rounded-xl bg-emerald-500 px-7 text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(16,185,129,0.8)] transition-transform hover:-translate-y-0.5"
          >
            {t("services.cta.details")}
          </button>
          <a
            href={COMMUNITY.sampleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[var(--pd-muted)] transition-colors hover:text-emerald-300"
          >
            {t("services.cta.viewSample")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </div>
  );
};

/**
 * The four paid services side by side for easy comparison, then the free
 * community initiative in its own band. On phones the cards become a
 * swipeable row; nothing hijacks the page scroll.
 */
const ServicesSection = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openQuoteModal = (projectType: string) => {
    soundEffects.playClick();
    setSelectedService(projectType);
    setIsModalOpen(true);
  };

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 xl:px-0">
        <SectionHeading
          kicker={t("services.badge")}
          title={
            <>
              {t("services.title")} <span className="pd-gradient-text">{t("services.highlight")}</span>
            </>
          }
          subtitle={t("services.subtitle")}
        />

        <div className="no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:auto-cols-[58%] md:mx-0 md:grid-flow-row md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 xl:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.key} delay={i * 0.06} className="snap-start">
              <ServiceCard service={service} index={i} onQuote={() => openQuoteModal(service.projectType)} />
            </Reveal>
          ))}
        </div>
        <SwipeHint>{t("home.swipeHint")}</SwipeHint>

        <Reveal delay={0.1}>
          <CommunityBand onDetails={() => openQuoteModal(COMMUNITY.projectType)} />
        </Reveal>
      </div>

      <CostCalculatorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} preSelectedService={selectedService} />
    </section>
  );
};

export default ServicesSection;
