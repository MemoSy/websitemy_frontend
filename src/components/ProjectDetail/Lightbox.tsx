import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface Slide {
  src: string;
  alt: string;
}

interface LightboxProps {
  slides: Slide[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const Lightbox = ({ slides, index, onIndexChange, onClose }: LightboxProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const count = slides.length;
  const go = (step: number) => onIndexChange((index + step + count) % count);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (count < 2) return;
      // Arrow keys follow reading direction.
      if (e.key === "ArrowRight") onIndexChange((index + (isRTL ? -1 : 1) + count) % count);
      if (e.key === "ArrowLeft") onIndexChange((index + (isRTL ? 1 : -1) + count) % count);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, count, isRTL, onClose, onIndexChange]);

  const slide = slides[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.alt}
      className="fixed inset-0 z-[10000] flex flex-col bg-black/90 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-[max(16px,env(safe-area-inset-top))] pb-3 text-sm text-gray-300">
        <p className="min-w-0 truncate">
          {count > 1 && <span className="me-2 tabular-nums text-gray-500">{index + 1} / {count}</span>}
          {slide.alt}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("projectDetail.close")}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img src={slide.src} alt={slide.alt} className="max-h-full max-w-full rounded-xl object-contain" />
      </div>
      {count > 1 && (
        <div className="flex justify-center gap-3 px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("projectDetail.previous")}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            {isRTL ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("projectDetail.next")}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            {isRTL ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </div>
      )}
    </div>
  );
};

export default Lightbox;
