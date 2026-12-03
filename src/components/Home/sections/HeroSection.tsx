import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { TiltFrame } from "../../design/motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calculator,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Sparkles,
  Star,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import CostCalculatorModal from "../../CostCalculatorModal";
import { clientTestimonials } from "../../../data/clientTestimonials";
import { getProjects } from "../../../data/projects";
import { soundEffects } from "../../../utils/soundEffects";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
}

const AnimatedCounter = ({ end, suffix = "" }: AnimatedCounterProps) => {
  // Start at the real value so crawlers, previews and anyone who never scrolls
  // here see the true number; the count-up only runs once the stat is on screen.
  const [count, setCount] = useState(end);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.navigator.webdriver;

    if (reduceMotion) {
      setCount(end);
      return;
    }

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      setCount(0);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 900, 1);
        setCount(Math.round((1 - Math.pow(1 - progress, 3)) * end));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    });

    if (counterRef.current) observer.observe(counterRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span ref={counterRef} dir="ltr" className="inline-flex tabular-nums">
      {count}
      {suffix && <span className="text-[var(--pd-accent)]">{suffix}</span>}
    </span>
  );
};

const BusinessStatsBar = () => {
  const { t } = useTranslation();
  const stats = [
    // Counted from the portfolio, so it stays right as projects are added.
    { value: getProjects().length, suffix: "+", label: t("hero.stats.projectsLabel") },
    { value: 8, label: t("hero.stats.clientsLabel") },
    { value: 5, label: t("hero.stats.openSourceLabel") },
  ];

  return (
    <div className="pd-glass w-full rounded-3xl px-3 py-5 sm:px-6 sm:py-7">
      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-white/10 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="flex min-w-0 flex-col items-center px-2 sm:px-4">
            <span className="font-[Inter] text-[30px] font-extrabold leading-none tracking-tight text-[var(--pd-text)] sm:text-[38px]">
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
            </span>
            <span className="mt-2.5 text-[11px] font-medium leading-snug text-[var(--pd-muted)] sm:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const testimonialPlaceholderImages = [
  "/images/co/lll.webp",
  "/images/co/bb.webp",
  "/images/co/mm.jpg",
  "/images/co/ss.webp",
  "/images/co/kk.webp",
  "/images/co/nn.jpg",
];

const TestimonialSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = clientTestimonials.length;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const paginate = (step: number) => {
    setActiveIndex((current) => (current + step + total) % total);
  };

  const offsetFor = (index: number) => {
    let offset = index - activeIndex;
    const midpoint = Math.floor(total / 2);
    if (offset > midpoint) offset -= total;
    if (offset < -midpoint) offset += total;
    return offset;
  };

  return (
    <div className="relative mx-auto w-full max-w-[790px]" dir="rtl">
      {/* ملصق أعلى اليسار: شهادات العملاء مع السهم الملتف */}
      <div
        className="pointer-events-none absolute left-[-62px] top-[10px] z-20 hidden 2xl:flex items-start gap-1 select-none text-[#62C7FF]"
        style={{
          transform: "rotate(-5deg)",
          filter: "drop-shadow(0 0 6px rgba(0, 217, 255, 0.35))",
          fontFamily: "'Aref Ruqaa Ink', cursive",
          direction: "ltr",
        }}
      >
        <div className="text-center text-[20px] font-bold leading-[1.3] tracking-wide" dir="rtl">
          شهادات
          <br />
          العملاء
        </div>
        <svg
          width="48"
          height="64"
          viewBox="0 0 48 64"
          fill="none"
          className="shrink-0 -mt-1"
          aria-hidden="true"
        >
          <path
            d="M 4 32 C 12 16, 20 5, 29 7 C 36 9, 36 21, 28 25 C 20 28, 18 16, 26 14 C 33 13, 38 24, 43 52"
            stroke="#62C7FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 33 46 L 43 54 L 47 41"
            stroke="#62C7FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ملصق أسفل اليمين: آراء عملائنا في قصص نجاحنا مع السهم المقوس الصاعد */}
      <div
        className="pointer-events-none absolute -bottom-[22px] right-[30px] z-20 hidden 2xl:flex items-end gap-2.5 text-[#62C7FF] select-none"
        style={{
          transform: "rotate(3deg)",
          filter: "drop-shadow(0 0 6px rgba(0, 217, 255, 0.35))",
          fontFamily: "'Aref Ruqaa Ink', cursive",
          direction: "ltr",
        }}
      >
        <svg
          width="48"
          height="68"
          viewBox="0 0 48 68"
          fill="none"
          className="shrink-0 mb-3"
          aria-hidden="true"
        >
          <path
            d="M 44 64 C 28 52, 16 34, 10 10"
            stroke="#62C7FF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 8 26 L 10 9 L 26 15"
            stroke="#62C7FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="text-center text-[20px] font-bold leading-[1.35] tracking-wide" dir="rtl">
          آراء عملائنا
          <br />
          في قصص نجاحنا
        </div>
      </div>

      <motion.div
        className="relative -mx-5 h-[440px] w-[calc(100%+2.5rem)] touch-pan-y overflow-hidden [perspective:1200px] sm:h-[540px] lg:h-[580px]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        dragMomentum={false}
        onDragEnd={(_, info) => {
          if (info.offset.x < -45 || info.velocity.x < -450) paginate(1);
          if (info.offset.x > 45 || info.velocity.x > 450) paginate(-1);
        }}
        aria-roledescription="carousel"
        aria-label="شهادات العملاء"
      >

        {clientTestimonials.map((testimonial, index) => {
          const offset = offsetFor(index);
          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          const imageSrc = testimonial.image || testimonialPlaceholderImages[index % testimonialPlaceholderImages.length];
          return (
            <motion.article
              key={testimonial.id}
              initial={false}
              animate={{
                x: `${offset * 54}%`,
                y: isActive ? 0 : 8,
                scale: isActive ? 1 : 0.86,
                rotate: isActive ? -1.1 : 0,
                rotateY: isActive ? 0 : offset * 42,
                opacity: isActive ? 1 : isVisible ? 0.76 : 0,
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-x-0 top-[34px] sm:top-[38px] z-10 mx-auto ${isActive ? "w-[88%] max-w-[420px] sm:w-[84%] sm:max-w-[620px] rounded-[31px] border border-white/[0.14] bg-white/[0.05] p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6),0_0_40px_-8px_rgba(34,211,238,.25)] backdrop-blur-xl sm:p-[22px]" : "w-[94%] max-w-[740px] p-0"}`}
              style={{
                zIndex: isActive ? 10 : isVisible ? 5 : 0,
                pointerEvents: isActive ? "auto" : "none",
                transformOrigin: offset < 0 ? "right center" : offset > 0 ? "left center" : "center center",
                transformStyle: "preserve-3d",
              }}
              aria-hidden={!isActive}
            >
              <div
                className={`relative overflow-hidden ${
                  isActive
                    ? "min-h-[340px] rounded-[24px] border border-white/10 bg-[linear-gradient(150deg,rgba(32,44,76,.96),rgba(17,25,46,.97))] px-4 pb-4 pt-5 shadow-[0_18px_45px_rgba(0,0,0,0.3)] sm:min-h-[390px] sm:px-7 sm:pb-5 sm:pt-6"
                    : "min-h-[300px] rounded-[24px] border border-white/[0.12] bg-[linear-gradient(145deg,rgba(32,44,76,.7),rgba(14,21,38,.9))] px-4 pb-4 pt-5 shadow-[0_22px_45px_rgba(0,0,0,.3)] sm:min-h-[390px] sm:px-6 sm:pb-6 sm:pt-7"
                }`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,.12),transparent_38%),radial-gradient(circle_at_90%_100%,rgba(167,139,250,.12),transparent_40%),repeating-linear-gradient(135deg,rgba(255,255,255,.025)_0_1px,transparent_1px_12px)]" />


                <div
                  className={
                    isActive
                      ? "relative grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 pt-2 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-6 sm:pt-2.5"
                      : `relative flex min-h-[252px] flex-col justify-center gap-3 sm:min-h-[334px] ${offset < 0 ? "items-start pl-1" : "items-end pr-1"}`
                  }
                  dir="ltr"
                >
                  <div className="relative">
                    {isActive && (
                      <div className="pointer-events-none absolute -left-3 -top-8 z-20 h-11 w-14" aria-hidden="true">
                        <span className="absolute left-0 top-7 block h-[3px] w-5 -rotate-[18deg] rounded-full bg-[#FFC94A] shadow-[0_0_8px_rgba(255,201,74,.35)]" />
                        <span className="absolute left-4 top-3 block h-[3px] w-5 rotate-[55deg] rounded-full bg-[#FFC94A] shadow-[0_0_8px_rgba(255,201,74,.35)]" />
                        <span className="absolute left-9 top-0 block h-[3px] w-4 rotate-[78deg] rounded-full bg-[#FFC94A] shadow-[0_0_8px_rgba(255,201,74,.35)]" />
                      </div>
                    )}
                    <div
                      className="relative z-10 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#80C2FF] bg-[#102447] bg-cover bg-no-repeat shadow-[0_0_26px_rgba(0,180,255,0.2)] sm:h-[88px] sm:w-[88px]"
                      style={{
                        backgroundImage: `url("${imageSrc}")`,
                        backgroundPosition: testimonial.imagePosition || "center",
                        backgroundSize: testimonial.imageSize,
                        ...(isActive ? undefined : { transform: `rotateY(${offset * -42}deg) scale(1.08)` }),
                      }}
                      role="img"
                      aria-label={testimonial.name}
                    >
                      <img
                        src={imageSrc}
                        alt={testimonial.name}
                        className="sr-only"
                        aria-hidden="true"
                      />
                    </div>
                    {isActive && (
                      <span className="absolute -bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-[13px] border border-white/35 bg-[#A8D3FF] px-2 py-1 text-[10px] font-black text-[#10264A] shadow-[0_7px_16px_rgba(0,0,0,.28)] -rotate-[8deg] sm:-bottom-6 sm:px-2.5 sm:text-xs">
                        {testimonial.badgeText || "عمل رائع"}
                      </span>
                    )}
                  </div>

                  <div className={isActive ? "min-w-0 text-right flex flex-col justify-between" : "w-[110px] text-center"} dir="rtl">
                    {isActive && (
                      <p className="text-[12.5px] font-medium leading-[1.72] text-[#EEF5FF] sm:text-[15px] sm:leading-[1.75] max-h-[145px] sm:max-h-[185px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                        ”{testimonial.comment}“
                      </p>
                    )}
                    <div className={isActive ? "mt-2.5 flex w-full flex-row-reverse items-center justify-start gap-2 border-t border-white/10 pt-2.5 sm:mt-3.5 sm:pt-3" : "w-full"}>
                      <div className={isActive ? "min-w-0 flex-1 text-right" : "w-full text-center"}>
                        <h3 className="text-xs font-black text-white sm:text-base leading-snug">{testimonial.name}</h3>
                        {isActive && (
                          <p className="mt-0.5 truncate text-[10px] text-[#AABFDD] sm:text-xs">
                            <span>صاحب المشروع</span>
                            <span className="mx-1 text-white/30">•</span>
                            <span className="font-semibold text-[#64BFFF]">{testimonial.projectName}</span>
                          </p>
                        )}
                      </div>
                      {isActive && (
                        <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-[#3A68A4] bg-[#17325E]">
                          <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#8FC5FF]" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {isActive && (
                <div className="relative mt-3.5 sm:mt-4 flex flex-col gap-2.5 sm:gap-3" dir="ltr">
                  <div className="flex items-center gap-2" dir="ltr" aria-label={`${testimonial.rating} من 5 نجوم`}>
                    <div className="flex gap-1">
                      {[0, 1, 2, 3, 4].map((starIndex) => {
                        const fillPercent = Math.max(0, Math.min(1, testimonial.rating - starIndex));
                        const gradId = `star-grad-${testimonial.id}-${starIndex}`;

                        if (fillPercent >= 1) {
                          return (
                            <Star key={starIndex} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-[#FFC94A] text-[#FFC94A]" />
                          );
                        }
                        if (fillPercent <= 0) {
                          return (
                            <Star key={starIndex} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-transparent text-[#3A5B85]" />
                          );
                        }
                        return (
                          <svg
                            key={starIndex}
                            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <defs>
                              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset={`${fillPercent * 100}%`} stopColor="#FFC94A" />
                                <stop offset={`${fillPercent * 100}%`} stopColor="transparent" />
                              </linearGradient>
                            </defs>
                            <polygon
                              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                              fill={`url(#${gradId})`}
                              stroke="#FFC94A"
                            />
                          </svg>
                        );
                      })}
                    </div>
                    <span className="text-xs font-bold text-[#FFD369] sm:text-sm font-mono tabular-nums">
                      {testimonial.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="flex w-full items-center justify-center gap-2.5 sm:justify-between">
                    <button
                      type="button"
                      onClick={() => paginate(-1)}
                      className="hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#5C79A3] bg-[#152B4D]/80 text-white transition hover:border-[#00D9FF] hover:bg-[#1B3C67] focus:outline-none focus:ring-2 focus:ring-[#00D9FF] sm:flex"
                      aria-label="الرأي السابق"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                    <div className="flex items-center gap-2 px-1">
                      {clientTestimonials.map((item, dotIndex) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => goTo(dotIndex)}
                          className="p-2 -m-1 flex items-center justify-center"
                          aria-label={`انتقل إلى رأي العميل ${dotIndex + 1}`}
                          aria-current={dotIndex === activeIndex ? "true" : undefined}
                        >
                          <span
                            className={`h-2.5 rounded-full transition-all duration-300 ${dotIndex === activeIndex ? "w-4 bg-[#00D9FF] shadow-[0_0_10px_rgba(0,217,255,.65)]" : "w-2.5 bg-[#50709A] hover:bg-[#79A6D8]"}`}
                          />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => paginate(1)}
                      className="hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#5C79A3] bg-[#152B4D]/80 text-white transition hover:border-[#00D9FF] hover:bg-[#1B3C67] focus:outline-none focus:ring-2 focus:ring-[#00D9FF] sm:flex"
                      aria-label="الرأي التالي"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  </div>
                </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <p className="mt-1 text-center text-[11px] font-medium text-[#7895BA] sm:text-xs lg:hidden">
        اسحب للتنقل بين آراء عملائنا
      </p>
    </div>
  );
};

const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const navigate = useNavigate();
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const openWhatsAppConsultation = () => {
    soundEffects.playSend();
    const message = isRTL
      ? "مرحباً، أريد الحصول على استشارة مجانية حول مشروعي 🚀"
      : "Hello, I would like to get a free consultation about my project 🚀";
    window.open(`https://wa.me/905313345111?text=${encodeURIComponent(message)}`, "_blank");
  };

  const scrollToProjects = () => {
    soundEffects.playClick();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) projectsSection.scrollIntoView({ behavior: "smooth" });
    else navigate("/projects");
  };

  const heroItem: Variants = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28 lg:min-h-[880px] lg:pt-[148px]">
      {/* Ambient light, a faint grid that fades out, and the planet horizon. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 end-[-8%] h-[560px] w-[560px] rounded-full bg-cyan-500/[0.16] blur-[130px]" />
        <div className="absolute top-40 start-[-12%] h-[460px] w-[460px] rounded-full bg-violet-500/[0.13] blur-[130px]" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_10%,#000_30%,transparent_78%)]" />
        <div className="absolute -bottom-[425px] -left-[270px] h-[560px] w-[560px] rounded-full border border-cyan-300/25 bg-[radial-gradient(circle_at_65%_20%,rgba(34,211,238,.45),rgba(76,58,160,.55)_40%,rgba(14,21,38,.96)_72%)] shadow-[0_-18px_90px_rgba(34,211,238,.18)] sm:h-[650px] sm:w-[650px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--pd-bg)]" />
      </div>
      {/* ملصق أسفل اليسار: مواقع تصنع فرصًا حقيقية مع القوس التحتي المائل وقوس الأفق */}
      <div
        className="pointer-events-none absolute bottom-[88px] left-[70px] z-10 hidden lg:block select-none text-[#62C7FF]"
        style={{
          transform: "rotate(-14deg)",
          filter: "drop-shadow(0 0 6px rgba(0, 217, 255, 0.35))",
          fontFamily: "'Aref Ruqaa Ink', cursive",
        }}
      >
        <div className="relative text-center text-[21px] font-bold leading-[1.3] tracking-wide" dir="rtl">
          مواقع تصنع
          <br />
          فرصًا حقيقية

          {/* خط التحديد المقوس تحت العبارة */}
          <svg
            width="130"
            height="25"
            viewBox="0 0 130 25"
            fill="none"
            className="absolute right-0 -bottom-3 overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 125 4 C 95 20, 45 22, 5 8"
              stroke="#62C7FF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* قوس الأفق التعبيري الممتد فوق منحنى الكرة الزرقاء */}
          <svg
            width="60"
            height="35"
            viewBox="0 0 60 35"
            fill="none"
            className="absolute left-full top-2 -ml-2 overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 2 24 C 18 2, 42 2, 56 18"
              stroke="#62C7FF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Same container as the site header so the hero lines up with the navbar. */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-12 sm:pb-16 lg:pb-10 xl:px-0">
        <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-16 xl:gap-24" style={{ direction: "ltr" }}>
          <motion.div
            className="relative order-2 min-w-0 lg:order-1"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          >
            <div aria-hidden="true" className="absolute inset-x-[10%] top-[18%] h-[60%] rounded-full bg-gradient-to-tr from-cyan-500/20 via-transparent to-violet-500/25 blur-3xl" />
            <TiltFrame className="relative">
              <TestimonialSlider />
            </TiltFrame>
          </motion.div>

          <motion.div
            className={`order-1 min-w-0 lg:order-2 lg:pt-1 ${isRTL ? "text-right" : "text-left"}`}
            dir={isRTL ? "rtl" : "ltr"}
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          >
            <motion.div variants={heroItem} className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/[0.08] px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-sm sm:text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                <span>{t("hero.badge")}</span>
                <Sparkles className="h-3.5 w-3.5" />
              </div>
            </motion.div>

            <h1 className="mt-7 text-center text-[31px] font-black leading-[1.32] tracking-tight text-[var(--pd-text)] sm:mt-9 sm:text-[39px] lg:text-right lg:text-[38px] lg:leading-[1.42] xl:text-[44px] 2xl:text-[48px]">
              <motion.span variants={heroItem} className="block lg:whitespace-nowrap">
                {t("hero.title.line1")}
              </motion.span>
              <motion.span variants={heroItem} className="mt-2 block lg:mt-2.5 lg:whitespace-nowrap lg:text-[33px] xl:text-[38px] 2xl:text-[42px]">
                <span>{t("hero.title.line2")} </span>
                <span className="pd-gradient-text">{t("hero.title.highlight")}</span>
              </motion.span>
            </h1>

            <motion.div variants={heroItem} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:mt-12 lg:justify-start lg:gap-4">
              <button
                type="button"
                onClick={openWhatsAppConsultation}
                className="group relative inline-flex min-h-[58px] items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-7 text-base font-black text-white shadow-[0_14px_36px_-12px_rgba(34,211,238,0.7)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1526] sm:min-w-[275px]"
              >
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <MessageSquare className="relative h-5 w-5 transition-transform group-hover:scale-110" />
                <span className="relative">{t("hero.cta.consultation")}</span>
              </button>
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-2xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-7 text-base font-black text-[var(--pd-text)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-[var(--pd-raise-2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:min-w-[210px]"
              >
                {t("hero.cta.portfolio")}
                {isRTL ? <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" /> : <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
              </button>
            </motion.div>

            <motion.div variants={heroItem} className="mt-6 flex justify-center lg:mt-9 lg:justify-start">
              <button
                type="button"
                onClick={() => {
                  soundEffects.playPop();
                  setIsCalculatorOpen(true);
                }}
                className="group inline-flex items-center gap-2.5 py-1 text-sm font-semibold text-[var(--pd-muted)] transition hover:text-cyan-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-300 sm:text-base"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10">
                  <Calculator className="h-4 w-4 text-cyan-300" />
                </span>
                <span className="underline decoration-white/20 underline-offset-4 group-hover:decoration-cyan-300">{t("hero.cta.calculator")}</span>
              </button>
            </motion.div>

            <motion.div variants={heroItem} className="mx-auto mt-8 max-w-[720px] lg:mx-0 lg:mt-12">
              <BusinessStatsBar />
            </motion.div>

            <motion.div variants={heroItem} className="mt-6 hidden items-center gap-4 text-xs font-medium text-[var(--pd-subtle)] lg:flex">
              <span className="h-px w-14 bg-gradient-to-l from-cyan-400 to-transparent" />
              <span>من الفكرة إلى التأثير</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <CostCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
    </section>
  );
};

export default HeroSection;
