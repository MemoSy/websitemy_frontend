import { useTranslation } from "react-i18next";
import { Facebook, Github, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Reveal, SectionHeading, SwipeHint, trackSpotlight } from "../design/motion";

interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  image: string;
  comment: string;
  language: "ar" | "en" | "tr";
  links: string[];
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Tariq Elouzeh",
    position: "Engineer at Apple",
    company: "Senior Software Automation",
    image: "/images/testimonials/tark.jpeg",
    comment:
      "محمود شاب مبدع ومستقبلو واعد بمجال التكنولوجيا. كنت سعيد جداً اني استضفتو بواحدة من حلقات 'مقابلة البرمجة' على قناتي باليوتيوب وابدع بالمقابلة بالرغم من سنه الصغير ونقص الخبرة بالمقابلات البرمجية.",
    language: "ar",
    links: ["https://www.linkedin.com/in/tariqelouzeh/", "https://www.instagram.com/tariqelouzeh", "https://www.youtube.com/@tariqelouzeh"],
  },
  {
    id: "2",
    name: "Emine Özkan",
    position: "İnsan Kaynakları Müdürü",
    company: "Hyper Company",
    image: "/images/testimonials/amina.jpeg",
    comment:
      "Mahmut, hayallerinin peşinden azimle koşan, vizyoner ve çalışkan bir genç. Onu ofisimizde ağırlama fırsatı buldum ve o gün heyecanını, gözlerindeki ışığı yakından gördüm. Kısa zamanda kendisini web tasarım ve yazılım alanında geliştirmesi çok etkileyici.",
    language: "tr",
    links: ["https://www.linkedin.com/in/emine-%C3%B6zkan16/"],
  },
  {
    id: "3",
    name: "JavaScript Mastery",
    position: "Adrian",
    company: "Founder @jsmastery.pro, GitHub Star",
    image: "/images/testimonials/java.jpeg",
    comment:
      "Keep building, keep sharing - big things start exactly like this. Cheering you on all the way, Mahmoud. You can achieve anything you put your mind to! 🙌",
    language: "en",
    links: [
      "https://www.linkedin.com/company/javascriptmastery/",
      "https://x.com/jsmasterypro",
      "https://github.com/adrianhajdin",
      "https://www.youtube.com/c/JavaScriptMastery",
    ],
  },
];

// The icon follows the link itself, so an Instagram link never shows a Twitter icon.
const NETWORKS: Array<[RegExp, typeof Github, string]> = [
  [/linkedin\.com/, Linkedin, "LinkedIn"],
  [/instagram\.com/, Instagram, "Instagram"],
  [/(x|twitter)\.com/, Twitter, "X"],
  [/youtube\.com/, Youtube, "YouTube"],
  [/github\.com/, Github, "GitHub"],
  [/facebook\.com/, Facebook, "Facebook"],
];

const TestimonialCard = ({ item }: { item: Testimonial }) => {
  const isRTL = item.language === "ar";
  return (
    <article onPointerMove={trackSpotlight} className="pd-spot group relative flex h-full flex-col gap-6 rounded-[1.75rem] p-7 md:p-8">
      <span aria-hidden="true" className="pd-gradient-text pointer-events-none absolute end-6 top-2 font-serif text-[6rem] leading-none opacity-40">
        ”
      </span>
      <p
        dir={isRTL ? "rtl" : "ltr"}
        className={`relative flex-1 text-[16px] leading-[1.95] text-[var(--pd-text)]/90 ${isRTL ? "text-right" : "text-left"}`}
      >
        {item.comment}
      </p>
      <div className="relative flex items-center gap-4 border-t border-[var(--pd-line)] pt-5" dir="ltr">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-cyan-400/40 ring-offset-2 ring-offset-[#141D33]"
        />
        <div className="min-w-0 flex-1 text-left">
          <h3 className="truncate text-base font-bold text-[var(--pd-text)]">{item.name}</h3>
          <p className="truncate text-sm text-[var(--pd-muted)]">{item.position}</p>
          <p className="truncate text-xs text-cyan-300/80">{item.company}</p>
        </div>
      </div>
      <div className="relative flex flex-wrap gap-2" dir="ltr">
        {item.links.map((url) => {
          const network = NETWORKS.find(([re]) => re.test(url));
          if (!network) return null;
          const [, Icon, label] = network;
          return (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} - ${label}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pd-line)] bg-[var(--pd-raise)] text-[var(--pd-muted)] transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </article>
  );
};

/** Words from programming educators and engineers: all visible at once, swipeable on phones. */
const TestimonialsSection = () => {
  const { t } = useTranslation();
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 xl:px-0">
        <SectionHeading
          kicker={t("testimonials.badge")}
          title={
            <>
              {t("testimonials.title.part1")} <span className="pd-gradient-text">{t("testimonials.title.highlight")}</span>
            </>
          }
          subtitle={t("testimonials.subtitle")}
        />
        <div className="no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 sm:auto-cols-[55%] lg:mx-0 lg:grid-flow-row lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} className="snap-start">
              <TestimonialCard item={item} />
            </Reveal>
          ))}
        </div>
        <SwipeHint hideFrom="lg">{t("home.swipeHint")}</SwipeHint>
      </div>
    </section>
  );
};

export default TestimonialsSection;
