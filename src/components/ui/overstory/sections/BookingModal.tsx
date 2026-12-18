import * as React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Check, Copy, Mail, MessageSquare, X } from "lucide-react"
import { Modal, ModalBody, ModalContent } from "@/components/ui/animated-modal"
import { Carousel_003, type CarouselItem } from "@/components/ui/skiper49"
import { DEMO_PROJECTS } from "@/components/ui/scroll-stacking-projects"
import { isEmail } from "../canopy"
import { useLanguage } from "../i18n"

export interface BookingPrefill {
  services?: string[]
  budgetId?: string
  timelineId?: string
  referenceName?: string
}

export interface BookingModalProps {
  open: boolean
  triggerFrom: string | null
  brand: string
  email: string
  currency?: string
  still: boolean
  prefill?: BookingPrefill | null
  onClose: () => void
  onSwitchToMessage?: () => void
}

interface ServiceOption {
  id: string
  label: string
  detail: string
}

interface BudgetOption {
  id: string
  label: string
  note: string
}

interface TimelineOption {
  id: string
  label: string
  note: string
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: "brand",
    label: "Brand & Identity",
    detail: "Mark, typography & direction",
  },
  {
    id: "product",
    label: "Product Design (UI/UX)",
    detail: "User flows & Figma prototypes",
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    detail: "React, Next.js & motion",
  },
  {
    id: "flutter",
    label: "Mobile App (Flutter)",
    detail: "iOS & Android app builds",
  },
  {
    id: "backend",
    label: "Backend & APIs (.NET)",
    detail: "APIs, auth, billing & Postgres",
  },
  {
    id: "system",
    label: "Design System",
    detail: "Tokens & coded UI library",
  },
]

const AR_SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: "brand",
    label: "الهوية والعلامة",
    detail: "الشعار والخطوط والتوجيه",
  },
  {
    id: "product",
    label: "تصميم المنتجات",
    detail: "تدفقات UI/UX وشاشات Figma",
  },
  {
    id: "frontend",
    label: "الواجهات الأمامية",
    detail: "React و Next.js والحركة",
  },
  {
    id: "flutter",
    label: "تطبيقات الجوال",
    detail: "تطوير iOS و Android بـ Flutter",
  },
  {
    id: "backend",
    label: "الباك إند (.NET)",
    detail: "APIs وقواعد البيانات والسحابة",
  },
  {
    id: "system",
    label: "أنظمة التصميم",
    detail: "التوكنز ومكتبة المكوّنات",
  },
]

function makeBudgetOptions(currency: string, isAr: boolean): BudgetOption[] {
  const curLabel = isAr ? "ج.م" : currency.trim() || "EGP"
  if (isAr) {
    return [
      {
        id: "50k-80k",
        label: `50 – 80 ألف ${curLabel}`,
        note: "هوية وتصميم مبدئي (2–3 أسابيع)",
      },
      {
        id: "80k-120k",
        label: `80 – 120 ألف ${curLabel}`,
        note: "تصميم وواجهة أمامية (3–5 أسابيع)",
      },
      {
        id: "120k-150k",
        label: `120 – 150 ألف ${curLabel}`,
        note: "منتج MVP متكامل (4–7 أسابيع)",
      },
      {
        id: "150k-plus",
        label: `+150 ألف ${curLabel} فأكثر`,
        note: "منصة أو تطبيق جوال (6–8+ أسابيع)",
      },
    ]
  }
  return [
    {
      id: "50k-80k",
      label: `50K – 80K ${curLabel}`,
      note: "Identity & V1 screens · 2–3 wks",
    },
    {
      id: "80k-120k",
      label: `80K – 120K ${curLabel}`,
      note: "UI & frontend build · 3–5 wks",
    },
    {
      id: "120k-150k",
      label: `120K – 150K ${curLabel}`,
      note: "Full web/app MVP · 4–7 wks",
    },
    {
      id: "150k-plus",
      label: `150K+ ${curLabel}`,
      note: "Full platform / mobile · 6–8+ wks",
    },
  ]
}

const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "asap", label: "As soon as possible", note: "Within 1–2 weeks" },
  { id: "next-month", label: "Next month", note: "Within 3–5 weeks" },
  { id: "this-quarter", label: "Later this quarter", note: "Inside 1–3 months" },
  { id: "exploring", label: "Just exploring", note: "Estimate first" },
]

