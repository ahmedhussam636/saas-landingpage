"use client"

import { cn } from "@/lib/utils"
import { gsap } from "gsap"
import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { useLanguage } from "@/components/ui/overstory/i18n"

const useIsoLayout = typeof window !== "undefined" ? React.useLayoutEffect : useEffect

interface ModalContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

// Shared scroll-lock counter so switching between two modals never drops scroll lock early
let activeScrollLocks = 0
let savedBodyStyles: { overflow: string; paddingRight: string } | null = null

function acquireBodyScrollLock() {
  if (typeof window === "undefined") return
  if (activeScrollLocks === 0) {
    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    savedBodyStyles = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    }
    document.body.style.overflow = "hidden"
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
  }
  activeScrollLocks += 1
}

function releaseBodyScrollLock() {
  if (typeof window === "undefined" || activeScrollLocks === 0) return
  activeScrollLocks -= 1
  if (activeScrollLocks === 0 && savedBodyStyles) {
    document.body.style.overflow = savedBodyStyles.overflow
    document.body.style.paddingRight = savedBodyStyles.paddingRight
    savedBodyStyles = null
  }
}

/* ============================================================================
   macOS Genie Effect SVG Clip-Path Keyframes (normalized 0..1 objectBoundingBox)
   Topology (14 points -> 28 numbers):
     0: tl (top-left)          1: tr (top-right)
     2: r1 (right upper c1)    3: r2 (right upper c2)    4: rm (right mid)
     5: r3 (right lower c1)    6: r4 (right lower c2)    7: br (bottom-right)
     8: bl (bottom-left)
     9: l1 (left lower c1)    10: l2 (left lower c2)    11: lm (left mid)
    12: l3 (left upper c1)    13: l4 (left upper c2)
   ============================================================================ */

type GenieShape = readonly number[]

// step-0: Full expanded modal rectangle (0..1)
const GENIE_STEP_0: GenieShape = [
  0.0, 0.0, 1.0, 0.0,
  1.0, 0.16, 1.0, 0.34, 1.0, 0.5,
  1.0, 0.66, 1.0, 0.84, 1.0, 1.0,
  0.0, 1.0,
  0.0, 0.84, 0.0, 0.66, 0.0, 0.5,
  0.0, 0.34, 0.0, 0.16,
]

// step-2: Iconic macOS Genie curved S-funnel (wide flaring top -> pinched bottom neck)
const GENIE_STEP_2: GenieShape = [
  0.03, 0.06, 0.97, 0.06,
  0.95, 0.24, 0.86, 0.38, 0.77, 0.52,
  0.67, 0.68, 0.65, 0.84, 0.65, 0.96,
  0.35, 0.96,
  0.35, 0.84, 0.33, 0.68, 0.23, 0.52,
  0.14, 0.38, 0.05, 0.24,
]

// step-3: Collapsed compact pill at bottom-center
const GENIE_STEP_3: GenieShape = [
  0.34, 0.9, 0.66, 0.9,
  0.66, 0.92, 0.66, 0.94, 0.66, 0.95,
  0.66, 0.97, 0.66, 0.99, 0.66, 1.0,
  0.34, 1.0,
  0.34, 0.99, 0.34, 0.97, 0.34, 0.95,
  0.34, 0.94, 0.34, 0.92,
]

function buildGeniePath(from: GenieShape, to: GenieShape, t: number): string {
  const c = Math.max(0, Math.min(1, t))
  const n = (i: number) => (from[i] + (to[i] - from[i]) * c).toFixed(4)
  return (
    `M ${n(0)} ${n(1)} ` +
    `L ${n(2)} ${n(3)} ` +
    `C ${n(4)} ${n(5)} ${n(6)} ${n(7)} ${n(8)} ${n(9)} ` +
    `C ${n(10)} ${n(11)} ${n(12)} ${n(13)} ${n(14)} ${n(15)} ` +
    `L ${n(16)} ${n(17)} ` +
    `C ${n(18)} ${n(19)} ${n(20)} ${n(21)} ${n(22)} ${n(23)} ` +
    `C ${n(24)} ${n(25)} ${n(26)} ${n(27)} ${n(0)} ${n(1)} Z`
  )
}

/** Smooth continuous 3-stage path blend: a -> mid -> b over u in [0, 1] */
function sampleThreeStageGenie(a: GenieShape, mid: GenieShape, b: GenieShape, u: number): string {
  const c = Math.max(0, Math.min(1, u))
  if (c <= 0.5) {
    return buildGeniePath(a, mid, c * 2)
  }
  return buildGeniePath(mid, b, (c - 0.5) * 2)
}

