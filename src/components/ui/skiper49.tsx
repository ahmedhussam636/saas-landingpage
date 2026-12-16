"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLink,
  Maximize2,
  Plus,
  X,
} from "lucide-react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/effect-cards";

import { cn } from "@/lib/utils";
import { DEMO_PROJECTS } from "@/components/ui/scroll-stacking-projects";
import { useLanguage } from "@/components/ui/overstory/i18n";

export interface CarouselItem {
  id: string;
  name: string;
  summary?: string;
  image: string;
  url?: string;
}

export interface Carousel003Props {
  images?: { src: string; alt: string }[];
  items?: CarouselItem[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  spaceBetween?: number;
  compact?: boolean;
  referencedNames?: string[];
  onActiveChange?: (index: number, item: CarouselItem) => void;
  onToggleReference?: (name: string) => void;
}

const Skiper49 = () => {
  const images = DEMO_PROJECTS.map((proj) => ({
    src: proj.image,
    alt: proj.name,
  }));

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#f5f4f3]">
      <Carousel_003
        className=""
        images={images}
        showPagination
        loop
        autoplay
        autoplayDelay={2000}
      />
    </div>
  );
};

export { Skiper49 };

const Carousel_003 = ({
  images,
  items,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  autoplay = true,
  autoplayDelay = 2000,
  spaceBetween = 0,
  compact = false,
  referencedNames = [],
  onActiveChange,
  onToggleReference,
}: Carousel003Props) => {
  const { isAr, dir } = useLanguage();
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedItem, setZoomedItem] = useState<CarouselItem | null>(null);
  const [swiperRef, setSwiperRef] = useState<SwiperInstance | null>(null);

  const slides: CarouselItem[] = React.useMemo(() => {
    if (items && items.length > 0) return items;
    if (images && images.length > 0) {
      return images.map((img, i) => ({
        id: `img-${i}`,
        name: img.alt || `Slide ${i + 1}`,
        image: img.src,
      }));
    }
    return DEMO_PROJECTS.map((proj, idx) => ({
      id: `${proj.name}-${idx}`,
      name: isAr && proj.nameAr ? proj.nameAr : proj.name,
      summary: isAr && proj.summaryAr ? proj.summaryAr : proj.summary,
      image: proj.image,
      url: proj.url,
    }));
  }, [images, isAr, items]);

  // Duplicate slides cleanly if count < 6 so Swiper coverflow loop transitions stay seamless
  const loopSlides = React.useMemo(() => {
    if (!loop || slides.length >= 6 || slides.length === 0) return slides;
    const repeated: Array<CarouselItem & { originalIndex: number }> = [];
    while (repeated.length < 6) {
      slides.forEach((s, idx) => {
        repeated.push({ ...s, originalIndex: idx });
      });
    }
    return repeated;
  }, [loop, slides]);

  const activeItem = slides[activeIndex % Math.max(slides.length, 1)] || slides[0];
  const isReferenced = activeItem ? referencedNames.includes(activeItem.name) : false;

  useEffect(() => {
    if (!swiperRef) return;
    if (zoomedItem) {
      swiperRef.autoplay?.stop();
    } else if (autoplay) {
      swiperRef.autoplay?.start();
    }
  }, [autoplay, swiperRef, zoomedItem]);

  useEffect(() => {
    if (!zoomedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setZoomedItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [zoomedItem]);

  const stageCss = `
  .Carousal_003_${uid} {
    width: 100%;
    height: ${compact ? "164px" : "340px"};
    padding-top: ${compact ? "6px" : "10px"} !important;
    padding-bottom: ${compact ? "28px" : "46px"} !important;
  }

  .Carousal_003_${uid} .swiper-slide {
    background-position: center;
    background-size: cover;
    width: ${compact ? "216px" : "300px"};
    border-radius: 11px;
    overflow: hidden;
    transition: opacity 0.25s ease, box-shadow 0.25s ease;
  }

  .Carousal_003_${uid} .swiper-slide:not(.swiper-slide-active) {
    opacity: 0.62;
  }

  .Carousal_003_${uid} .swiper-slide-active {
    opacity: 1;
    box-shadow: 0 14px 28px -10px rgba(0, 0, 0, 0.72);
  }

  .Carousal_003_${uid} .swiper-pagination-bullets {
    bottom: 4px !important;
  }

  .Carousal_003_${uid} .swiper-pagination-bullet {
    background-color: rgba(237, 241, 230, 0.32) !important;
    opacity: 1 !important;
    width: 6px;
    height: 6px;
    margin: 0 3px !important;
    transition: width 0.2s ease, background-color 0.2s ease;
  }

  .Carousal_003_${uid} .swiper-pagination-bullet-active {
    background-color: var(--ovs-soft, #c4dc52) !important;
    width: 16px;
    border-radius: 999px;
  }
`;

  const overlayNode =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {zoomedItem ? (
              <motion.div
                key="skiper49-lightbox"
                data-carousel-lightbox="true"
                dir={dir}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                onClick={() => setZoomedItem(null)}
                className="fixed inset-0 z-[160] flex items-center justify-center bg-black/78 p-4 sm:p-8 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={isAr ? `معاينة ${zoomedItem.name}` : `${zoomedItem.name} preview`}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl overflow-hidden rounded-[20px] border border-white/18 bg-[#0b150d] text-[#edf1e6] shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setZoomedItem(null)}
                    aria-label={isAr ? "إغلاق معاينة المشروع" : "Close project preview"}
                    className="absolute top-3.5 end-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/22 bg-black/75 text-[#edf1e6] backdrop-blur-md hover:bg-black/95 transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <img
                    src={zoomedItem.image}
                    alt={
                      zoomedItem.summary
                        ? `${zoomedItem.name} — ${zoomedItem.summary}`
                        : zoomedItem.name
                    }
                    referrerPolicy="no-referrer"
                    className="max-h-[68vh] w-full object-cover object-top bg-[#071009]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 px-5 py-4">
                    <div className="min-w-0">
                      <h4 className="text-[16px] font-medium text-[#edf1e6]">
                        {zoomedItem.name}
                      </h4>
                      {zoomedItem.summary ? (
                        <p className="mt-0.5 text-[13px] text-white/70">
                          {zoomedItem.summary}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {onToggleReference ? (
                        <button
                          type="button"
                          onClick={() => onToggleReference(zoomedItem.name)}
                          className={[
                            "inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-[12.5px] font-medium transition-colors",
                            referencedNames.includes(zoomedItem.name)
                              ? "border-transparent bg-[var(--ovs-soft,#c4dc52)] text-[#10150d]"
                              : "border-white/22 text-[#edf1e6] hover:bg-white/10",
                          ].join(" ")}
                        >
                          {referencedNames.includes(zoomedItem.name) ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isAr ? "مرجع محدد" : "Referenced"}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isAr ? "أضف كمرجع" : "Add as reference"}</span>
                            </>
                          )}
                        </button>
                      ) : null}
                      {zoomedItem.url ? (
                        <a
                          href={zoomedItem.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/20 px-3.5 py-2 text-[12.5px] font-medium text-[#edf1e6] hover:bg-white/10 transition-colors"
                        >
                          <span>{isAr ? "زيارة" : "Visit"}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <motion.div
      dir={dir}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "relative w-full overflow-hidden rounded-[16px] border border-white/12 bg-black/26",
        className,
      )}
    >
      {overlayNode}
      <style>{stageCss}</style>

      {/* Coverflow stage stays LTR internally so Swiper 3D transforms & arrows align predictably */}
      <div dir="ltr" className="relative w-full overflow-hidden px-1 pt-2">
        <Swiper
          onSwiper={setSwiperRef}
          onRealIndexChange={(swiper) => {
            const mappedIdx = swiper.realIndex % Math.max(slides.length, 1);
            setActiveIndex(mappedIdx);
            if (slides[mappedIdx]) {
              onActiveChange?.(mappedIdx, slides[mappedIdx]);
            }
          }}
          spaceBetween={spaceBetween}
          speed={550}
          autoplay={
            autoplay
              ? {
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          coverflowEffect={{
            rotate: 34,
            stretch: 0,
            depth: 96,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={
            showNavigation
              ? {
                  nextEl: `.skiper49-next-${uid}`,
                  prevEl: `.skiper49-prev-${uid}`,
                }
              : false
          }
          className={`Carousal_003_${uid}`}
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {loopSlides.map((slide, index) => (
            <SwiperSlide key={`${slide.id}-${index}`}>
              <button
                type="button"
                onClick={() => setZoomedItem(slide)}
                className="group relative block h-full w-full overflow-hidden rounded-[11px] border border-white/18 bg-[#071009] text-start focus-visible:outline-2 focus-visible:outline-[var(--ovs-soft,#c4dc52)]"
                aria-label={isAr ? `معاينة ${slide.name}` : `Inspect ${slide.name}`}
              >
                <img
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  src={slide.image}
                  alt={slide.summary ? `${slide.name} — ${slide.summary}` : slide.name}
                  referrerPolicy="no-referrer"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white/85 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Maximize2 className="h-3 w-3" />
                </span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Subtle edge vignettes so adjacent coverflow cards blend cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-8 bg-gradient-to-r from-[#09120b]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-8 bg-gradient-to-l from-[#09120b]/80 to-transparent"
        />

        {showNavigation ? (
          <>
            <button
              type="button"
              aria-label={isAr ? "المشروع السابق" : "Previous project"}
              className={`skiper49-prev-${uid} absolute left-2.5 top-[42%] z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/22 bg-black/65 text-[#edf1e6] backdrop-blur-sm transition-colors hover:bg-black/90 hover:border-white/40`}
            >
              <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={isAr ? "المشروع التالي" : "Next project"}
              className={`skiper49-next-${uid} absolute right-2.5 top-[42%] z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/22 bg-black/65 text-[#edf1e6] backdrop-blur-sm transition-colors hover:bg-black/90 hover:border-white/40`}
            >
              <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {/* Unified integrated caption & reference toggle */}
      {activeItem ? (
        <div className="flex items-center justify-between gap-2.5 border-t border-white/10 bg-white/[0.03] px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => setZoomedItem(activeItem)}
            className="min-w-0 flex-1 text-start group"
          >
            <div className="truncate text-[13px] font-medium text-[#edf1e6] group-hover:text-[var(--ovs-soft,#c4dc52)] transition-colors">
              {activeItem.name}
            </div>
            {activeItem.summary ? (
              <div className="truncate text-[11px] text-white/65">
                {activeItem.summary}
              </div>
            ) : null}
          </button>
          {onToggleReference ? (
            <button
              type="button"
              aria-pressed={isReferenced}
              onClick={() => onToggleReference(activeItem.name)}
              className={[
                "inline-flex shrink-0 items-center gap-1 rounded-[8px] border px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors",
                isReferenced
                  ? "border-transparent bg-[var(--ovs-soft,#c4dc52)] text-[#10150d]"
                  : "border-white/20 text-[#edf1e6] hover:bg-white/10",
              ].join(" ")}
            >
              {isReferenced ? (
                <>
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  <span>{isAr ? "مرجع مضاف" : "Referenced"}</span>
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                  <span>{isAr ? "أضف كمرجع" : "Reference"}</span>
                </>
              )}
            </button>
          ) : null}
        </div>
      ) : null}
    </motion.div>
  );
};

export { Carousel_003 };
