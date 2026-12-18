import * as React from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Clock, ExternalLink, Layers, Sparkles, X } from "lucide-react"
import type { OvsCase } from "../types"
import { useLanguage } from "../i18n"

interface CaseStudyDrawerProps {
  caseItem: OvsCase | null
  still: boolean
  onClose: () => void
  onStartSimilar: (caseItem: OvsCase) => void
}

export function CaseStudyDrawer({
  caseItem,
  still,
  onClose,
  onStartSimilar,
}: CaseStudyDrawerProps) {
  const { isAr, dir } = useLanguage()
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null)
  const lastFocusedRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    if (!caseItem) return
    lastFocusedRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    }, 40)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
      lastFocusedRef.current?.focus?.({ preventScroll: true })
    }
  }, [caseItem, onClose])

  if (typeof document === "undefined") return null

  const accent = caseItem?.accent || "#c4dc52"

  return createPortal(
    <AnimatePresence>
      {caseItem ? (
        <motion.div
          key="case-study-drawer-backdrop"
          dir={dir}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: still ? 0 : 0.24, ease: [0.32, 0.72, 0, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-end justify-end bg-black/70 backdrop-blur-md sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? `دراسة حالة ${caseItem.client}` : `${caseItem.client} case study`}
        >
          <motion.aside
            key={caseItem.client}
            initial={
              still
                ? { opacity: 0 }
                : { x: dir === "rtl" ? "-100%" : "100%", y: 0 }
            }
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={
              still
                ? { opacity: 0 }
                : { x: dir === "rtl" ? "-100%" : "100%", y: 0 }
            }
            transition={{
              duration: still ? 0 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            style={isAr ? { fontFamily: '"IBM Plex Sans Arabic", sans-serif' } : undefined}
            className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[26px] border border-white/15 bg-[#0b150d] text-[#edf1e6] shadow-2xl sm:h-full sm:max-h-none sm:max-w-[580px] sm:rounded-none sm:border-y-0 sm:border-e-0"
          >
            {/* Top Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <span className="truncate text-sm font-semibold text-[#edf1e6]">
                  {caseItem.client}
                </span>
                <span className="hidden text-xs text-white/50 sm:inline">·</span>
                <span className="hidden truncate text-xs text-white/65 sm:inline">
                  {caseItem.kind}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={isAr ? "إغلاق دراسة الحالة" : "Close case study"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/5 text-[#edf1e6] transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-[#c4dc52]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Screenshot Frame */}
              {caseItem.image ? (
                <div className="group relative overflow-hidden rounded-[18px] border border-white/14 bg-[#071009] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2 rounded-full bg-white/25" />
                      <span className="size-2 rounded-full bg-white/25" />
                      <span className="size-2 rounded-full bg-white/25" />
                    </div>
                    <span dir="ltr" className="truncate text-[11px] text-white/60">
                      {caseItem.displayUrl || caseItem.url}
                    </span>
                    <span className="w-8" aria-hidden="true" />
                  </div>
                  <img
                    src={caseItem.image}
                    alt={isAr ? `واجهة ${caseItem.client}` : `${caseItem.client} live screenshot`}
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              ) : null}

              {/* Title + Key Outcome */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
                  <span>{caseItem.kind}</span>
                  <span>·</span>
                  <span>{caseItem.year}</span>
                  {caseItem.timeline ? (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-[#c4dc52]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {caseItem.timeline}
                      </span>
                    </>
                  ) : null}
                </div>
                <h3 className="mt-2 text-xl leading-snug font-medium text-[#edf1e6] sm:text-2xl">
                  {caseItem.title}
                </h3>
              </div>

              {/* Outcome Metric Card */}
              <div className="mt-5 flex items-center justify-between gap-4 rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                <div>
                  <div className="text-[11px] font-medium tracking-wider text-white/55 uppercase">
                    {isAr ? "النتيجة الرئيسية" : "Measured outcome"}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">
                    {caseItem.metricLabel}
                  </p>
                </div>
                <div
                  dir="ltr"
                  className="shrink-0 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"
                  style={{ color: accent === "#EC1D25" || accent === "#D99600" ? "#c4dc52" : accent }}
                >
                  {caseItem.metric}
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {caseItem.challenge ? (
                  <div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white/70">
                      <Layers className="h-3.5 w-3.5 text-[#c4dc52]" aria-hidden="true" />
                      <span>{isAr ? "التحدي" : "The Challenge"}</span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                      {caseItem.challenge}
                    </p>
                  </div>
                ) : null}
                {caseItem.solution ? (
                  <div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white/70">
                      <Sparkles className="h-3.5 w-3.5 text-[#c4dc52]" aria-hidden="true" />
                      <span>{isAr ? "الحل والتنفيذ" : "How Codly Solved It"}</span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                      {caseItem.solution}
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Deliverables */}
              {caseItem.deliverables && caseItem.deliverables.length > 0 ? (
                <div className="mt-5">
                  <div className="text-xs font-semibold text-white/65">
                    {isAr ? "ما تم تسليمه" : "Key deliverables"}
                  </div>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {caseItem.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.025] px-3 py-2 text-[13px] text-white/85"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#c4dc52]" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Stack */}
              {caseItem.stack && caseItem.stack.length > 0 ? (
                <div className="mt-5">
                  <div className="text-xs font-semibold text-white/65">
                    {isAr ? "التقنيات المستخدمة" : "Tech stack"}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {caseItem.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Sticky Bottom Actions */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-white/12 bg-[#09120b] px-5 py-4 sm:px-7">
              <button
                type="button"
                onClick={() => onStartSimilar(caseItem)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#c4dc52] px-5 py-3 text-sm font-semibold text-[#10150d] transition-transform active:scale-[0.98] hover:brightness-105"
              >
                <span>{isAr ? "اطلب مشروعاً مشابهاً" : "Build something similar"}</span>
                <ArrowRight className={`h-4 w-4 ${isAr ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {caseItem.url ? (
                <a
                  href={caseItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-[#edf1e6] transition-colors hover:bg-white/12"
                >
                  <span>{isAr ? "زيارة الموقع" : "Visit live"}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
