import * as React from "react"
import { motion } from "framer-motion"
import { Check, Copy, Mail } from "lucide-react"
import { Modal, ModalBody, ModalContent } from "@/components/ui/animated-modal"
import { ThreeDPhotoCarousel, type CarouselItem } from "@/components/ui/3d-carousel"
import { DEMO_PROJECTS } from "@/components/ui/scroll-stacking-projects"
import { isEmail } from "../canopy"
import { Arrow } from "../marks"
import { useLanguage } from "../i18n"

export interface BookingModalProps {
  open: boolean
  triggerFrom: string | null
  brand: string
  email: string
  currency?: string
  still: boolean
  onClose: () => void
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
    detail: "Naming, visual mark, typography & launch direction",
  },
  {
    id: "product",
    label: "Product Design (UI/UX)",
    detail: "User flows, high-fidelity Figma screens & prototypes",
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    detail: "Production React, Next.js, TypeScript & motion",
  },
  {
    id: "flutter",
    label: "Mobile App (Flutter)",
    detail: "Cross-platform iOS & Android product builds",
  },
  {
    id: "backend",
    label: "Backend & APIs (.NET)",
    detail: "Core APIs, auth, billing, Postgres & cloud setup",
  },
  {
    id: "system",
    label: "Design System",
    detail: "Tokens, coded UI library & team documentation",
  },
]

const AR_SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: "brand",
    label: "الهوية والعلامة التجارية",
    detail: "التسمية، الشعار البصري، الخطوط وتوجيه الإطلاق",
  },
  {
    id: "product",
    label: "تصميم المنتجات (UI/UX)",
    detail: "تدفقات المستخدم، شاشات Figma ونماذج تفاعلية",
  },
  {
    id: "frontend",
    label: "تطوير الواجهات الأمامية",
    detail: "برمجة React و Next.js و TypeScript وحركات تفاعلية",
  },
  {
    id: "flutter",
    label: "تطبيقات الجوال (Flutter)",
    detail: "بناء تطبيقات iOS و Android عالية الأداء",
  },
  {
    id: "backend",
    label: "الباك إند وواجهات البرمجة (.NET)",
    detail: "APIs، المصادقة، الفوترة، Postgres والبنية السحابية",
  },
  {
    id: "system",
    label: "أنظمة التصميم",
    detail: "التوكنز، مكتبة مكوّنات مبرمجة وتوثيق للفريق",
  },
]

function makeBudgetOptions(currency: string, isAr: boolean): BudgetOption[] {
  if (isAr) {
    return [
      {
        id: "under-10k",
        label: `أقل من ${currency}10k`,
        note: "مراجعة تجربة المستخدم، تحديث واجهة أو ميزة واحدة (1–2 أسبوع)",
      },
      {
        id: "10k-25k",
        label: `${currency}10k – ${currency}25k`,
        note: "هوية وموقع أو تصميم وبرمجة واجهة V1 (2–4 أسابيع)",
      },
      {
        id: "25k-50k",
        label: `${currency}25k – ${currency}50k`,
        note: "منتج ويب أو موبايل MVP متكامل مع الباك إند (4–8 أسابيع)",
      },
      {
        id: "50k-plus",
        label: `${currency}50k+`,
        note: "فريق سينيور متفرغ للتطوير المستمر (شهرين فأكثر)",
      },
    ]
  }
  return [
    {
      id: "under-10k",
      label: `Under ${currency}10k`,
      note: "UX audit, UI refresh, or single feature (1–2 weeks)",
    },
    {
      id: "10k-25k",
      label: `${currency}10k – ${currency}25k`,
      note: "Brand + site or V1 product UI & frontend (2–4 weeks)",
    },
    {
      id: "25k-50k",
      label: `${currency}25k – ${currency}50k`,
      note: "Full web or mobile MVP with backend (4–8 weeks)",
    },
    {
      id: "50k-plus",
      label: `${currency}50k+`,
      note: "Dedicated senior team for ongoing builds (2+ months)",
    },
  ]
}

const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "asap", label: "As soon as possible", note: "Start within 1–2 weeks" },
  { id: "next-month", label: "Next month", note: "Kick off in 3–5 weeks" },
  { id: "this-quarter", label: "Later this quarter", note: "Flexible inside 1–3 months" },
  { id: "exploring", label: "Just exploring", note: "Looking for an estimate first" },
]

