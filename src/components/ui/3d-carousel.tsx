"use client"

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion"
import { Check, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react"
import { DEMO_PROJECTS } from "@/components/ui/scroll-stacking-projects"
import { useLanguage } from "@/components/ui/overstory/i18n"

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

type UseMediaQueryOptions = {
  defaultValue?: boolean
  initializeWithValue?: boolean
}

const IS_SERVER = typeof window === "undefined"

export function useMediaQuery(
  query: string,
  { defaultValue = false, initializeWithValue = true }: UseMediaQueryOptions = {},
): boolean {
  const getMatches = (q: string): boolean => {
    if (IS_SERVER) return defaultValue
    return window.matchMedia(q).matches
  }

  const [matches, setMatches] = useState<boolean>(() => {
    if (initializeWithValue) return getMatches(query)
    return defaultValue
  })

  useIsomorphicLayoutEffect(() => {
    const matchMedia = window.matchMedia(query)
    const handleChange = () => setMatches(getMatches(query))
    handleChange()
    matchMedia.addEventListener("change", handleChange)
    return () => matchMedia.removeEventListener("change", handleChange)
  }, [query])

  return matches
}

export interface CarouselItem {
  id: string
  name: string
  summary?: string
  image: string
  url?: string
}

export interface ThreeDPhotoCarouselProps {
  items?: CarouselItem[]
  activeIndex?: number
  referencedNames?: string[]
  onActiveChange?: (index: number, item: CarouselItem) => void
  onToggleReference?: (name: string) => void
  compact?: boolean
  autoPlay?: boolean
  autoPlayIntervalMs?: number
  className?: string
}

const duration = 0.15
const imageTransition = { duration, ease: [0.32, 0.72, 0, 1] as const }
const transitionOverlay = { duration: 0.35, ease: [0.32, 0.72, 0, 1] as const }

interface CylinderProps {
  cards: CarouselItem[]
  rotation: ReturnType<typeof useMotionValue<number>>
  isCarouselActive: boolean
  compact: boolean
  activeIndex: number
  onCardClick: (item: CarouselItem, index: number) => void
  onSettleIndex: (index: number) => void
  onDragStateChange: (dragging: boolean) => void
}

const Carousel = memo(function Carousel({
  cards,
  rotation,
  isCarouselActive,
  compact,
  activeIndex,
  onCardClick,
  onSettleIndex,
  onDragStateChange,
}: CylinderProps) {
  const isScreenSizeSm = useMediaQuery("(max-width: 640px)")
  const draggedRef = useRef(false)

  const faceCount = Math.max(cards.length, 1)
  const stepDeg = 360 / faceCount
  const cylinderWidth = compact
    ? isScreenSizeSm
      ? 860
      : 1020
    : isScreenSizeSm
      ? 1100
      : 1800
  const visualDivisor = Math.max(faceCount, 6)
  const faceWidth = cylinderWidth / visualDivisor
  const radius = compact
    ? isScreenSizeSm
      ? 132
      : 152
    : cylinderWidth / (2 * Math.PI)

  const transform = useTransform(
    rotation,
    (value) => `rotate3d(0, 1, 0, ${value}deg)`,
  )

  return (
    <div
      className="flex h-full w-full items-center justify-center select-none"
      style={{
        perspective: compact ? "920px" : "1000px",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      <motion.div
        drag={isCarouselActive ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        dragMomentum={false}
        className="relative flex h-full origin-center cursor-grab items-center justify-center active:cursor-grabbing touch-pan-y"
        style={{
          transform,
          width: cylinderWidth,
          transformStyle: "preserve-3d",
        }}
        onDragStart={() => {
          draggedRef.current = false
          onDragStateChange(true)
        }}
        onDrag={(_, info) => {
          if (!isCarouselActive) return
          if (Math.abs(info.offset.x) > 5) draggedRef.current = true
          rotation.set(rotation.get() + info.delta.x * 0.42)
        }}
        onDragEnd={(_, info) => {
          onDragStateChange(false)
          if (!isCarouselActive) return
          const projected = rotation.get() + info.velocity.x * 0.06
          const nearestStep = Math.round(projected / stepDeg)
          const targetDeg = nearestStep * stepDeg
          const normalized =
            ((-nearestStep % faceCount) + faceCount) % faceCount
          onSettleIndex(normalized)
          animate(rotation, targetDeg, {
            type: "spring",
            stiffness: 140,
            damping: 26,
            mass: 0.35,
          })
          window.setTimeout(() => {
            draggedRef.current = false
          }, 80)
        }}
      >
        {cards.map((item, i) => {
          const isFront = i === activeIndex
          return (
            <motion.div
              key={`${item.id}-${i}`}
              className="absolute flex origin-center items-center justify-center p-1.5"
              style={{
                width: `${faceWidth}px`,
                transform: `rotateY(${i * stepDeg}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
              onClick={() => {
                if (draggedRef.current) return
                onCardClick(item, i)
              }}
            >
              <div
                className={[
                  "group relative w-full overflow-hidden rounded-[12px] border bg-[#071009] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)] transition-colors",
                  isFront
                    ? "border-[var(--ovs-soft)]/80"
                    : "border-[rgba(237,241,230,0.18)] hover:border-[rgba(237,241,230,0.45)]",
                ].join(" ")}
              >
                <motion.img
                  src={item.image}
                  alt={item.summary ? `${item.name} — ${item.summary}` : item.name}
                  referrerPolicy="no-referrer"
                  className="pointer-events-none w-full aspect-[4/3] object-cover object-top"
                  initial={{ filter: "blur(4px)" }}
                  animate={{ filter: "blur(0px)" }}
                  transition={imageTransition}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-2.5 pt-5 pb-2">
                  <div className="truncate text-[11px] font-medium text-[#edf1e6]">
                    {item.name}
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
})

export function ThreeDPhotoCarousel({
  items,
  activeIndex: controlledIndex,
  referencedNames = [],
  onActiveChange,
  onToggleReference,
  compact = false,
  autoPlay = true,
  autoPlayIntervalMs = 2800,
  className = "",
}: ThreeDPhotoCarouselProps) {
  const { isAr, dir } = useLanguage()
  const cards = useMemo<CarouselItem[]>(
    () =>
      items && items.length > 0
        ? items
        : DEMO_PROJECTS.map((proj, idx) => ({
            id: `${proj.name}-${idx}`,
            name: isAr && proj.nameAr ? proj.nameAr : proj.name,
            summary: isAr && proj.summaryAr ? proj.summaryAr : proj.summary,
            image: proj.image,
            url: proj.url,
          })),
    [items, isAr],
  )

  const [internalIndex, setInternalIndex] = useState(0)
  const currentIndex =
    controlledIndex !== undefined ? controlledIndex % cards.length : internalIndex
  const [zoomedItem, setZoomedItem] = useState<CarouselItem | null>(null)
  const [isCarouselActive, setIsCarouselActive] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")

  const rotation = useMotionValue(0)
  const stepDeg = 360 / Math.max(cards.length, 1)

  const spinTo = (nextIndex: number) => {
    const wrapped = ((nextIndex % cards.length) + cards.length) % cards.length
    setInternalIndex(wrapped)
    onActiveChange?.(wrapped, cards[wrapped])

    // Choose shortest angular path from current rotation to target face
    const currentRot = rotation.get()
    const baseTarget = -wrapped * stepDeg
    const diff = ((((baseTarget - currentRot) % 360) + 540) % 360) - 180
    animate(rotation, currentRot + diff, {
      type: "spring",
      stiffness: 105,
      damping: 24,
      mass: 0.45,
    })
  }

  const spinToRef = useRef(spinTo)
  spinToRef.current = spinTo
  const currentIndexRef = useRef(currentIndex)
  currentIndexRef.current = currentIndex

  // Smoothly auto-rotate through projects unless hovered, dragged, zoomed, or reduced-motion
  useEffect(() => {
    if (
      !autoPlay ||
      prefersReducedMotion ||
      isPaused ||
      isDragging ||
      zoomedItem !== null ||
      cards.length <= 1
    ) {
      return
    }
    const timer = window.setInterval(() => {
      spinToRef.current(currentIndexRef.current + 1)
    }, autoPlayIntervalMs)
    return () => window.clearInterval(timer)
  }, [autoPlay, autoPlayIntervalMs, cards.length, isDragging, isPaused, prefersReducedMotion, zoomedItem])

  const handleCardClick = (item: CarouselItem, index: number) => {
    spinTo(index)
    setZoomedItem(item)
    setIsCarouselActive(false)
  }

  const handleClose = () => {
    setZoomedItem(null)
    setIsCarouselActive(true)
  }

  // Close zoomed preview cleanly on Escape without propagating to underlying modal if zoomed
  useEffect(() => {
    if (!zoomedItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        handleClose()
      }
    }
    window.addEventListener("keydown", onKeyDown, true)
    return () => window.removeEventListener("keydown", onKeyDown, true)
  }, [zoomedItem])

  const activeItem = cards[currentIndex] || cards[0]
  const isReferenced = activeItem ? referencedNames.includes(activeItem.name) : false

  const overlayNode =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {zoomedItem ? (
              <motion.div
                key="carousel-lightbox"
                data-carousel-lightbox="true"
                dir={dir}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitionOverlay}
                onClick={handleClose}
                className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 p-4 sm:p-8 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={isAr ? `معاينة ${zoomedItem.name}` : `${zoomedItem.name} preview`}
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl overflow-hidden rounded-[22px] border border-[rgba(237,241,230,0.2)] bg-[#0b150d] text-[#edf1e6] shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label={isAr ? "إغلاق معاينة المشروع" : "Close project preview"}
                    className="absolute top-3.5 end-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(237,241,230,0.25)] bg-black/70 text-[#edf1e6] backdrop-blur-md hover:bg-black/90 transition-colors"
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

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(237,241,230,0.14)] px-5 py-4">
                    <div className="min-w-0">
                      <h4 className="text-[16px] font-medium text-[#edf1e6]">
                        {zoomedItem.name}
                      </h4>
                      {zoomedItem.summary ? (
                        <p className="mt-0.5 text-[13px] text-[rgba(237,241,230,0.74)]">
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
                            "inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-[12.5px] font-medium transition-colors",
                            referencedNames.includes(zoomedItem.name)
                              ? "border-transparent bg-[var(--ovs-soft)] text-[#10150d]"
                              : "border-[rgba(237,241,230,0.24)] text-[#edf1e6] hover:bg-[rgba(237,241,230,0.12)]",
                          ].join(" ")}
                        >
                          {referencedNames.includes(zoomedItem.name) ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isAr ? "مرجع محدد" : "Referenced"}</span>
                            </>
                          ) : (
                            <span>{isAr ? "+ أضف كمرجع" : "+ Add as reference"}</span>
                          )}
                        </button>
                      ) : null}
                      {zoomedItem.url ? (
                        <a
                          href={zoomedItem.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[10px] border border-[rgba(237,241,230,0.22)] px-3 py-2 text-[12.5px] font-medium text-[#edf1e6] hover:bg-[rgba(237,241,230,0.12)] transition-colors"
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
      : null

  return (
    <div
      dir={dir}
      className={["relative w-full", className].filter(Boolean).join(" ")}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {overlayNode}

      {/* Header + Prev/Next Controls */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[12px] text-[rgba(237,241,230,0.68)]">
          {isAr
            ? "تدوير تلقائي · اسحب أو انقر للمعاينة"
            : "Auto-rotating · Drag or click to inspect"}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={isAr ? "المشروع السابق" : "Previous project"}
            onClick={() => spinTo(currentIndex - 1)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(237,241,230,0.2)] text-[#edf1e6] transition-colors hover:bg-[rgba(237,241,230,0.12)]"
          >
            <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={isAr ? "المشروع التالي" : "Next project"}
            onClick={() => spinTo(currentIndex + 1)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(237,241,230,0.2)] text-[#edf1e6] transition-colors hover:bg-[rgba(237,241,230,0.12)]"
          >
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3D Cylinder Stage */}
      <div
        dir="ltr"
        className={[
          "relative w-full overflow-hidden rounded-[14px] border border-[rgba(237,241,230,0.14)] bg-[rgba(6,12,8,0.65)]",
          compact ? "h-[195px] sm:h-[210px]" : "h-[440px]",
        ].join(" ")}
      >
        <Carousel
          cards={cards}
          rotation={rotation}
          isCarouselActive={isCarouselActive}
          compact={compact}
          activeIndex={currentIndex}
          onCardClick={handleCardClick}
          onSettleIndex={(idx) => {
            setInternalIndex(idx)
            onActiveChange?.(idx, cards[idx])
          }}
          onDragStateChange={setIsDragging}
        />
      </div>

      {/* Active Front Project Caption & Reference Button */}
      {activeItem ? (
        <div className="mt-2.5 flex items-center justify-between gap-3 rounded-[12px] border border-[rgba(237,241,230,0.14)] bg-[rgba(6,12,8,0.62)] px-3.5 py-2.5">
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-medium text-[#edf1e6]">
              {activeItem.name}
            </div>
            {activeItem.summary ? (
              <div className="truncate text-[11.5px] text-[rgba(237,241,230,0.68)]">
                {activeItem.summary}
              </div>
            ) : null}
          </div>
          {onToggleReference ? (
            <button
              type="button"
              aria-pressed={isReferenced}
              onClick={() => onToggleReference(activeItem.name)}
              className={[
                "shrink-0 rounded-[9px] border px-2.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                isReferenced
                  ? "border-transparent bg-[var(--ovs-soft)] text-[#10150d]"
                  : "border-[rgba(237,241,230,0.22)] text-[#edf1e6] hover:bg-[rgba(237,241,230,0.1)]",
              ].join(" ")}
            >
              {isReferenced
                ? isAr
                  ? "تمت إضافته ✓"
                  : "Referenced ✓"
                : isAr
                  ? "+ مرجع"
                  : "+ Reference"}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