const AR_TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "asap", label: "في أقرب وقت", note: "خلال 1–2 أسبوع" },
  { id: "next-month", label: "الشهر القادم", note: "خلال 3–5 أسابيع" },
  { id: "this-quarter", label: "هذا الربع", note: "خلال 1–3 أشهر" },
  { id: "exploring", label: "للاستكشاف", note: "تقدير مبدئي" },
]

function suggestTrack(services: string[], budgetId: string, isAr: boolean): { title: string; detail: string } {
  if (budgetId === "150k-plus" || budgetId === "120k-150k" || services.length >= 4) {
    return isAr
      ? {
          title: "فريق متكامل متفرغ",
          detail: "تصميم وهندسة متكاملة مع تسليمات أسبوعية من الفكرة للإطلاق.",
        }
      : {
          title: "Dedicated Full-Stack Team",
          detail: "Design and engineering shipping weekly milestones from discovery to launch.",
        }
  }
  if (
    budgetId === "50k-80k" ||
    (services.length === 1 && (services[0] === "brand" || services[0] === "system"))
  ) {
    return isAr
      ? {
          title: "حزمة إطلاق مركّزة",
          detail: "نطاق سريع خلال 2–3 أسابيع بقيادة المؤسسين مباشرة وتكلفة مرنة.",
        }
      : {
          title: "Focused Launch Package",
          detail: "Rapid 2–3 week sprint led directly by the senior founders.",
        }
  }
  return isAr
    ? {
        title: "ثنائي التصميم والهندسة",
        detail: "مصمم منتجات ومهندس برمجيات يعملان معاً بمعاينة يومية.",
      }
    : {
        title: "Design + Engineering Duo",
        detail: "Product designer and senior engineer pairing with daily previews.",
      }
}