const AR_TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "asap", label: "في أقرب وقت ممكن", note: "البدء خلال أسبوع إلى أسبوعين" },
  { id: "next-month", label: "الشهر القادم", note: "الانطلاق خلال 3 إلى 5 أسابيع" },
  { id: "this-quarter", label: "لاحقاً هذا الربع", note: "مرونة خلال 1 إلى 3 أشهر" },
  { id: "exploring", label: "للاستكشاف فقط", note: "نبحث عن تقدير مبدئي للتكلفة" },
]

function suggestTrack(services: string[], budgetId: string, isAr: boolean): { title: string; detail: string } {
  if (budgetId === "50k-plus" || services.length >= 4) {
    return isAr
      ? {
          title: "فريق متكامل متفرغ",
          detail: "فريق متعدد التخصصات للتصميم والهندسة يسلّم نتائج أسبوعية متكاملة.",
        }
      : {
          title: "Dedicated Full-Stack Team",
          detail: "Multi-discipline design & engineering crew shipping weekly milestones together.",
        }
  }
  if (
    budgetId === "under-10k" ||
    (services.length === 1 && (services[0] === "brand" || services[0] === "system"))
  ) {
    return isAr
      ? {
          title: "حزمة إطلاق مركّزة",
          detail: "نطاق عمل محدد وسريع خلال 1–3 أسابيع بقيادة المؤسسين السينيور مباشرة.",
        }
      : {
          title: "Focused Launch Package",
          detail: "Tight 1–3 week fixed-scope build led directly by senior founders.",
        }
  }
  return isAr
    ? {
        title: "ثنائي التصميم والهندسة",
        detail: "مصمم منتجات ومهندس سينيور يعملان معاً جنباً إلى جنب مع معاينة يومية.",
      }
    : {
        title: "Design + Engineering Duo",
        detail: "Product designer and senior engineer working side-by-side with daily previews.",
      }
}