export const ModalProvider = ({
  children,
  open: controlledOpen,
  onOpenChange,
}: {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) => {
  const [internalOpen, setInternalOpen] = useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  return (
    <ModalContext.Provider value={{ open, setOpen }}>
      {children}
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider")
  }
  return context
}

export function Modal({
  children,
  open,
  onOpenChange,
}: {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <ModalProvider open={open} onOpenChange={onOpenChange}>
      {children}
    </ModalProvider>
  )
}

export const ModalTrigger = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  const { setOpen } = useModal()
  return (
    <button
      type="button"
      className={cn(
        "px-4 py-2 rounded-md text-black dark:text-white text-center relative overflow-hidden",
        className,
      )}
      onClick={() => setOpen(true)}
    >
      {children}
    </button>
  )
}

export const ModalBody = ({
  children,
  className,
  still = false,
  hideClose = false,
  dialogRef: externalRef,
  ...rest
}: {
  children: ReactNode
  className?: string
  still?: boolean
  hideClose?: boolean
  dialogRef?: React.RefObject<HTMLDivElement | null>
} & React.HTMLAttributes<HTMLDivElement>) => {
  const { open, setOpen } = useModal()
  const { dir } = useLanguage()
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "")
  const clipId = `ovs-genie-clip-${rawId}`

  const [rendered, setRendered] = useState(open)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)
  const shellRef = useRef<HTMLDivElement | null>(null)
  const innerRef = useRef<HTMLDivElement | null>(null)
  const clipPathElRef = useRef<SVGPathElement | null>(null)
  const internalScrollRef = useRef<HTMLDivElement | null>(null)
  const scrollRef = externalRef ?? internalScrollRef

  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const hasLockedScrollRef = useRef(false)
  const setOpenRef = useRef(setOpen)
  setOpenRef.current = setOpen

  // Keep modal mounted while opening or closing animation runs
  useEffect(() => {
    if (open) setRendered(true)
  }, [open])

  // Acquire scroll lock as soon as modal is mounted; release only when fully unmounted
  useEffect(() => {
    if (rendered && !hasLockedScrollRef.current) {
      acquireBodyScrollLock()
      hasLockedScrollRef.current = true
    } else if (!rendered && hasLockedScrollRef.current) {
      releaseBodyScrollLock()
      hasLockedScrollRef.current = false
    }
  }, [rendered])

  useEffect(() => {
    return () => {
      tlRef.current?.kill()
      if (hasLockedScrollRef.current) {
        releaseBodyScrollLock()
        hasLockedScrollRef.current = false
      }
    }
  }, [])

  // Escape key dismissal while open
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpenRef.current(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  // macOS Genie Effect Open & Close Choreography (useLayoutEffect avoids any 1-frame flash)
  useIsoLayout(() => {
    if (!rendered) return
    const overlay = overlayRef.current
    const frame = frameRef.current
    const shell = shellRef.current
    const inner = innerRef.current
    const pathEl = clipPathElRef.current
    if (!overlay || !frame || !shell || !inner || !pathEl) return

    tlRef.current?.kill()

    if (still) {
      shell.style.clipPath = ""
      if (open) {
        gsap.set(overlay, { opacity: 1 })
        gsap.set(frame, { opacity: 1, y: 0, scaleY: 1 })
        gsap.set(inner, { opacity: 1, y: 0 })
      } else {
        setRendered(false)
      }
      return
    }

    const tl = gsap.timeline()
    tlRef.current = tl

    if (open) {
      // Open: step-3 (bottom pill) -> step-2 (curved Genie funnel) -> step-0 (full modal)
      const morph = { u: 0 }
      pathEl.setAttribute("d", sampleThreeStageGenie(GENIE_STEP_3, GENIE_STEP_2, GENIE_STEP_0, 0))
      shell.style.clipPath = `url(#${clipId})`

      gsap.set(overlay, { opacity: 0 })
      gsap.set(frame, { opacity: 0, y: 20, scaleY: 0.96, transformOrigin: "50% 100%" })
      gsap.set(inner, { opacity: 0, y: 8 })

      tl.to(overlay, { opacity: 1, duration: 0.38, ease: "power2.out" }, 0)
        .to(frame, { opacity: 1, y: 0, scaleY: 1, duration: 0.44, ease: "power3.out" }, 0)
        .to(
          morph,
          {
            u: 1,
            duration: 0.46,
            ease: "power2.inOut",
            onUpdate: () => {
              pathEl.setAttribute("d", sampleThreeStageGenie(GENIE_STEP_3, GENIE_STEP_2, GENIE_STEP_0, morph.u))
            },
          },
          0.02,
        )
        .to(inner, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.28)
        .add(() => {
          shell.style.clipPath = ""
        })
    } else {
      // Close: fade content -> slight upward lift/squash -> step-0 -> step-2 (Genie funnel) -> step-3 (bottom pill)
      const morph = { u: 0 }
      pathEl.setAttribute("d", sampleThreeStageGenie(GENIE_STEP_0, GENIE_STEP_2, GENIE_STEP_3, 0))
      shell.style.clipPath = `url(#${clipId})`

      gsap.set(frame, { transformOrigin: "50% 100%" })

      tl.to(inner, { opacity: 0, y: 6, duration: 0.14, ease: "power2.in" }, 0)
        .to(frame, { y: -14, scaleY: 0.92, duration: 0.16, ease: "power2.out" }, 0.04)
        .to(
          morph,
          {
            u: 1,
            duration: 0.44,
            ease: "power2.inOut",
            onUpdate: () => {
              pathEl.setAttribute("d", sampleThreeStageGenie(GENIE_STEP_0, GENIE_STEP_2, GENIE_STEP_3, morph.u))
            },
          },
          0.12,
        )
        .to(frame, { y: 26, scaleY: 1, opacity: 0, duration: 0.28, ease: "power3.in" }, 0.28)
        .to(overlay, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0.24)
        .add(() => {
          shell.style.clipPath = ""
          setRendered(false)
        })
    }

    return () => {
      tl.kill()
    }
  }, [open, rendered, still, clipId])

  useOutsideClick(shellRef, () => {
    if (open) setOpenRef.current(false)
  })

  if (!rendered) return null

  return (
    <div
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 h-full w-full flex items-center justify-center z-[120] p-3 sm:p-6"
    >
      {/* Hidden SVG clipPath definition driving the true curved macOS Genie morph */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path ref={clipPathElRef} d={buildGeniePath(GENIE_STEP_0, GENIE_STEP_0, 0)} />
          </clipPath>
        </defs>
      </svg>

      {/* Backdrop overlay */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        onClick={() => setOpenRef.current(false)}
        className="fixed inset-0 h-full w-full bg-black/58 backdrop-blur-[5px] will-change-[opacity] z-40"
      />

      {/* Shadow + transform carrier so drop-shadow hugs the Genie curve during morph */}
      <div
        ref={frameRef}
        className={cn(
          "relative z-50 w-full flex flex-col will-change-[transform,opacity] drop-shadow-[0_32px_64px_rgba(0,0,0,0.48)]",
          className,
        )}
      >
        <div
          ref={shellRef}
          dir={dir}
          role="dialog"
          aria-modal="true"
          className="relative flex flex-col w-full max-h-[92dvh] overflow-hidden bg-[var(--ovs-card)] text-[var(--ovs-ink)] border border-[var(--ovs-line)] dark:border-white/14 rounded-[26px]"
          {...rest}
        >
          {!hideClose ? <CloseIcon /> : null}
          <div
            ref={(node) => {
              innerRef.current = node
              if (scrollRef) {
                ;(scrollRef as React.MutableRefObject<HTMLDivElement | null>).current = node
              }
            }}
            style={{ overscrollBehavior: "contain" }}
            className="flex flex-col flex-1 min-h-0 overflow-y-auto overscroll-contain will-change-[transform,opacity]"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export const ModalContent = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  return (
    <div className={cn("flex flex-col flex-1 min-h-0", className)}>
      {children}
    </div>
  )
}

export const ModalFooter = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-3 p-4 bg-[var(--ovs-card2)] border-t border-[var(--ovs-line)]",
        className,
      )}
    >
      {children}
    </div>
  )
}