export function BookingModal({
  open,
  triggerFrom,
  brand,
  email,
  currency = "EGP",
  still,
  prefill,
  onClose,
  onSwitchToMessage,
}: BookingModalProps) {
  const { isAr } = useLanguage()
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const dialogRef = React.useRef<HTMLDivElement | null>(null)
  const lastFocusedRef = React.useRef<HTMLElement | null>(null)
  const onCloseRef = React.useRef(onClose)
  onCloseRef.current = onClose

  const serviceOptions = isAr ? AR_SERVICE_OPTIONS : SERVICE_OPTIONS
  const timelineOptions = isAr ? AR_TIMELINE_OPTIONS : TIMELINE_OPTIONS
  const budgetOptions = React.useMemo(() => makeBudgetOptions(currency, isAr), [currency, isAr])
  const carouselProjects = React.useMemo<CarouselItem[]>(
    () =>
      DEMO_PROJECTS.map((proj, idx) => ({
        id: `${proj.name}-${idx}`,
        name: isAr && proj.nameAr ? proj.nameAr : proj.name,
        summary: isAr && proj.summaryAr ? proj.summaryAr : proj.summary,
        image: proj.image,
        url: proj.url,
      })),
    [isAr],
  )

  const [selectedServices, setSelectedServices] = React.useState<string[]>(["product", "frontend"])
  const [budget, setBudget] = React.useState<string>("80k-120k")
  const [timeline, setTimeline] = React.useState<string>("asap")
  const [referencedProjects, setReferencedProjects] = React.useState<string[]>([])
  const [name, setName] = React.useState("")
  const [clientEmail, setClientEmail] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [notes, setNotes] = React.useState("")

  const [errors, setErrors] = React.useState<{
    services?: string
    name?: string
    email?: string
  }>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [copiedBrief, setCopiedBrief] = React.useState(false)
  const copyTimerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  React.useEffect(() => {
    if (!open) return
    setSubmitted(false)
    setErrors({})
    if (prefill?.services && prefill.services.length > 0) {
      setSelectedServices(prefill.services)
    } else if (triggerFrom === "work" || triggerFrom === "our-work-hero") {
      setSelectedServices(["brand", "product", "frontend"])
    }
    if (prefill?.budgetId) {
      setBudget(prefill.budgetId)
    }
    if (prefill?.timelineId) {
      setTimeline(prefill.timelineId)
    }
    if (prefill?.referenceName) {
      const refName = prefill.referenceName
      setReferencedProjects((prev) => (prev.includes(refName) ? prev : [...prev, refName]))
    }
  }, [open, triggerFrom, prefill])

  React.useEffect(() => {
    if (!open) return
    lastFocusedRef.current = document.activeElement as HTMLElement | null

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null)
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      lastFocusedRef.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  const toggleService = (id: string) => {
    setSelectedServices((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      if (next.length > 0 && errors.services) {
        setErrors((e) => ({ ...e, services: undefined }))
      }
      return next
    })
  }

  const toggleReference = (projectName: string) => {
    setReferencedProjects((prev) =>
      prev.includes(projectName)
        ? prev.filter((item) => item !== projectName)
        : [...prev, projectName],
    )
  }

  const chosenServiceObjects = React.useMemo(
    () => serviceOptions.filter((s) => selectedServices.includes(s.id)),
    [selectedServices, serviceOptions],
  )
  const chosenBudget = React.useMemo(
    () => budgetOptions.find((b) => b.id === budget) || budgetOptions[1],
    [budget, budgetOptions],
  )
  const chosenTimeline = React.useMemo(
    () => timelineOptions.find((t) => t.id === timeline) || timelineOptions[0],
    [timeline, timelineOptions],
  )
  const recommendation = React.useMemo(
    () => suggestTrack(selectedServices, budget, isAr),
    [selectedServices, budget, isAr],
  )

  const buildSummaryText = React.useCallback(() => {
    const svcList =
      chosenServiceObjects.map((s) => s.label).join("، ") || (isAr ? "غير محدد" : "Not specified")
    const refs = referencedProjects.length > 0 ? referencedProjects.join("، ") : null
    if (isAr) {
      return [
        `ملخص مشروع ${brand}`,
        `الاسم: ${name.trim() || "—"}`,
        `البريد الإلكتروني: ${clientEmail.trim() || "—"}`,
        company.trim() ? `الشركة / الرابط: ${company.trim()}` : null,
        `الخدمات: ${svcList}`,
        `الميزانية التقديرية: ${chosenBudget.label} (${chosenBudget.note})`,
        `موعد البدء: ${chosenTimeline.label} (${chosenTimeline.note})`,
        refs ? `مشاريع مرجعية: ${refs}` : null,
        notes.trim() ? `الرسالة: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    }
    return [
      `${brand} Project Scope`,
      `Name: ${name.trim() || "—"}`,
      `Email: ${clientEmail.trim() || "—"}`,
      company.trim() ? `Company / URL: ${company.trim()}` : null,
      `Services: ${svcList}`,
      `Estimated budget: ${chosenBudget.label} (${chosenBudget.note})`,
      `Start timeline: ${chosenTimeline.label} (${chosenTimeline.note})`,
      refs ? `Project style references: ${refs}` : null,
      notes.trim() ? `Message: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  }, [
    brand,
    chosenBudget.label,
    chosenBudget.note,
    chosenServiceObjects,
    chosenTimeline.label,
    chosenTimeline.note,
    clientEmail,
    company,
    isAr,
    name,
    notes,
    referencedProjects,
  ])

  const mailtoHref = React.useMemo(() => {
    const subject = encodeURIComponent(
      isAr
        ? `[${brand}] طلب مشروع — ${name.trim() || "مؤسس جديد"} (${chosenBudget.label})`
        : `[${brand}] Project Inquiry — ${name.trim() || "New Founder"} (${chosenBudget.label})`,
    )
    const body = encodeURIComponent(buildSummaryText())
    return `mailto:${email}?subject=${subject}&body=${body}`
  }, [brand, buildSummaryText, chosenBudget.label, email, isAr, name])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: typeof errors = {}
    if (selectedServices.length === 0) {
      nextErrors.services = isAr
        ? "اختر خدمة واحدة على الأقل تحتاج للمساعدة فيها."
        : "Pick at least one area you'd like help with."
    }
    if (!name.trim()) {
      nextErrors.name = isAr ? "يرجى كتابة اسمك." : "Please share your name."
    }
    if (!isEmail(clientEmail)) {
      nextErrors.email = isAr
        ? "أدخل بريداً إلكترونياً صحيحاً لنتمكن من الرد عليك."
        : "Enter a valid email address so we can reply."
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSubmitting(true)
    await new Promise((r) => window.setTimeout(r, 480))
    setSubmitting(false)
    setSubmitted(true)
    if (dialogRef.current) {
      dialogRef.current.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
    }
  }

  const handleCopyBrief = async () => {
    const text = buildSummaryText()
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      }
      setCopiedBrief(true)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopiedBrief(false), 2200)
    } catch {
      setCopiedBrief(false)
    }
  }

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        if (!next) onCloseRef.current()
      }}
    >
      <ModalBody
        dialogRef={dialogRef}
        still={still}
        hideClose
        aria-labelledby={uid + "-book-title"}
        className="w-full max-w-[1160px]"
      >
        <ModalContent>
          {/* Clean, calm modal header bar with X placed securely at the corner */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--ovs-line)] bg-[var(--ovs-card)] px-5 py-3 sm:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <span className="truncate text-[13.5px] font-semibold text-[var(--ovs-ink)]">
                {brand}
              </span>
              <span className="text-[var(--ovs-ink2)]/50" aria-hidden="true">
                /
              </span>
              <span className="truncate text-[13px] text-[var(--ovs-ink2)]">
                {submitted
                  ? isAr
                    ? "تم تجهيز ملخص المشروع"
                    : "Brief prepared"
                  : isAr
                    ? "تخطيط وبدء مشروع جديد"
                    : "Project scope & kickoff"}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {onSwitchToMessage && !submitted ? (
                <button
                  type="button"
                  onClick={() => {
                    onCloseRef.current()
                    onSwitchToMessage()
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ovs-soft,#c4dc52)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#10150d] transition-all duration-200 hover:brightness-105 hover:shadow-[0_10px_24px_-10px_rgba(196,220,82,0.5)]"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {isAr ? "سؤال سريع فقط؟ أرسل رسالة" : "Just a quick question?"}
                  </span>
                  <span className="sm:hidden">
                    {isAr ? "رسالة سريعة" : "Quick note"}
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => onCloseRef.current()}
                aria-label={isAr ? "إغلاق النافذة" : "Close modal"}
                className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] transition-colors duration-150 hover:border-transparent hover:bg-[var(--ovs-ink)] hover:text-[var(--ovs-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]"
              >
                <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {submitted ? (
            /* Confirmation View */
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-[12.5px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                    {isAr ? "تم تجهيز الرسالة · بريد مباشر" : "Message prepared · Direct email"}
                  </p>
                  <h2
                    id={uid + "-book-title"}
                    className={`mt-1.5 text-[clamp(24px,3vw,34px)] font-medium leading-[1.15] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.03em]"}`}
                  >
                    {isAr
                      ? `كل شيء جاهز يا ${name.trim().split(" ")[0]}.`
                      : `You're all set, ${name.trim().split(" ")[0]}.`}
                  </h2>
                  <p className="mt-2.5 max-w-[48ch] text-[14.5px] leading-relaxed text-[var(--ovs-ink2)]">
                    {isAr ? (
                      <>
                        تم حفظ تفاصيل مشروعك للبريد{" "}
                        <span className="font-medium text-[var(--ovs-ink)]">{clientEmail.trim()}</span>.
                        سيرد عليك أحد مؤسسي {brand} عبر البريد خلال يوم عمل واحد بخطة سبرينت مكتوبة، أو يمكنك إرسال الملخص الآن مباشرة من تطبيق البريد.
                      </>
                    ) : (
                      <>
                        We&apos;ve logged your scope for{" "}
                        <span className="font-medium text-[var(--ovs-ink)]">{clientEmail.trim()}</span>.
                        A founder at {brand} replies by email within one business day with a written
                        sprint plan, or you can send this brief straight from your mail client now.
                      </>
                    )}
                  </p>

                  <div className="mt-5 rounded-[16px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-4 sm:p-5">
                    <div className="text-[12.5px] font-medium text-[var(--ovs-ink2)]">
                      {isAr ? "ملخص نطاق المشروع" : "Project brief summary"}
                    </div>
                    <dl className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ovs-line)] pb-2.5">
                        <dt className="text-[var(--ovs-ink2)]">{isAr ? "الخدمات" : "Services"}</dt>
                        <dd className="font-medium text-end text-[var(--ovs-ink)]">
                          {chosenServiceObjects.map((s) => s.label).join(" · ")}
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ovs-line)] pb-2.5">
                        <dt className="text-[var(--ovs-ink2)]">{isAr ? "الميزانية التقديرية" : "Estimated budget"}</dt>
                        <dd className="font-medium tabular-nums text-[var(--ovs-ink)]">
                          {chosenBudget.label}
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <dt className="text-[var(--ovs-ink2)]">{isAr ? "موعد البدء" : "Start timeline"}</dt>
                        <dd className="font-medium text-[var(--ovs-ink)]">
                          {chosenTimeline.label} · {chosenTimeline.note}
                        </dd>
                      </div>
                      {referencedProjects.length > 0 ? (
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--ovs-line)] pt-2.5">
                          <dt className="text-[var(--ovs-ink2)]">{isAr ? "مرجع الأسلوب" : "Style reference"}</dt>
                          <dd className="font-medium text-end text-[var(--ovs-ink)]">
                            {referencedProjects.join(" · ")}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--ovs-ink)] px-5 text-[13.5px] font-semibold text-[var(--ovs-paper)] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{isAr ? "فتح في تطبيق البريد" : "Open in email app"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-5 text-[13.5px] font-medium text-[var(--ovs-ink)] transition-colors hover:border-[var(--ovs-ink)]"
                  >
                    <span>{isAr ? "تعديل الرسالة" : "Edit message"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-[13.5px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] transition-colors"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                        <span>{isAr ? "تم نسخ الملخص" : "Brief copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>{isAr ? "نسخ الملخص" : "Copy brief"}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onCloseRef.current()}
                    className="ms-auto text-[13.5px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] transition-colors px-2 py-1"
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--ovs-forest)] text-[#edf1e6] p-6 sm:p-8 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-s border-white/10">
                <div>
                  <p className="text-[12.5px] font-medium text-[var(--ovs-soft,#c4dc52)]">
                    {isAr ? "المسار المقترح" : "Recommended setup"}
                  </p>
                  <h3 className={`mt-2 text-[23px] font-medium leading-tight ${isAr ? "" : "tracking-[-0.02em]"}`}>
                    {recommendation.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                    {recommendation.detail}
                  </p>
                </div>

                <div className="border-t border-white/12 pt-5 text-[13px] text-white/72">
                  <p className="font-medium text-white/85">{isAr ? "الخطوات القادمة" : "What happens next"}</p>
                  <ol className="mt-3 flex flex-col gap-2.5 text-[13.5px] text-[#edf1e6]">
                    <li className="flex items-baseline gap-2.5">
                      <span className="tabular-nums font-medium text-[var(--ovs-soft,#c4dc52)]">01</span>
                      <span>
                        {isAr
                          ? "رد مباشر عبر البريد من أحد المؤسسين والقائد التقني"
                          : "Direct email reply from a senior founder & lead"}
                      </span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="tabular-nums font-medium text-[var(--ovs-soft,#c4dc52)]">02</span>
                      <span>
                        {isAr
                          ? "خطة سبرينت مكتوبة ومراحل التسليم وتقدير تكلفة مرن"
                          : "Written sprint plan, milestones & custom estimate"}
                      </span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="tabular-nums font-medium text-[var(--ovs-soft,#c4dc52)]">03</span>
                      <span>
                        {isAr
                          ? "بدء العمل عبر مساحة Slack و Figma خلال أسبوعين"
                          : "Shared Slack & Figma kickoff inside 2 weeks"}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          ) : (
            /* Main Two-Column Scope Builder + Non-Scrolling Send Message Canopy Panel */
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch flex-1 min-h-0"
            >
              {/* Left Column: Interactive Scope Builder & Contact Form */}
              <div className="order-1 lg:col-span-7 p-5 sm:p-6 lg:px-7 lg:py-5 flex flex-col justify-between gap-3.5 lg:min-h-0 lg:overflow-y-auto">
                <div>
                  <h2
                    id={uid + "-book-title"}
                    className={`text-[clamp(20px,2vw,24px)] font-medium leading-[1.2] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.025em]"}`}
                  >
                    {isAr
                      ? "أخبرنا عمّا تبنيه وأرسل لنا رسالتك."
                      : "Tell us what you're building and send a message."}
                  </h2>
                </div>

                {/* Step 1: Required Services */}
                <fieldset className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <legend className="text-[13.5px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "1. ما المجالات التي تحتاج المساعدة فيها؟" : "1. What do you need help with?"}
                    </legend>
                    <span className="text-[11.5px] text-[var(--ovs-ink2)]">
                      {isAr ? "اختر كل ما يناسبك" : "Select all that apply"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {serviceOptions.map((svc) => {
                      const active = selectedServices.includes(svc.id)
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          role="checkbox"
                          aria-checked={active}
                          onClick={() => toggleService(svc.id)}
                          className={[
                            "group flex items-start gap-2.5 px-3 py-2.5 rounded-[12px] border-[1.5px] text-start transition-colors duration-150",
                            active
                              ? "border-[var(--ovs-accent)] dark:border-[var(--ovs-soft)] bg-[color-mix(in_oklab,var(--ovs-accent)_8%,var(--ovs-card))] dark:bg-[color-mix(in_oklab,var(--ovs-soft)_12%,var(--ovs-card))]"
                              : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] hover:border-[var(--ovs-ink2)]/60",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden="true"
                            className={[
                              "mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-[5px] border-[1.75px] transition-colors duration-150",
                              active
                                ? "border-[var(--ovs-accent)] bg-[var(--ovs-accent)] text-white dark:border-[var(--ovs-soft)] dark:bg-[var(--ovs-soft)] dark:text-[#10150d]"
                                : "border-[var(--ovs-ink2)]/50 bg-[var(--ovs-card)] group-hover:border-[var(--ovs-ink)]",
                            ].join(" ")}
                          >
                            {active ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                          </span>
                          <span className="flex flex-col min-w-0">
                            <span className="text-[12.5px] font-medium text-[var(--ovs-ink)] leading-snug">
                              {svc.label}
                            </span>
                            <span className="mt-0.5 text-[11px] text-[var(--ovs-ink2)] leading-snug">
                              {svc.detail}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  {errors.services ? (
                    <p className="text-[12px] font-medium text-red-600 dark:text-[#f3a98f]" role="alert">
                      {errors.services}
                    </p>
                  ) : null}
                </fieldset>

                {/* Step 2: Estimated Project Budget */}
                <fieldset className="flex flex-col gap-2 border-t border-[var(--ovs-line)] pt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <legend className="text-[13.5px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "2. الميزانية التقديرية للمشروع" : "2. Estimated project budget"}
                    </legend>
                    <span className="text-[11.5px] text-[var(--ovs-ink2)]">
                      {isAr ? "أسعار تقريبية قابلة للتغير" : "Approx. & subject to change"}
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-2"
                    role="radiogroup"
                    aria-label={isAr ? "الميزانية التقديرية للمشروع" : "Estimated project budget"}
                  >
                    {budgetOptions.map((opt) => {
                      const active = budget === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setBudget(opt.id)}
                          className={[
                            "relative flex flex-col justify-between gap-1 overflow-hidden px-3 py-2.5 rounded-[12px] border-[1.5px] text-start transition-colors duration-150",
                            active
                              ? "border-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                              : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]/65",
                          ].join(" ")}
                        >
                          {active ? (
                            <motion.span
                              layoutId={uid + "-budget-active"}
                              transition={
                                still
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 360, damping: 30 }
                              }
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 z-0 rounded-[10px] bg-[var(--ovs-ink)]"
                            />
                          ) : null}
                          <div className="relative z-10 flex w-full items-center justify-between gap-1.5">
                            <span className="text-[12.5px] font-semibold tabular-nums">
                              {opt.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={[
                                "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.75px] transition-colors",
                                active
                                  ? "border-transparent bg-[var(--ovs-soft,#c4dc52)] text-[#10150d]"
                                  : "border-[var(--ovs-ink2)]/45 bg-[var(--ovs-card)]",
                              ].join(" ")}
                            >
                              {active ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : null}
                            </span>
                          </div>
                          <span
                            className={[
                              "relative z-10 text-[11px] leading-snug",
                              active ? "opacity-85" : "text-[var(--ovs-ink2)]",
                            ].join(" ")}
                          >
                            {opt.note}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                {/* Step 3: Start Timeline */}
                <fieldset className="flex flex-col gap-2 border-t border-[var(--ovs-line)] pt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <legend className="text-[13.5px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "3. متى تفضّل بدء العمل؟" : "3. When would you like to start?"}
                    </legend>
                    <span className="text-[11.5px] text-[var(--ovs-ink2)]">
                      {isAr ? "جاهزية الفريق" : "Team availability"}
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-2"
                    role="radiogroup"
                    aria-label={isAr ? "موعد البدء" : "Start timeline"}
                  >
                    {timelineOptions.map((opt) => {
                      const active = timeline === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setTimeline(opt.id)}
                          className={[
                            "relative flex flex-col justify-between gap-1 overflow-hidden px-3 py-2.5 rounded-[12px] border-[1.5px] text-start transition-colors duration-150",
                            active
                              ? "border-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                              : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]/65",
                          ].join(" ")}
                        >
                          {active ? (
                            <motion.span
                              layoutId={uid + "-timeline-active"}
                              transition={
                                still
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 360, damping: 30 }
                              }
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 z-0 rounded-[10px] bg-[var(--ovs-ink)]"
                            />
                          ) : null}
                          <div className="relative z-10 flex w-full items-center justify-between gap-1.5">
                            <span className="text-[12.5px] font-medium leading-snug">
                              {opt.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={[
                                "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.75px] transition-colors",
                                active
                                  ? "border-transparent bg-[var(--ovs-soft,#c4dc52)] text-[#10150d]"
                                  : "border-[var(--ovs-ink2)]/45 bg-[var(--ovs-card)]",
                              ].join(" ")}
                            >
                              {active ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : null}
                            </span>
                          </div>
                          <span
                            className={[
                              "relative z-10 text-[11px] leading-snug",
                              active ? "opacity-85" : "text-[var(--ovs-ink2)]",
                            ].join(" ")}
                          >
                            {opt.note}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                {/* Step 4: Contact Details & Message */}
                <div className="flex flex-col gap-2.5 border-t border-[var(--ovs-line)] pt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "4. بيانات التواصل ورسالتك" : "4. Contact details & message"}
                    </span>
                    <span className="text-[11.5px] text-[var(--ovs-ink2)]">
                      {isAr ? "نرد خلال يوم عمل واحد" : "Replies within 1 business day"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={uid + "-name"}
                        className="text-[12px] font-medium text-[var(--ovs-ink)]"
                      >
                        {isAr ? "اسمك" : "Your name"} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={uid + "-name"}
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                        }}
                        placeholder={isAr ? "أحمد حسام" : "Maya Okafor"}
                        className="h-10 w-full rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3 text-[13.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                      />
                      {errors.name ? (
                        <p className="text-[11.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={uid + "-email"}
                        className="text-[12px] font-medium text-[var(--ovs-ink)]"
                      >
                        {isAr ? "البريد الإلكتروني" : "Work email"} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={uid + "-email"}
                        type="email"
                        required
                        autoComplete="email"
                        value={clientEmail}
                        onChange={(e) => {
                          setClientEmail(e.target.value)
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                        }}
                        placeholder={isAr ? "name@company.com" : "maya@company.com"}
                        className="h-10 w-full rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3 text-[13.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                      />
                      {errors.email ? (
                        <p className="text-[11.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={uid + "-company"}
                        className="text-[12px] font-medium text-[var(--ovs-ink)]"
                      >
                        {isAr ? "الشركة / الرابط" : "Company / link"}{" "}
                        <span className="font-normal text-[var(--ovs-ink2)]">
                          {isAr ? "(اختياري)" : "(opt.)"}
                        </span>
                      </label>
                      <input
                        id={uid + "-company"}
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="https://scribeai.com"
                        className="h-10 w-full rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3 text-[13.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor={uid + "-notes"}
                      className="text-[12px] font-medium text-[var(--ovs-ink)]"
                    >
                      {isAr ? "رسالتك" : "Your message"}{" "}
                      <span className="font-normal text-[var(--ovs-ink2)]">
                        {isAr ? "(اختياري)" : "(optional)"}
                      </span>
                    </label>
                    <textarea
                      id={uid + "-notes"}
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isAr
                          ? "أخبرنا عن أهداف منتجك، موعد الإطلاق المتوقع، أو أي روابط Figma أو GitHub..."
                          : "Tell us about your product goals, target launch date, or existing Figma/repo links..."
                      }
                      className="h-[62px] w-full resize-none rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3 py-2 text-[13.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Non-Scrolling Forest Canopy Summary, Skiper49 Carousel & Send Message Dock */}
              <div className="order-2 lg:col-span-5 bg-[var(--ovs-forest)] text-[#edf1e6] p-5 sm:p-6 lg:px-6 lg:py-5 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-s border-white/10 lg:overflow-hidden">
                {/* Live Scope Summary */}
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-[11.5px] font-medium text-white/62">
                      {isAr ? "الباقة المقترحة" : "Recommended package"}
                    </p>
                    <div className={`mt-1 text-[19px] font-medium leading-tight text-[var(--ovs-soft,#c4dc52)] ${isAr ? "" : "tracking-[-0.02em]"}`}>
                      {recommendation.title}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-snug text-white/74">
                      {recommendation.detail}
                    </p>
                  </div>

                  <dl className="flex flex-col gap-1.5 border-y border-white/12 py-3 text-[12.5px]">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-white/62">
                        {isAr
                          ? `الخدمات (${chosenServiceObjects.length})`
                          : `Services (${chosenServiceObjects.length})`}
                      </dt>
                      <dd className="truncate font-medium text-end text-[#edf1e6]">
                        {chosenServiceObjects.length > 0
                          ? chosenServiceObjects.map((s) => s.label).join(" · ")
                          : isAr
                            ? "اختر خدمة واحدة على الأقل"
                            : "Select at least one service"}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-white/62">
                        {isAr ? "الميزانية" : "Estimated budget"}
                      </dt>
                      <motion.dd
                        key={chosenBudget.id}
                        initial={still ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="font-semibold tabular-nums text-[var(--ovs-soft,#c4dc52)]"
                      >
                        {chosenBudget.label}
                      </motion.dd>
                    </div>

                    <div className="text-[10.5px] leading-snug text-white/60">
                      {isAr
                        ? "* الأسعار تقريبية وقابلة للتغيير وفقاً لتفاصيل النطاق."
                        : "* Approximate estimate, subject to change with final scope."}
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-white/62">
                        {isAr ? "موعد البدء" : "Start timeline"}
                      </dt>
                      <motion.dd
                        key={chosenTimeline.id}
                        initial={still ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="font-medium text-end text-[#edf1e6]"
                      >
                        {chosenTimeline.label}
                      </motion.dd>
                    </div>

                    {referencedProjects.length > 0 ? (
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-white/62">
                          {isAr ? "مرجع بصري" : "Visual ref"}
                        </dt>
                        <dd className="truncate font-medium text-end text-[#edf1e6]">
                          {referencedProjects.join("، ")}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>

                {/* Skiper49 Coverflow Carousel (2s auto-advance) */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-[var(--ovs-soft,#c4dc52)]">
                      {isAr ? "نماذج من أعمالنا" : "Recent client work"}
                    </span>
                    <span className="text-[11px] text-white/55">
                      {isAr ? "يقلب كل ثانيتين · اضغط للمعاينة" : "Advances every 2s · Click to inspect"}
                    </span>
                  </div>

                  <Carousel_003
                    compact
                    loop
                    autoplay
                    autoplayDelay={2000}
                    showNavigation
                    showPagination
                    items={carouselProjects}
                    referencedNames={referencedProjects}
                    onToggleReference={toggleReference}
                  />
                </div>

                {/* Primary Send Message Dock + Direct Email */}
                <div className="flex flex-col gap-2.5 pt-2 border-t border-white/12">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--ovs-soft,#c4dc52)] px-6 text-[15px] font-semibold text-[#10150d] transition-all duration-200 hover:brightness-105 hover:shadow-[0_12px_30px_-10px_rgba(196,220,82,0.5)] disabled:opacity-60 disabled:cursor-progress"
                  >
                    <span>
                      {submitting
                        ? isAr
                          ? "جارٍ تجهيز الرسالة..."
                          : "Sending message..."
                        : isAr
                          ? "أرسل الرسالة"
                          : "Send message"}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-white/68">
                    <span>{isAr ? "أو عبر البريد المباشر" : "Or email directly"}</span>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-medium text-[#edf1e6] underline underline-offset-4 hover:text-[var(--ovs-soft,#c4dc52)] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </form>
          )}
        </ModalContent>
      </ModalBody>
    </Modal>
  )
}