export function BookingModal({
  open,
  triggerFrom,
  brand,
  email,
  currency = "$",
  still,
  onClose,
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
        name: proj.name,
        summary: proj.summary,
        image: proj.image,
        url: proj.url,
      })),
    [],
  )

  const [selectedServices, setSelectedServices] = React.useState<string[]>(["product", "frontend"])
  const [budget, setBudget] = React.useState<string>("10k-25k")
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

  // Pre-seed sensible defaults when opening from specific sections
  React.useEffect(() => {
    if (!open) return
    setSubmitted(false)
    setErrors({})
    if (triggerFrom === "work" || triggerFrom === "our-work-hero") {
      setSelectedServices(["brand", "product", "frontend"])
    }
  }, [open, triggerFrom])

  // Restore focus & trap Tab navigation inside dialog strictly when `open` changes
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
    await new Promise((r) => window.setTimeout(r, 500))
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
        aria-labelledby={uid + "-book-title"}
        className="w-full max-w-[1060px] max-h-[92svh] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.55)]"
      >
        <ModalContent>

            {submitted ? (
              /* Confirmation View */
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-8">
                  <div>
                    <p className={`text-[13px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] ${isAr ? "" : "tracking-[0.02em]"}`}>
                      {isAr ? "تم تجهيز الرسالة · بريد مباشر" : "Message prepared · Direct email"}
                    </p>
                    <h2
                      id={uid + "-book-title"}
                      className={`mt-2 text-[clamp(28px,3.4vw,42px)] font-medium leading-[1.12] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.04em]"}`}
                    >
                      {isAr
                        ? `كل شيء جاهز يا ${name.trim().split(" ")[0]}.`
                        : `You're all set, ${name.trim().split(" ")[0]}.`}
                    </h2>
                    <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-[var(--ovs-ink2)]">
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

                    <div className="mt-7 rounded-[18px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-5">
                      <div className="text-[13px] font-medium text-[var(--ovs-ink2)]">
                        {isAr ? "ملخص نطاق المشروع" : "Project brief summary"}
                      </div>
                      <dl className="mt-3.5 flex flex-col gap-3 text-[14px]">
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
                    <a href={mailtoHref} className="ovs-btn ovs-btn-dark">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{isAr ? "فتح في تطبيق البريد" : "Open in email app"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="ovs-btn ovs-btn-line"
                    >
                      <span>{isAr ? "تعديل الرسالة" : "Edit message"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 px-3 py-2 text-[13.5px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] transition-colors"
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

                <div className="lg:col-span-5 bg-[var(--ovs-forest)] text-[#edf1e6] p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-s border-[rgba(237,241,230,0.12)]">
                  <div>
                    <p className="text-[13px] font-medium text-[var(--ovs-soft)]">
                      {isAr ? "المسار المقترح" : "Recommended setup"}
                    </p>
                    <h3 className={`mt-2 text-[26px] font-medium leading-tight ${isAr ? "" : "tracking-[-0.03em]"}`}>
                      {recommendation.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[rgba(237,241,230,0.76)]">
                      {recommendation.detail}
                    </p>
                  </div>

                  <div className="border-t border-[rgba(237,241,230,0.14)] pt-5 text-[13.5px] text-[rgba(237,241,230,0.72)]">
                    <p>{isAr ? "الخطوات القادمة" : "What happens next"}</p>
                    <ol className="mt-3 flex flex-col gap-2.5 text-[14px] text-[#edf1e6]">
                      <li className="flex items-baseline gap-2.5">
                        <span className="tabular-nums text-[var(--ovs-soft)]">01</span>
                        <span>
                          {isAr
                            ? "رد مباشر عبر البريد من أحد المؤسسين والقائد التقني"
                            : "Direct email reply from a senior founder & lead"}
                        </span>
                      </li>
                      <li className="flex items-baseline gap-2.5">
                        <span className="tabular-nums text-[var(--ovs-soft)]">02</span>
                        <span>
                          {isAr
                            ? "خطة سبرينت مكتوبة ومراحل التسليم وتسعير واضح"
                            : "Written sprint plan, milestones & fixed quote"}
                        </span>
                      </li>
                      <li className="flex items-baseline gap-2.5">
                        <span className="tabular-nums text-[var(--ovs-soft)]">03</span>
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
              /* Interactive Form View */
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12">
                {/* Right visual project showcase + live scope canopy column */}
                <div className="order-2 lg:order-2 lg:col-span-5 bg-[var(--ovs-forest)] text-[#edf1e6] p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-s border-[rgba(237,241,230,0.12)]">
                  <div className="flex flex-col gap-5">
                    {/* Shipped Projects 3D Carousel */}
                    <div className="flex flex-col gap-2">
                      <div className="pe-10">
                        <span className={`text-[12.5px] font-medium text-[var(--ovs-soft)] ${isAr ? "" : "tracking-[0.02em]"}`}>
                          {isAr ? "مشاريع قمنا ببنائها" : "Projects we've built"}
                        </span>
                      </div>

                      <ThreeDPhotoCarousel
                        compact
                        items={carouselProjects}
                        referencedNames={referencedProjects}
                        onToggleReference={toggleReference}
                      />
                    </div>

                    {/* Live Scope Summary */}
                    <div className="border-t border-[rgba(237,241,230,0.14)] pt-4">
                      <p className="text-[12.5px] font-medium text-[rgba(237,241,230,0.68)]">
                        {isAr ? "الباقة المقترحة" : "Recommended package"}
                      </p>
                      <div className={`mt-1 text-[22px] font-medium leading-tight text-[var(--ovs-soft)] ${isAr ? "" : "tracking-[-0.03em]"}`}>
                        {recommendation.title}
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[rgba(237,241,230,0.76)]">
                        {recommendation.detail}
                      </p>
                    </div>

                    <dl className="flex flex-col gap-2.5 border-y border-[rgba(237,241,230,0.14)] py-4 text-[13.5px]">
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-[12px] text-[rgba(237,241,230,0.62)]">
                          {isAr
                            ? `الخدمات المختارة (${chosenServiceObjects.length})`
                            : `Selected services (${chosenServiceObjects.length})`}
                        </dt>
                        <dd className="font-medium text-[#edf1e6] leading-snug">
                          {chosenServiceObjects.length > 0
                            ? chosenServiceObjects.map((s) => s.label).join(" · ")
                            : isAr
                              ? "اختر خدمة واحدة على الأقل"
                              : "Select at least one service"}
                        </dd>
                      </div>

                      <div className="flex items-baseline justify-between gap-4 pt-2 border-t border-[rgba(237,241,230,0.1)]">
                        <dt className="text-[rgba(237,241,230,0.68)]">
                          {isAr ? "الميزانية التقديرية" : "Estimated budget"}
                        </dt>
                        <motion.dd
                          key={chosenBudget.id}
                          initial={still ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="font-semibold tabular-nums text-[var(--ovs-soft)]"
                        >
                          {chosenBudget.label}
                        </motion.dd>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[rgba(237,241,230,0.68)]">
                          {isAr ? "موعد البدء" : "Start timeline"}
                        </dt>
                        <motion.dd
                          key={chosenTimeline.id}
                          initial={still ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="font-medium text-end text-[#edf1e6]"
                        >
                          {chosenTimeline.label}
                        </motion.dd>
                      </div>

                      {referencedProjects.length > 0 ? (
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-[rgba(237,241,230,0.68)]">
                            {isAr ? "مرجع بصري" : "Visual ref"}
                          </dt>
                          <dd className="font-medium text-end text-[#edf1e6]">
                            {referencedProjects.join("، ")}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>

                  {/* Primary Submit + Direct Email */}
                  <div className="flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="ovs-btn ovs-btn-lime ovs-btn-xl w-full"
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
                      <Arrow />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[rgba(237,241,230,0.72)]">
                      <span>{isAr ? "بريد مباشر" : "Direct email"}</span>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#edf1e6] underline underline-offset-4 hover:text-[var(--ovs-soft)] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{email}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Left interactive scope builder & founder message form */}
                <div className="order-1 lg:order-1 lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
                  <div className="pe-10 lg:pe-0">
                    <p className={`text-[13px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] ${isAr ? "" : "tracking-[0.02em]"}`}>
                      {isAr ? `ابدأ مشروعاً · ${brand}` : `Start a project · ${brand}`}
                    </p>
                    <h2
                      id={uid + "-book-title"}
                      className={`mt-1.5 text-[clamp(24px,2.8vw,34px)] font-medium leading-[1.14] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.04em]"}`}
                    >
                      {isAr
                        ? "أخبرنا عمّا تبنيه وأرسل لنا رسالتك."
                        : "Tell us what you're building and send a message."}
                    </h2>
                  </div>

                  {/* Step 1: Required Services */}
                  <fieldset className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <legend className="text-[14.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "1. ما المجالات التي تحتاج المساعدة فيها؟" : "1. What do you need help with?"}
                      </legend>
                      <span className="text-[12.5px] text-[var(--ovs-ink2)]">
                        {isAr ? "اختر كل ما يناسبك" : "Select all that apply"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {serviceOptions.map((svc) => {
                        const active = selectedServices.includes(svc.id)
                        return (
                          <motion.button
                            key={svc.id}
                            type="button"
                            role="checkbox"
                            aria-checked={active}
                            whileHover={still ? undefined : { y: -1 }}
                            whileTap={still ? undefined : { scale: 0.985 }}
                            onClick={() => toggleService(svc.id)}
                            className={[
                              "group flex items-start gap-3.5 p-4 rounded-[14px] border-[1.5px] text-start transition-all duration-150",
                              active
                                ? "border-[var(--ovs-accent)] dark:border-[var(--ovs-soft)] bg-[color-mix(in_oklab,var(--ovs-accent)_8%,var(--ovs-card))] dark:bg-[color-mix(in_oklab,var(--ovs-soft)_11%,var(--ovs-card))] shadow-[0_8px_20px_-12px_color-mix(in_oklab,var(--ovs-accent)_45%,transparent)]"
                                : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] hover:border-[var(--ovs-ink2)]/60",
                            ].join(" ")}
                          >
                            <span
                              aria-hidden="true"
                              className={[
                                "mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border-2 transition-all duration-150",
                                active
                                  ? "border-[var(--ovs-accent)] bg-[var(--ovs-accent)] text-white shadow-[0_0_0_3px_color-mix(in_oklab,var(--ovs-accent)_18%,transparent)] dark:border-[var(--ovs-soft)] dark:bg-[var(--ovs-soft)] dark:text-[#10150d] dark:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ovs-soft)_22%,transparent)]"
                                  : "border-[var(--ovs-ink2)]/55 bg-[var(--ovs-card)] group-hover:border-[var(--ovs-ink)]",
                              ].join(" ")}
                            >
                              {active ? (
                                <motion.span
                                  initial={still ? false : { scale: 0.3, rotate: -18, opacity: 0 }}
                                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                  transition={{ type: "spring", stiffness: 450, damping: 22 }}
                                  className="flex items-center justify-center"
                                >
                                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                </motion.span>
                              ) : null}
                            </span>
                            <span className="flex flex-col gap-0.5 min-w-0">
                              <span className="text-[14px] font-medium text-[var(--ovs-ink)] leading-snug">
                                {svc.label}
                              </span>
                              <span className="text-[12.5px] text-[var(--ovs-ink2)] leading-snug">
                                {svc.detail}
                              </span>
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>
                    {errors.services ? (
                      <p className="text-[13px] font-medium text-red-600 dark:text-[#f3a98f]" role="alert">
                        {errors.services}
                      </p>
                    ) : null}
                  </fieldset>

                  {/* Step 2: Estimated Project Budget */}
                  <fieldset className="flex flex-col gap-2.5 border-t border-[var(--ovs-line)] pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <legend className="text-[14.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "2. الميزانية التقديرية للمشروع" : "2. Estimated project budget"}
                      </legend>
                      <span className="text-[12.5px] text-[var(--ovs-ink2)]">
                        {isAr
                          ? "نطاق تقريبي يساعدنا على اقتراح الفريق الأنسب"
                          : "Ballpark range — helps us suggest the right team"}
                      </span>
                    </div>

                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      role="radiogroup"
                      aria-label={isAr ? "الميزانية التقديرية للمشروع" : "Estimated project budget"}
                    >
                      {budgetOptions.map((opt) => {
                        const active = budget === opt.id
                        return (
                          <motion.button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            whileHover={still ? undefined : { y: -2 }}
                            whileTap={still ? undefined : { scale: 0.98 }}
                            onClick={() => setBudget(opt.id)}
                            className={[
                              "relative flex flex-col justify-between gap-1.5 overflow-hidden p-4 rounded-[14px] border-[1.5px] text-start transition-colors duration-150",
                              active
                                ? "border-[var(--ovs-ink)] text-[var(--ovs-paper)] shadow-[0_12px_26px_-14px_rgba(16,21,13,0.55)]"
                                : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]/70",
                            ].join(" ")}
                          >
                            {active ? (
                              <motion.span
                                layoutId={uid + "-budget-active"}
                                transition={
                                  still
                                    ? { duration: 0 }
                                    : { type: "spring", stiffness: 360, damping: 28 }
                                }
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-0 rounded-[12px] bg-[var(--ovs-ink)]"
                              />
                            ) : null}
                            <div className="relative z-10 flex w-full items-center justify-between gap-2">
                              <span className="text-[15px] font-semibold tabular-nums whitespace-nowrap">
                                {opt.label}
                              </span>
                              <span
                                aria-hidden="true"
                                className={[
                                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                                  active
                                    ? "border-transparent bg-[var(--ovs-soft)] text-[#10150d] dark:bg-[var(--ovs-accent)] dark:text-white"
                                    : "border-[var(--ovs-ink2)]/45 bg-[var(--ovs-card)]",
                                ].join(" ")}
                              >
                                {active ? (
                                  <motion.span
                                    initial={still ? false : { scale: 0.3, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                                    className="flex items-center justify-center"
                                  >
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  </motion.span>
                                ) : null}
                              </span>
                            </div>
                            <span
                              className={[
                                "relative z-10 text-[12.5px] leading-snug",
                                active ? "opacity-85" : "text-[var(--ovs-ink2)]",
                              ].join(" ")}
                            >
                              {opt.note}
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Step 3: When would you like to start? */}
                  <fieldset className="flex flex-col gap-2.5 border-t border-[var(--ovs-line)] pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <legend className="text-[14.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "3. متى تفضّل بدء العمل؟" : "3. When would you like to start?"}
                      </legend>
                      <span className="text-[12.5px] text-[var(--ovs-ink2)]">
                        {isAr ? "يساعدنا في التحقق من جاهزية الفريق" : "Helps us check team availability"}
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      role="radiogroup"
                      aria-label={isAr ? "موعد البدء" : "Start timeline"}
                    >
                      {timelineOptions.map((opt) => {
                        const active = timeline === opt.id
                        return (
                          <motion.button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            whileHover={still ? undefined : { y: -2 }}
                            whileTap={still ? undefined : { scale: 0.98 }}
                            onClick={() => setTimeline(opt.id)}
                            className={[
                              "relative flex flex-col justify-between gap-1.5 overflow-hidden p-4 rounded-[14px] border-[1.5px] text-start transition-colors duration-150",
                              active
                                ? "border-[var(--ovs-ink)] text-[var(--ovs-paper)] shadow-[0_12px_26px_-14px_rgba(16,21,13,0.55)]"
                                : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]/70",
                            ].join(" ")}
                          >
                            {active ? (
                              <motion.span
                                layoutId={uid + "-timeline-active"}
                                transition={
                                  still
                                    ? { duration: 0 }
                                    : { type: "spring", stiffness: 360, damping: 28 }
                                }
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-0 rounded-[12px] bg-[var(--ovs-ink)]"
                              />
                            ) : null}
                            <div className="relative z-10 flex w-full items-center justify-between gap-2">
                              <span className="text-[14.5px] font-medium leading-snug">
                                {opt.label}
                              </span>
                              <span
                                aria-hidden="true"
                                className={[
                                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                                  active
                                    ? "border-transparent bg-[var(--ovs-soft)] text-[#10150d] dark:bg-[var(--ovs-accent)] dark:text-white"
                                    : "border-[var(--ovs-ink2)]/45 bg-[var(--ovs-card)]",
                                ].join(" ")}
                              >
                                {active ? (
                                  <motion.span
                                    initial={still ? false : { scale: 0.3, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                                    className="flex items-center justify-center"
                                  >
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  </motion.span>
                                ) : null}
                              </span>
                            </div>
                            <span
                              className={[
                                "relative z-10 text-[12px] leading-snug",
                                active ? "opacity-80" : "text-[var(--ovs-ink2)]",
                              ].join(" ")}
                            >
                              {opt.note}
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Step 4: Founder Details & Message */}
                  <div className="flex flex-col gap-4 border-t border-[var(--ovs-line)] pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[14.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "4. بيانات التواصل ورسالتك" : "4. Your contact details & message"}
                      </span>
                      <span className="text-[12.5px] text-[var(--ovs-ink2)]">
                        {isAr ? "نرد بالبريد خلال يوم عمل واحد" : "We reply by email within 1 business day"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={uid + "-name"}
                          className="text-[13.5px] font-medium text-[var(--ovs-ink)]"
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
                          className="h-11 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/60"
                        />
                        {errors.name ? (
                          <p className="text-[12.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={uid + "-email"}
                          className="text-[13.5px] font-medium text-[var(--ovs-ink)]"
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
                          className="h-11 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/60"
                        />
                        {errors.email ? (
                          <p className="text-[12.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={uid + "-company"}
                        className="text-[13.5px] font-medium text-[var(--ovs-ink)]"
                      >
                        {isAr ? "اسم الشركة أو رابط المنتج" : "Company or product link"}{" "}
                        <span className="font-normal text-[var(--ovs-ink2)]">
                          {isAr ? "(اختياري)" : "(optional)"}
                        </span>
                      </label>
                      <input
                        id={uid + "-company"}
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="https://scribeai.com"
                        className="h-11 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/60"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={uid + "-notes"}
                        className="text-[13.5px] font-medium text-[var(--ovs-ink)]"
                      >
                        {isAr ? "رسالتك" : "Your message"}{" "}
                        <span className="font-normal text-[var(--ovs-ink2)]">
                          {isAr ? "(اختياري)" : "(optional)"}
                        </span>
                      </label>
                      <textarea
                        id={uid + "-notes"}
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isAr
                            ? "أخبرنا عن أهداف منتجك، موعد الإطلاق المتوقع، أو أي روابط Figma أو GitHub..."
                            : "Tell us about your product goals, target launch date, or existing Figma/repo links..."
                        }
                        className="w-full resize-y rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 py-2.5 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                      />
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
