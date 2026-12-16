"use client"

import { cn } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"
import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { useLanguage } from "@/components/ui/overstory/i18n"

interface ModalContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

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
  const shellRef = useRef<HTMLDivElement | null>(null)
  const internalScrollRef = useRef<HTMLDivElement | null>(null)
  const scrollRef = externalRef ?? internalScrollRef

  const setOpenRef = useRef(setOpen)
  setOpenRef.current = setOpen

  // Lock body scroll & Escape handling strictly on `open` change
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpenRef.current(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useOutsideClick(shellRef, () => {
    if (open) setOpenRef.current(false)
  })

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="animated-modal-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: still ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="fixed inset-0 h-full w-full flex items-center justify-center z-[120] p-3 sm:p-6"
        >
          <Overlay still={still} onClick={() => setOpenRef.current(false)} />

          <motion.div
            ref={shellRef}
            dir={dir}
            role="dialog"
            aria-modal="true"
            className={cn(
              "relative z-50 flex flex-col w-full max-h-[92dvh] overflow-hidden bg-[var(--ovs-card)] text-[var(--ovs-ink)] border border-[var(--ovs-line)] dark:border-white/14 rounded-[24px] shadow-[0_32px_90px_-22px_rgba(0,0,0,0.58)]",
              className,
            )}
            initial={
              still
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    scale: 0.965,
                    y: 14,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: still
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 340,
                    damping: 30,
                    mass: 0.8,
                  },
            }}
            exit={
              still
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    scale: 0.97,
                    y: 10,
                    transition: {
                      duration: 0.18,
                      ease: [0.32, 0, 0.67, 0],
                    },
                  }
            }
            {...(rest as Record<string, unknown>)}
          >
            {!hideClose ? <CloseIcon /> : null}
            <div
              ref={scrollRef}
              style={{ overscrollBehavior: "contain" }}
              className="flex flex-col flex-1 min-h-0 overflow-y-auto overscroll-contain"
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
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

const Overlay = ({
  className,
  still,
  onClick,
}: {
  className?: string
  still?: boolean
  onClick?: () => void
}) => {
  return (
    <motion.div
      aria-hidden="true"
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: still ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        transition: { duration: still ? 0 : 0.18, ease: [0.32, 0, 0.67, 0] },
      }}
      className={cn(
        "fixed inset-0 h-full w-full bg-black/62 backdrop-blur-md z-40",
        className,
      )}
    />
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
