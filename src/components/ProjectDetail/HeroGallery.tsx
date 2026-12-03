import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import Lightbox, { Slide } from "./Lightbox";

const AUTOPLAY_MS = 5000;

/**
 * Hero image area. One image renders as a framed picture; several images
 * become a cross-fading slider that advances on its own, pauses while the
 * visitor hovers, touches or reads elsewhere, and opens a full-screen viewer.
 */
const HeroGallery = ({ slides }: { slides: Slide[] }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const many = count > 1;

  const go = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    setIndex(0);
  }, [slides]);

  useEffect(() => {
    if (!many || paused || viewerOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [many, paused, viewerOpen, go, index]);

  const onTouchEnd = (x: number) => {
    if (touchX.current === null) return;
    const delta = x - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 40) return;
    // Swiping toward the reading start goes forward.
    const forward = isRTL ? delta > 0 : delta < 0;
    go(forward ? 1 : -1);
  };

  if (count === 0) return null;

  return (
    <>
      <div
        className="group relative aspect-[16/10] w-full max-w-full overflow-hidden rounded-3xl border border-[var(--pd-line)] bg-[var(--pd-bg-solid-2)] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => onTouchEnd(e.changedTouches[0].clientX)}
        aria-roledescription={many ? "carousel" : undefined}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={i !== index}
          >
            {/* Blurred copy fills the frame so tall phone screenshots never leave empty bars. */}
            <img src={slide.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl saturate-150" loading={i === 0 ? "eager" : "lazy"} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#141D33]/50 via-[#141D33]/30 to-[#141D33]/60" />
            <img
              src={slide.src}
              alt={slide.alt}
              className="relative h-full w-full object-contain"
              loading={i === 0 ? "eager" : "lazy"}
              // React 18 only passes the lowercase attribute through to the DOM.
              {...({ fetchpriority: i === 0 ? "high" : "auto" } as Record<string, string>)}
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          className="absolute inset-0 z-10 cursor-zoom-in"
          aria-label={t("projectDetail.openImage")}
        />
        <span className="pointer-events-none absolute end-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur-sm">
          <Maximize2 className="h-4 w-4" />
        </span>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("projectDetail.previous")}
              className="absolute start-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 focus-visible:opacity-100 md:flex"
            >
              {isRTL ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("projectDetail.next")}
              className="absolute end-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 focus-visible:opacity-100 md:flex"
            >
              {isRTL ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
            </button>
            <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center gap-1.5 bg-gradient-to-t from-black/60 to-transparent pb-3 pt-8">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${i + 1} / ${count}`}
                  aria-current={i === index}
                  className="flex h-6 items-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-cyan-400" : "w-1.5 bg-white/50"}`} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {viewerOpen && (
        <Lightbox slides={slides} index={index} onIndexChange={setIndex} onClose={() => setViewerOpen(false)} />
      )}
    </>
  );
};

export default HeroGallery;