const CloseIcon = () => {
  const { setOpen } = useModal()
  const { isAr } = useLanguage()
  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      aria-label={isAr ? "إغلاق النافذة" : "Close modal"}
      className="absolute top-3.5 end-3.5 z-40 group flex h-9 w-9 items-center justify-center rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] transition-colors duration-150 hover:border-transparent hover:bg-[var(--ovs-ink)] hover:text-[var(--ovs-paper)]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 group-hover:rotate-90 transition-transform duration-200"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M18 6l-12 12" />
        <path d="M6 6l12 12" />
      </svg>
    </button>
  )
}

export const useOutsideClick = (
  ref: React.RefObject<HTMLDivElement | null>,
  callback: (event: MouseEvent | TouchEvent) => void,
) => {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement | null
      if (!ref.current || (target && ref.current.contains(target))) {
        return
      }
      // Do not dismiss underlying modal when interacting with a portaled carousel lightbox
      if (target?.closest?.('[data-carousel-lightbox="true"]')) {
        return
      }
      callbackRef.current(event)
    }

    document.addEventListener("mousedown", listener)
    document.addEventListener("touchstart", listener)

    return () => {
      document.removeEventListener("mousedown", listener)
      document.removeEventListener("touchstart", listener)
    }
  }, [ref])
}
