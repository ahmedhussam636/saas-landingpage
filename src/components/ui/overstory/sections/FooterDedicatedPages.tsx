import * as React from "react"
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Copy,
  Layers,
  Mail,
  Palette,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import { useLanguage } from "../i18n"
import { Arrow, Kicker, Split } from "../marks"
import { isEmail } from "../canopy"

export type CapabilitySlug = "brand-identity" | "product-design" | "design-systems" | "engineering"

interface PageHeaderBarProps {
  kickerNum: string
  kickerText: string
  title: string
  lede: string
  uid: string
  sectionKey: string
  go: (href?: string) => (e?: React.MouseEvent) => void
  book?: (from: string) => (e: React.MouseEvent) => void
  ctaLabel?: string
  switchLinks?: Array<{ label: string; href: string; active?: boolean }>
}

function SubpageHeader({
  kickerNum,
  kickerText,
  title,
  lede,
  uid,
  sectionKey,
  go,
  book,
  ctaLabel,
  switchLinks,
}: PageHeaderBarProps) {
  const { isAr } = useLanguage()
  return (
    <section
      className="ovs-sec ovs-manifesto"
      style={{
        paddingTop: "clamp(96px, 11.5vw, 152px)",
        paddingBottom: "clamp(32px, 4.5vw, 56px)",
      }}
      data-sec={sectionKey}
      aria-labelledby={uid + "-subpage-h"}
    >
      <div className="ovs-wrap">
        <div className="ovs-page-top">
          <a href="/" onClick={go("/")} className="ovs-back">
            <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
            <span>{isAr ? "الرئيسية" : "Home"}</span>
          </a>

          {switchLinks && switchLinks.length > 0 ? (
            <nav className="ovs-legal-switch" aria-label={isAr ? "التنقل السريع" : "Section switcher"}>
              {switchLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={go(item.href)}
                  aria-current={item.active ? "page" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>

        <Kicker n={kickerNum} text={kickerText} />
        <span id={uid + "-subpage-h"} className="block [text-wrap:balance]">
          <Split text={title} className="ovs-h2 ovs-h2-wide" />
        </span>
        <p className="ovs-lede mt-5 max-w-[58ch]">{lede}</p>

        {book && ctaLabel ? (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" className="ovs-btn ovs-btn-dark whitespace-nowrap shrink-0" onClick={book(sectionKey)}>
              <span>{ctaLabel}</span>
              <Arrow />
            </button>
            <a href="/work" onClick={go("/work")} className="ovs-btn ovs-btn-line whitespace-nowrap shrink-0">
              <span>{isAr ? "استعرض أعمالنا" : "Explore our work"}</span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}

/* ============================================================================
   1. SERVICES PAGE — Interactive Sprint Configurator & Comparison Matrix
   ============================================================================ */

interface ServiceTrack {
  id: string
  name: { en: string; ar: string }
  tagline: { en: string; ar: string }
  baseWeeks: number
  baseBudgetK: number
  pod: { en: string; ar: string }
  milestones: { en: string[]; ar: string[] }
}

const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: "launch",
    name: { en: "Launch Sprint", ar: "سبرينت الإطلاق السريع" },
    tagline: {
      en: "Identity, landing site, and clickable product prototype ready for investors or launch week.",
      ar: "هوية بصرية كاملة، موقع إطلاق عالي التحويل، ونموذج منتج تفاعلي جاهز للمستثمرين.",
    },
    baseWeeks: 3,
    baseBudgetK: 50,
    pod: { en: "2 Senior Designers + 1 Frontend Lead", ar: "مصممان خبيران + مهندس واجهات" },
    milestones: {
      en: ["Week 1: Positioning, visual direction & logo system", "Week 2: High-fidelity product flows & UI kit", "Week 3: Production launch site + Figma handover"],
      ar: ["الأسبوع 1: التموضع والتوجه البصري ونظام الشعار", "الأسبوع 2: تدفقات المنتج وواجهة الاستخدام", "الأسبوع 3: موقع الإطلاق الإنتاجي وتسليم Figma"],
    },
  },
  {
    id: "mvp",
    name: { en: "Full MVP Build", ar: "بناء النسخة الأولى (MVP)" },
    tagline: {
      en: "Design + production TypeScript web app and backend APIs shipped straight into your GitHub.",
      ar: "تصميم وتطوير تطبيق ويب إنتاجي بـ TypeScript مع الـ APIs مباشرة في مستودعك.",
    },
    baseWeeks: 6,
    baseBudgetK: 95,
    pod: { en: "1 Product Designer + 2 Full-Stack Engineers", ar: "مصمم منتج + مهندسان Full-Stack" },
    milestones: {
      en: ["Weeks 1–2: Architecture, UX flows & interactive prototype", "Weeks 3–4: Auth, core product workflows & design system", "Weeks 5–6: Billing, QA, performance audit & production deploy"],
      ar: ["الأسابيع 1–2: هيكلة النظام وتجربة المستخدم والنموذج التفاعلي", "الأسابيع 3–4: المصادقة والوظائف الأساسية ونظام التصميم", "الأسابيع 5–6: الدفع والاختبارات وتحسين الأداء والإطلاق"],
    },
  },
  {
    id: "scale",
    name: { en: "Scale-Up & Mobile Pod", ar: "فريق التوسع وتطبيقات الجوال" },
    tagline: {
      en: "Web + Flutter mobile + .NET backend scaling for teams expanding rapidly across MENA & global markets.",
      ar: "توسيع المنصة عبر الويب وتطبيقات Flutter وخوادم .NET للفرق سريعة النمو.",
    },
    baseWeeks: 8,
    baseBudgetK: 150,
    pod: { en: "Full 5-Specialist Codly Pod", ar: "فريق كودلي الكامل (5 متخصصين)" },
    milestones: {
      en: ["Weeks 1–2: System audit, multi-platform tokens & API contracts", "Weeks 3–6: Parallel web, Flutter iOS/Android & .NET execution", "Weeks 7–8: Store releases, observability & team handover"],
      ar: ["الأسابيع 1–2: تدقيق النظام وتوحيد التوكنز وعقود الـ API", "الأسابيع 3–6: تنفيذ متوازٍ للويب وFlutter و.NET", "الأسابيع 7–8: النشر على المتاجر والمراقبة والتسليم"],
    },
  },
]

const SERVICE_ADDONS = [
  { id: "rtl", label: { en: "Full Arabic RTL Parity", ar: "دعم العربية RTL بالكامل" }, weeks: 0.5, budgetK: 5 },
  { id: "flutter", label: { en: "Flutter iOS + Android", ar: "تطبيق Flutter للجوال" }, weeks: 2, budgetK: 18 },
  { id: "ai", label: { en: "AI Copilot / LLM Flows", ar: "دمج الذكاء الاصطناعي" }, weeks: 1, budgetK: 12 },
  { id: "ds", label: { en: "Synced Design System", ar: "نظام تصميم متكامل" }, weeks: 1, budgetK: 10 },
]

export function StudioServicesPage({
  uid,
  go,
  book,
}: {
  uid: string
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  const [trackId, setTrackId] = React.useState("mvp")
  const [addons, setAddons] = React.useState<string[]>(["rtl"])

  const track = SERVICE_TRACKS.find((t) => t.id === trackId) || SERVICE_TRACKS[1]
  const toggleAddon = (id: string) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const extraWeeks = addons.reduce((acc, id) => acc + (SERVICE_ADDONS.find((a) => a.id === id)?.weeks || 0), 0)
  const extraK = addons.reduce((acc, id) => acc + (SERVICE_ADDONS.find((a) => a.id === id)?.budgetK || 0), 0)
  const totalWeeks = Math.round((track.baseWeeks + extraWeeks) * 2) / 2
  const minBudget = track.baseBudgetK
  const maxBudget = track.baseBudgetK + extraK
  const hasMoreSuffix = track.id === "scale" || maxBudget >= 150

  const phaseBreakdown = React.useMemo(() => {
    const d = Math.max(15, Math.round((track.id === "launch" ? 20 : 16)))
    const u = Math.max(20, Math.round(track.id === "launch" ? 40 : 28))
    const e = Math.max(30, 100 - d - u - 14)
    const q = 100 - d - u - e
    return [
      { key: "disc", label: isAr ? "الاستكشاف" : "Scope", pct: d, color: "bg-white/45" },
      { key: "des", label: isAr ? "التصميم" : "Design", pct: u, color: "bg-[#9ec246]" },
      { key: "eng", label: isAr ? "الهندسة" : "Build", pct: e, color: "bg-[var(--ovs-soft,#c4dc52)]" },
      { key: "qa", label: isAr ? "الإطلاق" : "Launch", pct: q, color: "bg-white/80" },
    ]
  }, [isAr, track.id])

  const selectedAddonNames = addons
    .map((id) => SERVICE_ADDONS.find((a) => a.id === id))
    .filter(Boolean)
    .map((a) => (isAr ? a!.label.ar : a!.label.en))

  const compareRows = [
    {
      label: isAr ? "زمن إطلاق النسخة الأولى" : "Time to shipped v1",
      agency: isAr ? "4 – 6 أشهر" : "4–6 months",
      freelancer: isAr ? "غير مضمون" : "Unpredictable",
      codly: isAr ? "3 – 8 أسابيع" : "3–8 weeks",
    },
    {
      label: isAr ? "من ينفّذ فعلياً؟" : "Who builds your product?",
      agency: isAr ? "مدير حساب + مطورون مبتدئون" : "Account manager + juniors",
      freelancer: isAr ? "فرد واحد بتخصص محدود" : "Single specialist bottleneck",
      codly: isAr ? "فريق خبراء مباشر (تصميم + كود)" : "Senior founders pairing directly",
    },
    {
      label: isAr ? "ملكية الكود والملفات" : "IP & repository ownership",
      agency: isAr ? "عند السداد النهائي" : "Locked until final invoice",
      freelancer: isAr ? "ملفات متفرقة" : "Fragmented files",
      codly: isAr ? "100% في حساباتك من اليوم الأول" : "100% in your accounts Day 1",
    },
    {
      label: isAr ? "التسعير والوضوح" : "Pricing transparency",
      agency: isAr ? "فواتير إضافية ومفاجآت" : "Change-order surprises",
      freelancer: isAr ? "ساعات غير محدودة" : "Hourly scope creep",
      codly: isAr ? "نطاق تقريبي (50–150+ ألف ج.م) قابل للتغير" : "Approx. 50K–150K+ EGP (varies by scope)",
    },
  ]

  const capabilityCards: Array<{ num: string; slug: CapabilitySlug; icon: React.ReactNode; title: string; desc: string; tag: string }> = [
    {
      num: "01",
      slug: "brand-identity",
      icon: <Palette className="h-5 w-5" />,
      title: isAr ? "الهوية والعلامة التجارية" : "Brand & Identity",
      desc: isAr ? "شعارات، أنظمة ألوان، وخطوط ثنائية اللغة تصنع هيبة فورية لمنتجك." : "Marks, typography & visual systems built for instant founder credibility.",
      tag: isAr ? "2–3 أسابيع" : "2–3 wks",
    },
    {
      num: "02",
      slug: "product-design",
      icon: <Compass className="h-5 w-5" />,
      title: isAr ? "تصميم المنتجات (UI/UX)" : "Product Design",
      desc: isAr ? "تدفقات استخدام ونماذج Figma تفاعلية تغطي كل حالة قبل البرمجة." : "High-craft interfaces, onboarding flows & tested Figma prototypes.",
      tag: isAr ? "3–5 أسابيع" : "3–5 wks",
    },
    {
      num: "03",
      slug: "design-systems",
      icon: <Layers className="h-5 w-5" />,
      title: isAr ? "أنظمة التصميم" : "Design Systems",
      desc: isAr ? "مكونات React و Tailwind متطابقة 1:1 مع متغيرات Figma." : "Accessible React primitives synced 1:1 with semantic Figma tokens.",
      tag: isAr ? "3–4 أسابيع" : "3–4 wks",
    },
    {
      num: "04",
      slug: "engineering",
      icon: <Code2 className="h-5 w-5" />,
      title: isAr ? "الهندسة المتكاملة" : "Full-Stack Engineering",
      desc: isAr ? "تطبيقات React و Next.js وجوال Flutter وخوادم .NET جاهزة للإنتاج." : "Production React/Next.js web, Flutter mobile & scalable .NET APIs.",
      tag: isAr ? "4–8 أسابيع" : "4–8 wks",
    },
  ]

  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="services"
        kickerNum="01"
        kickerText={isAr ? "مُصمِّم السبرينت والباقات" : "Sprint configurator & capabilities"}
        title={isAr ? "صمّم مسار الإطلاق المناسب لمرحلة منتجك." : "Configure the exact sprint your product stage needs."}
        lede={
          isAr
            ? "اختر المسار الأساسي وأضف الوحدات المطلوبة لتشاهد فوراً المدة المتوقعة، التشكيلة المثالية للفريق، وخارطة التسليم الأسبوعية."
            : "Pick a core engagement track and toggle add-ons below to preview your pod composition, timeline, and weekly milestone plan."
        }
        ctaLabel={isAr ? "احجز هذا المسار" : "Book this track"}
        go={go}
        book={book}
        switchLinks={[
          { label: isAr ? "الخدمات" : "Services", href: "/services", active: true },
          { label: isAr ? "كيف نعمل" : "How we work", href: "/process" },
          { label: isAr ? "تواصل معنا" : "Contact", href: "/contact" },
        ]}
      />

      {/* Interactive Sprint Configurator */}
      <section className="ovs-sec" style={{ paddingTop: "clamp(16px, 2.5vw, 32px)" }}>
        <div className="ovs-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Configurator Workspace */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Step 1: Core Track Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label={isAr ? "اختر مسار العمل" : "Select sprint track"}>
                {SERVICE_TRACKS.map((item) => {
                  const active = item.id === trackId
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTrackId(item.id)}
                      className={[
                        "group relative flex flex-col justify-between gap-3 rounded-[20px] border p-4 sm:p-5 text-start transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]",
                        active
                          ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                          : "border-[var(--ovs-line)] bg-[var(--ovs-card)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]",
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-medium tabular-nums opacity-70">
                          {isAr ? `${item.baseWeeks} أسابيع` : `${item.baseWeeks} weeks`}
                        </span>
                        <span
                          className={[
                            "h-2.5 w-2.5 rounded-full transition-transform duration-200",
                            active ? "bg-[var(--ovs-soft,#c4dc52)] scale-100" : "bg-[var(--ovs-line)] scale-75 group-hover:scale-95",
                          ].join(" ")}
                        />
                      </div>
                      <div>
                        <div className="text-[16px] font-semibold leading-snug">
                          {isAr ? item.name.ar : item.name.en}
                        </div>
                        <div className="mt-1.5 text-[12.5px] font-medium tabular-nums opacity-75">
                          {isAr ? `يبدأ تقريباً من ${item.baseBudgetK} ألف ج.م` : `From ~${item.baseBudgetK}K EGP`}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Step 2 & 3 Unified Configuration Sheet */}
              <div className="rounded-[24px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] overflow-hidden">
                {/* Modules Section */}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-[15px] font-semibold text-[var(--ovs-ink)]">
                      {isAr ? "وحدات إضافية اختيارية" : "Optional sprint modules"}
                    </h2>
                    <span className="text-[12px] text-[var(--ovs-ink2)] tabular-nums">
                      {isAr ? `${addons.length} محددة` : `${addons.length} selected`}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] text-[var(--ovs-ink2)]">
                    {isAr
                      ? "فعّل أي وحدة تحتاجها وسيُحدَّث المخطط الزمني والميزانية مباشرة."
                      : "Toggle any capability to dynamically adjust timeline and investment."}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICE_ADDONS.map((addon) => {
                      const selected = addons.includes(addon.id)
                      const wkText = isAr ? `+${addon.weeks} أسبوع` : `+${addon.weeks} wk`
                      const kText = isAr ? `+${addon.budgetK} ألف` : `+${addon.budgetK}K`
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleAddon(addon.id)}
                          className={[
                            "flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-start transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]",
                            selected
                              ? "border-[var(--ovs-accent)] bg-[color-mix(in_oklab,var(--ovs-soft)_18%,var(--ovs-card))] text-[var(--ovs-ink)]"
                              : "border-[var(--ovs-line)] bg-[var(--ovs-paper)] text-[var(--ovs-ink2)] hover:border-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)]",
                          ].join(" ")}
                        >
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium text-[var(--ovs-ink)] truncate">
                              {isAr ? addon.label.ar : addon.label.en}
                            </div>
                            <div className="mt-0.5 text-[11.5px] text-[var(--ovs-ink2)] tabular-nums">
                              {wkText} · {kText}
                            </div>
                          </div>
                          <span
                            className={[
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              selected
                                ? "border-[var(--ovs-accent)] bg-[var(--ovs-accent)] text-[#edf1e6] dark:border-[var(--ovs-soft)] dark:bg-[var(--ovs-soft)] dark:text-[#10150d]"
                                : "border-[var(--ovs-line)] text-transparent",
                            ].join(" ")}
                          >
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Hairline-divided Milestone Cadence */}
                <div className="border-t border-[var(--ovs-line)] p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[var(--ovs-ink)]">
                      {isAr ? "خارطة التسليم لهذا المسار" : "Milestone delivery cadence"}
                    </h3>
                    <span className="text-[12px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                      {isAr ? track.name.ar : track.name.en}
                    </span>
                  </div>

                  <ol className="mt-4 divide-y divide-[var(--ovs-line)]">
                    {(isAr ? track.milestones.ar : track.milestones.en).map((m, idx) => (
                      <li key={m} className="flex items-baseline gap-4 py-3.5 first:pt-1 last:pb-0 text-[14px] leading-relaxed text-[var(--ovs-ink2)]">
                        <span className="font-mono text-[12px] font-semibold text-[var(--ovs-ink)] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-[var(--ovs-ink)]">{m}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Sticky Live Blueprint Summary Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-[24px] bg-[var(--ovs-forest)] text-[#edf1e6] p-6 sm:p-8 flex flex-col justify-between gap-6 border border-white/10">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--ovs-soft,#c4dc52)]">
                  <span>{isAr ? "مخطط السبرينت الحي" : "Live sprint blueprint"}</span>
                  <span className="font-mono text-white/60 tabular-nums">
                    {isAr ? `${track.baseWeeks}–${totalWeeks} أسبوع` : `${track.baseWeeks}–${totalWeeks} wks`}
                  </span>
                </div>

                <h2 className="mt-3 text-[26px] sm:text-[28px] font-medium leading-tight tracking-[-0.02em]">
                  {isAr ? track.name.ar : track.name.en}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                  {isAr ? track.tagline.ar : track.tagline.en}
                </p>

                {/* Metrics Strip */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/15 py-5">
                  <div>
                    <div className="text-[12px] text-white/60">{isAr ? "المدة التقديرية" : "Estimated window"}</div>
                    <div className="mt-1 text-[24px] font-semibold tabular-nums text-[var(--ovs-soft,#c4dc52)]">
                      {isAr ? `${totalWeeks} أسابيع` : `${totalWeeks} wks`}
                    </div>
                  </div>
                  <div className="border-s border-white/15 ps-4">
                    <div className="text-[12px] text-white/60">
                      {isAr ? "النطاق التقريبي" : "Approx. range"}
                    </div>
                    <div className="mt-1 text-[20px] sm:text-[22px] font-semibold tabular-nums text-white">
                      {minBudget === maxBudget
                        ? isAr
                          ? `~${minBudget}${hasMoreSuffix ? "+" : ""} ألف ج.م`
                          : `~${minBudget}K${hasMoreSuffix ? "+" : ""} EGP`
                        : isAr
                          ? `~${minBudget}–${maxBudget}${hasMoreSuffix ? "+" : ""} ألف`
                          : `~${minBudget}K–${maxBudget}K${hasMoreSuffix ? "+" : ""} EGP`}
                    </div>
                  </div>
                </div>

                {/* Proportional Phase Breakdown Bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[12px] text-white/65 mb-2">
                    <span>{isAr ? "توزيع مراحل التنفيذ" : "Execution effort split"}</span>
                    <span className="tabular-nums">{isAr ? "4 مراحل متتابعة" : "4 phases"}</span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10 gap-0.5">
                    {phaseBreakdown.map((seg) => (
                      <div
                        key={seg.key}
                        className={`${seg.color} transition-all duration-300`}
                        style={{ width: `${seg.pct}%` }}
                        title={`${seg.label}: ${seg.pct}%`}
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-white/70 tabular-nums">
                    {phaseBreakdown.map((seg) => (
                      <span key={seg.key} className="inline-flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${seg.color}`} />
                        <span>
                          {seg.label} {seg.pct}%
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dedicated Pod + Active Modules Readout */}
                <dl className="mt-5 space-y-3 border-t border-white/12 pt-5 text-[13.5px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-white/60 shrink-0">{isAr ? "الفريق المخصص" : "Dedicated pod"}</dt>
                    <dd className="font-medium text-white text-end">{isAr ? track.pod.ar : track.pod.en}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-white/60 shrink-0">{isAr ? "الوحدات المفعّلة" : "Active modules"}</dt>
                    <dd className="text-white/85 text-end">
                      {selectedAddonNames.length > 0
                        ? selectedAddonNames.join(" · ")
                        : isAr
                          ? "النطاق الأساسي فقط"
                          : "Core sprint only"}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 rounded-[12px] border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/75">
                  {isAr
                    ? "ملاحظة: جميع الأسعار والمدد المعروضة تقريبية وقابلة للتغيير بالزيادة أو النقصان حسب حجم النطاق والمتطلبات النهائية."
                    : "Note: All prices and timelines shown are approximate estimates and are subject to change based on final project scope."}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={book("services-configurator")}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--ovs-soft,#c4dc52)] px-6 text-[14.5px] font-semibold text-[#10150d] transition-opacity hover:opacity-90 whitespace-nowrap"
                >
                  <span>{isAr ? "اطلب عرض سعر مخصص لهذا المسار" : "Request custom estimate for this track"}</span>
                  <Arrow />
                </button>
                <a
                  href="/process"
                  onClick={go("/process")}
                  className="inline-flex items-center justify-center gap-1.5 py-1 text-[13px] font-medium text-white/75 hover:text-white transition-colors"
                >
                  <span>{isAr ? "استعرض جدول العمل الأسبوعي بالتفصيل" : "Inspect the 8-week playbook"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </a>
              </div>
            </aside>
          </div>

          {/* 4 Capability Deep-Link Cards — Unboxed Editorial Metadata */}
          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[var(--ovs-ink)]">
                {isAr ? "تعمّق في كل تخصص على حدة" : "Explore individual capabilities"}
              </h2>
              <span className="text-[13px] text-[var(--ovs-ink2)]">
                {isAr ? "معاينات تفاعلية ومعايير جودة لكل مسار" : "Interactive playgrounds & deliverable checklists"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {capabilityCards.map((c) => (
                <a
                  key={c.slug}
                  href={"/" + c.slug}
                  onClick={go("/" + c.slug)}
                  className="group flex flex-col justify-between gap-6 rounded-[20px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--ovs-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">{c.icon}</span>
                      <span className="text-[12px] font-medium tabular-nums text-[var(--ovs-ink2)]">
                        {c.num} · {c.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[17px] font-semibold text-[var(--ovs-ink)]">{c.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ovs-ink2)]">{c.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ovs-ink)] pt-3 border-t border-[var(--ovs-line)]">
                    <span>{isAr ? "استكشف التخصص" : "Explore capability"}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Comparison Matrix — Desktop Table + Mobile Stacked Cards */}
          <div className="mt-14 rounded-[24px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-[var(--ovs-line)] flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[var(--ovs-ink)]">
                {isAr ? "لماذا يختار المؤسسون نموذج كودلي؟" : "How Codly compares to agencies and freelancers"}
              </h2>
              <span className="text-[12.5px] text-[var(--ovs-ink2)]">
                {isAr ? "مقارنة عملية مباشرة" : "Direct side-by-side breakdown"}
              </span>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-start text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink2)]">
                    <th className="p-4 sm:px-6 text-start font-medium">{isAr ? "المعيار" : "Dimension"}</th>
                    <th className="p-4 sm:px-6 text-start font-medium">{isAr ? "الوكالات التقليدية" : "Traditional agency"}</th>
                    <th className="p-4 sm:px-6 text-start font-medium">{isAr ? "مستقل منفرد" : "Solo freelancer"}</th>
                    <th className="p-4 sm:px-6 text-start font-semibold text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] bg-[color-mix(in_oklab,var(--ovs-soft)_10%,transparent)]">
                      {isAr ? "فريق كودلي" : "Codly senior pod"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.label} className="border-b last:border-b-0 border-[var(--ovs-line)]">
                      <td className="p-4 sm:px-6 font-medium text-[var(--ovs-ink)]">{row.label}</td>
                      <td className="p-4 sm:px-6 text-[var(--ovs-ink2)]">{row.agency}</td>
                      <td className="p-4 sm:px-6 text-[var(--ovs-ink2)]">{row.freelancer}</td>
                      <td className="p-4 sm:px-6 font-semibold text-[var(--ovs-ink)] bg-[color-mix(in_oklab,var(--ovs-soft)_10%,transparent)]">
                        {row.codly}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Comparison Rows */}
            <div className="md:hidden divide-y divide-[var(--ovs-line)]">
              {compareRows.map((row) => (
                <div key={row.label} className="p-5 flex flex-col gap-3">
                  <div className="text-[15px] font-semibold text-[var(--ovs-ink)]">{row.label}</div>
                  <div className="rounded-[14px] bg-[color-mix(in_oklab,var(--ovs-soft)_16%,var(--ovs-paper))] border border-[var(--ovs-accent)]/30 p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                      {isAr ? "فريق كودلي" : "Codly senior pod"}
                    </div>
                    <div className="mt-1 text-[14px] font-semibold text-[var(--ovs-ink)]">{row.codly}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[12.5px] pt-1">
                    <div>
                      <div className="text-[var(--ovs-ink2)]">{isAr ? "الوكالات" : "Agency"}</div>
                      <div className="mt-0.5 font-medium text-[var(--ovs-ink)]">{row.agency}</div>
                    </div>
                    <div>
                      <div className="text-[var(--ovs-ink2)]">{isAr ? "مستقل" : "Freelancer"}</div>
                      <div className="mt-0.5 font-medium text-[var(--ovs-ink)]">{row.freelancer}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================================================================
   2. PROCESS PAGE — Interactive 8-Week Mission Control & Weekly Rhythm
   ============================================================================ */

interface WeekStage {
  week: string
  phase: { en: string; ar: string }
  title: { en: string; ar: string }
  summary: { en: string; ar: string }
  artifacts: { en: string[]; ar: string[] }
  fridayDemo: { en: string; ar: string }
}

const SPRINT_WEEKS: WeekStage[] = [
  {
    week: "W1",
    phase: { en: "Discovery", ar: "الاستكشاف" },
    title: { en: "Product Surgery & Scope Lock", ar: "تفكيك المشكلة وتثبيت النطاق" },
    summary: {
      en: "We map core user loops, cut non-essential scope, and align on architecture and fixed deliverables.",
      ar: "نرسم التدفقات الأساسية للمستخدم، نزيل التعقيد الزائد، ونثبّت الهيكل المعماري والمخرجات بدقة.",
    },
    artifacts: {
      en: ["User journey & IA map", "Technical stack & database schema", "Fixed milestone plan"],
      ar: ["خريطة رحلة المستخدم والمعمارية", "مخطط قواعد البيانات والـ API", "جدول التسليم الأسبوعي الثابت"],
    },
    fridayDemo: { en: "Signed-off product blueprint & clickable wireframe walkthrough", ar: "مخطط منتج معتمد مع نموذج أولي تفاعلي" },
  },
  {
    week: "W2",
    phase: { en: "Visual Direction", ar: "التوجه البصري" },
    title: { en: "Identity, Tokens & Key Screens", ar: "الهوية ونظام التوكنز والشاشات المحورية" },
    summary: {
      en: "Two distinct visual directions narrowed into one sharp system covering light, dark, and RTL/LTR.",
      ar: "نختبر اتجاهين بصريين ثم نثبّت نظام تصميم متكامل للوضع الفاتح والداكن والعربية والإنجليزية.",
    },
    artifacts: {
      en: ["Color, typography & spacing tokens", "Hero & primary dashboard screens", "Component spec starter"],
      ar: ["توكنز الألوان والخطوط والمسافات", "الشاشة الرئيسية ولوحة التحكم الأساسية", "نواة مكتبة المكونات"],
    },
    fridayDemo: { en: "Interactive Figma prototype of the core user flow", ar: "نموذج Figma تفاعلي للرحلة الأساسية للمستخدم" },
  },
  {
    week: "W3–4",
    phase: { en: "Parallel Build", ar: "البناء المتوازي" },
    title: { en: "Live Staging Link & Core Engineering", ar: "رابط معاينة حي والبرمجة الأساسية" },
    summary: {
      en: "Designers and engineers pair in the same repo. You click through real deployed builds every single day.",
      ar: "المصممون والمهندسون يعملون داخل نفس المستودع، وتستلم رابط معاينة حياً يتحدث يومياً.",
    },
    artifacts: {
      en: ["Production repo + CI/CD preview URLs", "Auth, onboarding & core CRUD flows", "Coded accessible component library"],
      ar: ["مستودع الكود مع روابط معاينة تلقائية", "المصادقة والوظائف الجوهرية للمنتج", "مكتبة مكونات برمجية قياسية"],
    },
    fridayDemo: { en: "Working end-to-end product running on live staging", ar: "نسخة حية قابلة للتجربة الكاملة على رابط المعاينة" },
  },
  {
    week: "W5–6",
    phase: { en: "Integration & Mobile", ar: "التكامل والجوال" },
    title: { en: "APIs, Payments, AI & Flutter Parity", ar: "الربط البرمجي، الدفع، ونسخ الجوال" },
    summary: {
      en: "Real data pipelines, subscriptions, notifications, and optional Flutter mobile builds wired cleanly.",
      ar: "ربط البيانات الحقيقية، أنظمة الدفع، الإشعارات، وتطبيقات Flutter بأداء سلس.",
    },
    artifacts: {
      en: ["Scalable .NET / TypeScript endpoints", "Stripe / local billing integration", "Edge-case & empty-state polish"],
      ar: ["واجهات .NET أو TypeScript إنتاجية", "دمج بوابات الدفع والاشتراكات", "تغطية حالات الخطأ والفراغ بدقة"],
    },
    fridayDemo: { en: "Feature-complete beta tested on desktop & real phones", ar: "نسخة Beta مكتملة ومختبرة على الويب والهواتف الحقيقية" },
  },
  {
    week: "W7–8",
    phase: { en: "Launch & Handover", ar: "الإطلاق والتسليم" },
    title: { en: "Core Web Vitals, Launch & Full Ownership", ar: "تدقيق السرعة، الإطلاق، والملكية الكاملة" },
    summary: {
      en: "We optimize LCP/INP/CLS, verify security & SEO, ship to production, and record walkthroughs for your team.",
      ar: "نحسّن مؤشرات السرعة والأداء والـ SEO، نطلق على النطاق الإنتاجي، ونسجّل شروحات كاملة لفريقك.",
    },
    artifacts: {
      en: ["Core Web Vitals & accessibility pass", "Production launch & monitoring", "Full Figma + GitHub ownership handover"],
      ar: ["اختبار Core Web Vitals وإتاحة الوصول", "النشر الإنتاجي ومراقبة الاستقرار", "تسليم كامل للمستودع وملفات Figma"],
    },
    fridayDemo: { en: "Public launch + recorded engineering & design documentation", ar: "الإطلاق الرسمي + توثيق مرئي ومكتوب للكود والتصميم" },
  },
]

export function StudioProcessPage({
  uid,
  go,
  book,
}: {
  uid: string
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  const [weekIdx, setWeekIdx] = React.useState(0)
  const current = SPRINT_WEEKS[weekIdx]
  const progressPct = ((weekIdx + 1) / SPRINT_WEEKS.length) * 100

  const weeklyRhythm = [
    {
      day: isAr ? "الأحد / الإثنين" : "Sun / Mon",
      title: isAr ? "تثبيت أهداف الأسبوع" : "Sprint lock-in",
      desc: isAr ? "مراجعة أولويات الأسبوع في 15 دقيقة وتقسيم المهام مباشرة على Linear و GitHub." : "15-minute scope alignment and task breakdown straight into Linear & GitHub.",
    },
    {
      day: isAr ? "الثلاثاء – الخميس" : "Tue – Thu",
      title: isAr ? "تنفيذ متواصل ومعاينات يومية" : "Deep build & daily previews",
      desc: isAr ? "فيديوهات Loom قصيرة وروابط معاينة حية كل يوم دون اجتماعات استنزافية." : "Short async Loom drops and live staging links daily—zero status-meeting bloat.",
    },
    {
      day: isAr ? "الجمعة" : "Friday",
      title: isAr ? "عرض حي ودمج للإنتاج" : "Live demo & merge",
      desc: isAr ? "تستعرض ما بُني فعلياً في المتصفح والهاتف ونعتمد خطوة الأسبوع التالي." : "Click through real shipped code together and lock next week's target.",
    },
  ]

  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="process"
        kickerNum="02"
        kickerText={isAr ? "غرفة عمليات التنفيذ" : "8-week mission control"}
        title={isAr ? "إيقاع هندسي واضح من اليوم الأول حتى الإطلاق." : "Inspect every week from kickoff to production launch."}
        lede={
          isAr
            ? "استكشف تفاصيل كل مرحلة في منهجية كودلي أدناه: ماذا ننتج، ماذا تختبر كل جمعة، وكيف نلغي فجوة التسليم بين التصميم والكود."
            : "Click through our eight-week execution playbook to inspect exact weekly outputs, Friday demos, and our async studio rhythm."
        }
        ctaLabel={isAr ? "ابدأ أسبوعك الأول معنا" : "Book Week 1 kickoff"}
        go={go}
        book={book}
        switchLinks={[
          { label: isAr ? "الخدمات" : "Services", href: "/services" },
          { label: isAr ? "كيف نعمل" : "How we work", href: "/process", active: true },
          { label: isAr ? "تواصل معنا" : "Contact", href: "/contact" },
        ]}
      />

      <section className="ovs-sec" style={{ paddingTop: "clamp(16px, 2.5vw, 32px)" }}>
        <div className="ovs-wrap">
          {/* Interactive 8-Week Progress Stepper */}
          <div className="rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-2 sm:p-3">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="tablist" aria-label={isAr ? "مراحل التنفيذ" : "Execution stages"}>
              {SPRINT_WEEKS.map((w, idx) => {
                const active = idx === weekIdx
                const passed = idx < weekIdx
                return (
                  <button
                    key={w.week}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWeekIdx(idx)}
                    className={[
                      "relative flex flex-col justify-between rounded-[14px] px-3.5 py-3 text-start transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]",
                      active
                        ? "bg-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                        : "bg-transparent text-[var(--ovs-ink2)] hover:bg-[var(--ovs-card2)] hover:text-[var(--ovs-ink)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="font-mono text-[11.5px] font-semibold tabular-nums opacity-75">
                        0{idx + 1} · {w.week}
                      </span>
                      <span
                        className={[
                          "h-1.5 w-1.5 rounded-full",
                          active
                            ? "bg-[var(--ovs-soft,#c4dc52)]"
                            : passed
                              ? "bg-[var(--ovs-accent)] dark:bg-[var(--ovs-soft)]"
                              : "bg-[var(--ovs-line)]",
                        ].join(" ")}
                      />
                    </div>
                    <span className="mt-1.5 text-[13.5px] font-semibold leading-snug truncate">
                      {isAr ? w.phase.ar : w.phase.en}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Subtle continuous progress bar */}
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[var(--ovs-line)]">
              <div
                className="h-full rounded-full bg-[var(--ovs-accent)] dark:bg-[var(--ovs-soft)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Active Week Inspector & Rhythm Split */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[24px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--ovs-line)]">
                  <div className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] tabular-nums">
                    0{weekIdx + 1} / {current.week} · {isAr ? current.phase.ar : current.phase.en}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setWeekIdx((prev) => Math.max(0, prev - 1))}
                      disabled={weekIdx === 0}
                      aria-label={isAr ? "المرحلة السابقة" : "Previous stage"}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ovs-line)] text-[var(--ovs-ink)] transition-colors hover:border-[var(--ovs-ink)] disabled:opacity-35 disabled:pointer-events-none"
                    >
                      <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeekIdx((prev) => Math.min(SPRINT_WEEKS.length - 1, prev + 1))}
                      disabled={weekIdx === SPRINT_WEEKS.length - 1}
                      aria-label={isAr ? "المرحلة التالية" : "Next stage"}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ovs-line)] text-[var(--ovs-ink)] transition-colors hover:border-[var(--ovs-ink)] disabled:opacity-35 disabled:pointer-events-none"
                    >
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </div>
                </div>

                <h2 className="mt-6 text-[clamp(24px,2.8vw,34px)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--ovs-ink)]">
                  {isAr ? current.title.ar : current.title.en}
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--ovs-ink2)] max-w-[54ch]">
                  {isAr ? current.summary.ar : current.summary.en}
                </p>

                <div className="mt-7">
                  <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[var(--ovs-ink2)]">
                    {isAr ? "المخرجات الملموسة في هذه المرحلة" : "Concrete artifacts shipped"}
                  </div>
                  <ul className="mt-3 divide-y divide-[var(--ovs-line)] border-t border-[var(--ovs-line)]">
                    {(isAr ? current.artifacts.ar : current.artifacts.en).map((art, i) => (
                      <li key={art} className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] text-[var(--ovs-ink)]">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[12px] text-[var(--ovs-ink2)] tabular-nums">0{i + 1}</span>
                          <span>{art}</span>
                        </div>
                        <Check className="h-4 w-4 shrink-0 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-[18px] bg-[var(--ovs-forest)] text-[#edf1e6] p-5 flex items-start gap-3.5">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ovs-soft,#c4dc52)]" />
                <div>
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--ovs-soft,#c4dc52)]">
                    {isAr ? "هدف عرض يوم الجمعة" : "Friday Demo Checkpoint"}
                  </div>
                  <div className="mt-1 text-[14.5px] leading-snug text-white/90">
                    {isAr ? current.fridayDemo.ar : current.fridayDemo.en}
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Operating Rhythm — Clean Hairline Separation */}
            <div className="lg:col-span-5 rounded-[24px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[var(--ovs-ink)]">
                  {isAr ? "كيف يبدو الأسبوع الواحد معنا؟" : "Inside a single Codly week"}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ovs-ink2)]">
                  {isAr ? "إيقاع هادئ بلا اجتماعات عشوائية—النتائج تتكلم كل يوم." : "Calm, high-output cadence—real shipping over endless status calls."}
                </p>

                <div className="mt-6 divide-y divide-[var(--ovs-line)] border-t border-[var(--ovs-line)]">
                  {weeklyRhythm.map((item) => (
                    <div key={item.day} className="py-4 first:pt-4 last:pb-2">
                      <div className="text-[12px] font-semibold text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                        {item.day}
                      </div>
                      <div className="mt-1 text-[15.5px] font-semibold text-[var(--ovs-ink)]">{item.title}</div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ovs-ink2)]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--ovs-line)] pt-5 flex flex-col gap-3">
                <div className="text-[12.5px] font-medium text-[var(--ovs-ink)]">
                  {isAr ? "ضمان الملكية من اليوم الأول:" : "Day-1 ownership guarantee:"}
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--ovs-ink2)]">
                  {isAr
                    ? "مستودع GitHub وملفات Figma وروابط المعاينة الحية تُنشأ باسم شركتك مباشرة من الأسبوع الأول."
                    : "Your GitHub org, Figma workspace, and staging URLs belong to your team from Week 1."}
                </p>
                <a
                  href="/services"
                  onClick={go("/services")}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--ovs-ink)] hover:opacity-75 transition-opacity w-fit pt-1"
                >
                  <span>{isAr ? "صمّم باقة الإطلاق المناسبة" : "Configure your sprint track"}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================================================================
   3. CAPABILITY DETAIL PAGES — Bespoke Interactive Discipline Dossier
   ============================================================================ */

interface CapabilityConfig {
  slug: CapabilitySlug
  num: string
  budget: { en: string; ar: string }
  timeline: { en: string; ar: string }
  kicker: { en: string; ar: string }
  title: { en: string; ar: string }
  lede: { en: string; ar: string }
  metrics: Array<{ value: string; label: { en: string; ar: string } }>
  deliverables: { en: string[]; ar: string[] }
  qualityGates: { en: string[]; ar: string[] }
  stack: string[]
}

const CAPABILITY_MAP: Record<CapabilitySlug, CapabilityConfig> = {
  "brand-identity": {
    slug: "brand-identity",
    num: "01",
    budget: { en: "~50K EGP+", ar: "~50 ألف ج.م+" },
    timeline: { en: "2–3 weeks", ar: "2–3 أسابيع" },
    kicker: { en: "Brand & Identity", ar: "الهوية والعلامة التجارية" },
    title: {
      en: "A visual identity engineered to earn instant founder credibility.",
      ar: "هوية بصرية مدروسة تمنح منتجك ثقة فورية من اللحظة الأولى.",
    },
    lede: {
      en: "Positioning, custom wordmark and symbol, color tokens, Arabic + English typography pairing, and launch visuals built specifically for software teams.",
      ar: "تحديد التموضع، تصميم الشعار والرمز، نظام الألوان، تنسيق الخطوط العربية والإنجليزية، ومواد الإطلاق الجاهزة للاستخدام مباشرة في الويب والتطبيقات.",
    },
    metrics: [
      { value: "2–3x", label: { en: "Higher investor deck recall", ar: "وضوح أعلى في العروض الاستثمارية" } },
      { value: "EN+AR", label: { en: "Native bilingual pairing", ar: "تناسق أصيل عربي + إنجليزي" } },
    ],
    deliverables: {
      en: [
        "Logo suite (wordmark, icon symbol, light/dark lockups)",
        "Bilingual EN + AR typography & color token guidelines",
        "Product pitch deck & social launch graphics",
        "Interactive landing page art direction in Figma",
      ],
      ar: [
        "حزمة الشعار الكاملة (اللفظي، الرمز البصري، الوضع الفاتح والداكن)",
        "دليل الألوان والخطوط ثنائي اللغة (العربية + الإنجليزية)",
        "قوالب العرض الاستثماري وبطاقات الإطلاق للمنصات",
        "التوجيه البصري الكامل لصفحة الهبوط في Figma",
      ],
    },
    qualityGates: {
      en: ["WCAG AA contrast checked across light & dark surfaces", "Vector exports ready for web, iOS, Android & print"],
      ar: ["فحص تباين WCAG AA للوضعين الفاتح والداكن", "ملفات فيكتور جاهزة للويب والجوال والطباعة"],
    },
    stack: ["Figma", "Illustrator", "Tokens Studio", "Motion Spec"],
  },
  "product-design": {
    slug: "product-design",
    num: "02",
    budget: { en: "~65K – 100K EGP", ar: "~65 – 100 ألف ج.م" },
    timeline: { en: "3–5 weeks", ar: "3–5 أسابيع" },
    kicker: { en: "Product Design (UI/UX)", ar: "تصميم المنتجات (UI/UX)" },
    title: {
      en: "High-craft interfaces and workflows designed for real daily usage.",
      ar: "واجهات وتدفقات استخدام عملية مصممة للاستخدام اليومي الحقيقي.",
    },
    lede: {
      en: "We map onboarding, core workflows, empty states, permissions, and mobile responsiveness so engineers can build immediately without ambiguity.",
      ar: "نرسم رحلة المستخدم الكاملة من تسجيل الدخول حتى أدق الحالات اليومية وتجاوب الشاشات، ليتمكن المطورون من البرمجة مباشرة دون أي غموض.",
    },
    metrics: [
      { value: "+180%", label: { en: "Avg onboarding activation lift", ar: "متوسط ارتفاع تفعيل المستخدمين" } },
      { value: "100%", label: { en: "Edge states documented", ar: "تغطية كاملة لحالات الاستخدام" } },
    ],
    deliverables: {
      en: [
        "User journey architecture & interactive Figma prototypes",
        "Complete web & mobile responsive UI screen coverage",
        "Empty, loading, error, and RTL/LTR localization states",
        "Micro-interaction & motion specs aligned with code",
      ],
      ar: [
        "هندسة رحلة المستخدم ونماذج تفاعلية كاملة في Figma",
        "تغطية جميع شاشات الويب والجوال وحالات التجاوب",
        "تصميم الحالات الفارغة وحالات الخطأ ودعم العربية RTL بالكامل",
        "توثيق الحركات والتفاعلات بشكل متوافق مباشرة مع الكود",
      ],
    },
    qualityGates: {
      en: ["Tested with real users before engineering sprint starts", "Auto-layout & responsive breakpoints verified"],
      ar: ["اختبار فعلي للنماذج قبل بدء التطوير", "التحقق من تجاوب جميع المقاسات تلقائياً"],
    },
    stack: ["Figma", "Interactive Prototypes", "UX Architecture", "RTL/LTR Systems"],
  },
  "design-systems": {
    slug: "design-systems",
    num: "03",
    budget: { en: "~75K – 120K EGP", ar: "~75 – 120 ألف ج.م" },
    timeline: { en: "3–4 weeks", ar: "3–4 أسابيع" },
    kicker: { en: "Design Systems", ar: "أنظمة التصميم" },
    title: {
      en: "Token-driven component libraries synced between Figma and TypeScript.",
      ar: "مكتبات مكونات متزامنة بالكامل بين Figma وكود TypeScript الإنتاجي.",
    },
    lede: {
      en: "Eliminate UI drift forever with reusable accessible primitives, semantic color/spacing tokens, and clear usage documentation.",
      ar: "اقضِ على تشتت التصميم للأبد عبر مكونات قياسية سهلة الوصول، متغيرات ألوان ومسافات موحدة، وتوثيق عملي لفريقك.",
    },
    metrics: [
      { value: "3x", label: { en: "Faster feature UI velocity", ar: "سرعة مضاعفة في بناء الشاشات" } },
      { value: "1:1", label: { en: "Figma-to-CSS token parity", ar: "تطابق كامل بين Figma والكود" } },
    ],
    deliverables: {
      en: [
        "Semantic Figma variables synced 1:1 with CSS/Tailwind tokens",
        "Accessible React & TypeScript UI component primitives",
        "Light, dark, and RTL theme parity out of the box",
        "Interactive storybook-ready usage guidelines",
      ],
      ar: [
        "متغيرات Figma متطابقة تماماً مع توكنز CSS و Tailwind",
        "مكونات React و TypeScript قابلة لإعادة الاستخدام وإتاحة الوصول",
        "دعم كامل للوضع الليلي والنهاري والاتجاهين RTL و LTR",
        "توثيق مرئي واضح لأمثلة الاستخدام والحالات المختلفة",
      ],
    },
    qualityGates: {
      en: ["Keyboard navigation & ARIA roles baked into every primitive", "Zero visual regressions across light/dark themes"],
      ar: ["دعم كامل للوحة المفاتيح وقواعد ARIA في كل مكون", "ثبات بصري تام بين الوضع الفاتح والداكن"],
    },
    stack: ["TypeScript", "Tailwind CSS", "Radix UI", "Figma Variables"],
  },
  engineering: {
    slug: "engineering",
    num: "04",
    budget: { en: "~100K – 150K+ EGP", ar: "~100 – +150 ألف ج.م" },
    timeline: { en: "4–8 weeks", ar: "4–8 أسابيع" },
    kicker: { en: "Full-Stack Engineering", ar: "هندسة متكاملة" },
    title: {
      en: "Production web, Flutter mobile & .NET APIs shipped straight to your repo.",
      ar: "تطوير ويب وتطبيقات Flutter وواجهات .NET جاهزة للإنتاج داخل مستودعاتك.",
    },
    lede: {
      en: "From snappy React and Next.js interfaces to scalable .NET backends, databases, auth, billing, and Flutter mobile apps.",
      ar: "من واجهات React و Next.js السريعة إلى خوادم .NET القوية وقواعد البيانات والمصادقة والدفع وتطبيقات الجوال بـ Flutter.",
    },
    metrics: [
      { value: "<100ms", label: { en: "Target UI interaction response", ar: "استجابة فورية للتفاعلات" } },
      { value: "99.9%", label: { en: "Production API reliability", ar: "اعتمادية عالية للـ APIs" } },
    ],
    deliverables: {
      en: [
        "Production React / Next.js / TypeScript web application",
        "Cross-platform iOS & Android builds with Flutter",
        "Scalable .NET Core REST APIs, PostgreSQL & authentication",
        "CI/CD deployment pipelines and clean codebase ownership",
      ],
      ar: [
        "تطبيق ويب إنتاجي بـ React و Next.js و TypeScript",
        "تطبيقات جوال متكاملة لنظامي iOS و Android عبر Flutter",
        "واجهات برمجية قوية بـ .NET وقواعد بيانات PostgreSQL ومصادقة آمنة",
        "مسارات نشر تلقائية (CI/CD) مع ملكية كاملة للكود المصدري",
      ],
    },
    qualityGates: {
      en: ["Strict TypeScript types, automated CI builds & clean PR history", "Core Web Vitals tuned before production launch"],
      ar: ["فحص صارم للأنواع TypeScript ومسارات CI تلقائية", "تحسين كامل لمؤشرات Core Web Vitals قبل الإطلاق"],
    },
    stack: ["React / Next.js", "Flutter", ".NET Core", "PostgreSQL"],
  },
}

function InteractiveCapabilityPlayground({ capability, isAr }: { capability: CapabilitySlug; isAr: boolean }) {
  const [mode, setMode] = React.useState(0)

  if (capability === "brand-identity") {
    const palettes = [
      { name: isAr ? "غابة وليمون" : "Canopy Lime", bg: "#0e1a10", fg: "#edf1e6", accent: "#c4dc52" },
      { name: isAr ? "حبر وورق" : "Ink & Paper", bg: "#f4f6f0", fg: "#10150d", accent: "#3d6a12" },
      { name: isAr ? "كهرمان دافئ" : "Warm Amber", bg: "#1c1610", fg: "#f9f3ea", accent: "#e49b4f" },
    ]
    const p = palettes[mode % palettes.length]
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {palettes.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setMode(idx)}
              className={`rounded-full px-3 py-1 text-[12px] font-medium border transition-colors ${
                mode === idx ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]" : "border-[var(--ovs-line)] text-[var(--ovs-ink2)]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div
          className="rounded-[18px] p-6 transition-colors duration-300 flex flex-col justify-between min-h-[220px]"
          style={{ backgroundColor: p.bg, color: p.fg }}
        >
          <div className="flex items-center justify-between text-[12px] opacity-75">
            <span>BRAND SPECIMEN</span>
            <span className="font-mono">{p.accent}</span>
          </div>
          <div className="my-4">
            <div className="text-[32px] font-semibold leading-none" style={{ color: p.accent }}>
              Codly Studio
            </div>
            <div className="mt-2 text-[14px] opacity-80">
              {isAr ? "نظام بصري متناسق عبر الويب والتطبيقات." : "Cohesive marks & contrast tokens across every surface."}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full" style={{ backgroundColor: p.accent }} />
            <span className="h-6 w-6 rounded-full border border-current opacity-80" style={{ backgroundColor: p.fg }} />
            <span className="text-[11.5px] font-mono opacity-75">WCAG AA · 7.4:1</span>
          </div>
        </div>
      </div>
    )
  }

  if (capability === "design-systems") {
    const radii = [
      { label: isAr ? "حاد (6px)" : "Sharp (6px)", r: "6px" },
      { label: isAr ? "متوازن (14px)" : "Balanced (14px)", r: "14px" },
      { label: isAr ? "دائري (999px)" : "Pill (999px)", r: "999px" },
    ]
    const cur = radii[mode % radii.length]
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {radii.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setMode(idx)}
              className={`rounded-full px-3 py-1 text-[12px] font-medium border transition-colors ${
                mode === idx ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]" : "border-[var(--ovs-line)] text-[var(--ovs-ink2)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="rounded-[18px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-5 flex flex-col gap-4 min-h-[220px] justify-between">
          <div className="text-[12px] font-mono text-[var(--ovs-ink2)]">--radius-control: {cur.r};</div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex h-10 items-center px-5 text-[13px] font-semibold bg-[var(--ovs-ink)] text-[var(--ovs-paper)] transition-all duration-300"
              style={{ borderRadius: cur.r }}
            >
              {isAr ? "زر أساسي" : "Primary Action"}
            </span>
            <span
              className="inline-flex h-10 items-center px-4 text-[13px] font-medium border border-[var(--ovs-line)] bg-[var(--ovs-card)] text-[var(--ovs-ink)] transition-all duration-300"
              style={{ borderRadius: cur.r }}
            >
              {isAr ? "إجراء ثانوي" : "Secondary"}
            </span>
          </div>
          <div className="flex items-center justify-between text-[12px] text-[var(--ovs-ink2)] border-t border-[var(--ovs-line)] pt-3">
            <span>Figma Variables ↔ CSS Custom Props</span>
            <span className="font-semibold text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">Synced</span>
          </div>
        </div>
      </div>
    )
  }

  if (capability === "engineering") {
    const envs = [
      { label: "Web (Next.js)", latency: "38 ms", lcp: "0.9 s", score: "99/100" },
      { label: "API (.NET 9)", latency: "24 ms", lcp: "99.98%", score: "A+" },
      { label: "Mobile (Flutter)", latency: "120 fps", lcp: "iOS+Android", score: "Native" },
    ]
    const cur = envs[mode % envs.length]
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {envs.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setMode(idx)}
              className={`rounded-full px-3 py-1 text-[12px] font-medium border transition-colors ${
                mode === idx ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]" : "border-[var(--ovs-line)] text-[var(--ovs-ink2)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="rounded-[18px] bg-[#0e1a10] text-[#edf1e6] p-5 font-mono text-[12.5px] flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-[#c4dc52]" />
              codly-deploy --target={cur.label.toLowerCase().split(" ")[0]}
            </span>
            <span className="text-[#c4dc52]">● LIVE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-4">
            <div className="rounded-[10px] bg-white/[0.06] p-3">
              <div className="text-[10.5px] text-white/55">Speed</div>
              <div className="mt-1 text-[16px] font-semibold text-[#c4dc52]">{cur.latency}</div>
            </div>
            <div className="rounded-[10px] bg-white/[0.06] p-3">
              <div className="text-[10.5px] text-white/55">Target</div>
              <div className="mt-1 text-[15px] font-semibold">{cur.lcp}</div>
            </div>
            <div className="rounded-[10px] bg-white/[0.06] p-3">
              <div className="text-[10.5px] text-white/55">Audit</div>
              <div className="mt-1 text-[16px] font-semibold">{cur.score}</div>
            </div>
          </div>
          <div className="text-[11.5px] text-white/65">✓ Strict TypeScript · Zero-downtime CI/CD</div>
        </div>
      </div>
    )
  }

  // product-design interactive state inspector
  const states = [
    { label: isAr ? "الحالة النشطة" : "Active state", badge: isAr ? "مكتمل 94%" : "94% Activated", desc: isAr ? "عرض فوري للبيانات والإجراء الرئيسي في نقرة واحدة." : "Primary metric & instant action surfaced on first click." },
    { label: isAr ? "الحالة الفارغة" : "Empty state", badge: isAr ? "إرشاد ذكي" : "Guided onboarding", desc: isAr ? "خطوة بدء واضحة تقود المستخدم الجديد لأول نجاح خلال 30 ثانية." : "Zero-friction starter cue guiding first-time users in 30 seconds." },
    { label: isAr ? "حالة الخطأ" : "Recovery state", badge: isAr ? "استرجاع آمن" : "Safe recovery", desc: isAr ? "رسالة واضحة وخيار إعادة محاولة بدون فقدان مدخلات المستخدم." : "Clear explanation and instant retry with preserved user input." },
  ]
  const cur = states[mode % states.length]
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {states.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setMode(idx)}
            className={`rounded-full px-3 py-1 text-[12px] font-medium border transition-colors ${
              mode === idx ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]" : "border-[var(--ovs-line)] text-[var(--ovs-ink2)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="rounded-[18px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-5 flex flex-col justify-between min-h-[220px]">
        <span className="w-fit rounded-full bg-[color-mix(in_oklab,var(--ovs-soft)_26%,var(--ovs-card))] px-3 py-1 text-[12px] font-semibold text-[var(--ovs-ink)]">
          {cur.badge}
        </span>
        <div className="my-3">
          <div className="text-[18px] font-semibold text-[var(--ovs-ink)]">{cur.label}</div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ovs-ink2)]">{cur.desc}</p>
        </div>
        <div className="text-[12px] text-[var(--ovs-ink2)] border-t border-[var(--ovs-line)] pt-3">
          {isAr ? "نصمم كل الحالات الحقيقية — وليس الشاشة المثالية فقط." : "We design every real-world edge state, never just the happy path."}
        </div>
      </div>
    </div>
  )
}

export function CapabilityDetailPage({
  capability,
  uid,
  go,
  book,
}: {
  capability: CapabilitySlug
  uid: string
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  const cfg = CAPABILITY_MAP[capability]
  const switchLinks = [
    { label: isAr ? "الهوية" : "Brand & Identity", href: "/brand-identity", active: capability === "brand-identity" },
    { label: isAr ? "تصميم المنتجات" : "Product Design", href: "/product-design", active: capability === "product-design" },
    { label: isAr ? "أنظمة التصميم" : "Design Systems", href: "/design-systems", active: capability === "design-systems" },
    { label: isAr ? "الهندسة" : "Full-Stack Eng", href: "/engineering", active: capability === "engineering" },
  ]

  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey={capability}
        kickerNum={cfg.num}
        kickerText={isAr ? cfg.kicker.ar : cfg.kicker.en}
        title={isAr ? cfg.title.ar : cfg.title.en}
        lede={isAr ? cfg.lede.ar : cfg.lede.en}
        ctaLabel={isAr ? "اطلب هذه الخدمة" : "Scope this capability"}
        go={go}
        book={book}
        switchLinks={switchLinks}
      />

      <section className="ovs-sec" style={{ paddingTop: "clamp(24px, 3.5vw, 48px)" }}>
        <div className="ovs-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-[16px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-4">
                  <div className="text-[11.5px] text-[var(--ovs-ink2)]">
                    {isAr ? "استثمار تقريبي (قابل للتغير)" : "Approx. investment"}
                  </div>
                  <div className="mt-1 text-[18px] font-semibold tabular-nums text-[var(--ovs-ink)]">
                    {isAr ? cfg.budget.ar : cfg.budget.en}
                  </div>
                </div>
                <div className="rounded-[16px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-4">
                  <div className="text-[11.5px] text-[var(--ovs-ink2)]">{isAr ? "المدة" : "Timeline"}</div>
                  <div className="mt-1 text-[18px] font-semibold text-[var(--ovs-ink)]">
                    {isAr ? cfg.timeline.ar : cfg.timeline.en}
                  </div>
                </div>
                {cfg.metrics.map((m) => (
                  <div key={m.value} className="rounded-[16px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-4">
                    <div className="text-[11.5px] text-[var(--ovs-ink2)]">{isAr ? m.label.ar : m.label.en}</div>
                    <div className="mt-1 text-[18px] font-semibold text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6">
                <h2 className="text-[18px] font-medium text-[var(--ovs-ink)]">
                  {isAr ? "ما الذي تستلمه عملياً" : "Concrete deliverables"}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {(isAr ? cfg.deliverables.ar : cfg.deliverables.en).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14.5px] text-[var(--ovs-ink2)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[var(--ovs-line)]">
                  <div className="text-[12.5px] font-semibold text-[var(--ovs-ink)]">
                    {isAr ? "معايير الجودة قبل التسليم" : "Quality gates before sign-off"}
                  </div>
                  <ul className="mt-2.5 flex flex-col gap-2">
                    {(isAr ? cfg.qualityGates.ar : cfg.qualityGates.en).map((g) => (
                      <li key={g} className="flex items-start gap-2.5 text-[13.5px] text-[var(--ovs-ink2)]">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-[var(--ovs-line)]">
                  {cfg.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3 py-1 text-[12.5px] font-medium text-[var(--ovs-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6">
              <div className="mb-3 text-[13px] font-semibold text-[var(--ovs-ink)]">
                {isAr ? "معاينة تفاعلية حية" : "Interactive discipline playground"}
              </div>
              <InteractiveCapabilityPlayground capability={capability} isAr={isAr} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================================================================
   4. CONTACT PAGE — Editorial Split Studio Desk & Inline Inquiry Form
   ============================================================================ */

export function StudioContactPage({
  uid,
  brand,
  email,
  copied,
  copyEmail,
  go,
  book,
}: {
  uid: string
  brand: string
  email: string
  copied: boolean
  copyEmail: () => void
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  const [cairoTime, setCairoTime] = React.useState("")
  const [topic, setTopic] = React.useState("mvp")
  const [budget, setBudget] = React.useState("80k-120k")
  const [name, setName] = React.useState("")
  const [senderEmail, setSenderEmail] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [notes, setNotes] = React.useState("")
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; notes?: string }>({})
  const [sending, setSending] = React.useState(false)
  const [sent, setSent] = React.useState(false)

  React.useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat(isAr ? "ar-EG" : "en-US", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
      } catch {
        return "Cairo GMT+2"
      }
    }
    setCairoTime(format())
    const id = window.setInterval(() => setCairoTime(format()), 30000)
    return () => window.clearInterval(id)
  }, [isAr])

  const topics = isAr
    ? [
        { id: "mvp", label: "بناء منتج جديد (MVP)" },
        { id: "brand", label: "هوية وموقع إطلاق" },
        { id: "design", label: "تصميم واجهات UI/UX" },
        { id: "mobile", label: "تطبيق جوال Flutter" },
        { id: "general", label: "استفسار عام" },
      ]
    : [
        { id: "mvp", label: "New Product / MVP" },
        { id: "brand", label: "Brand & Launch Site" },
        { id: "design", label: "Product UI / UX" },
        { id: "mobile", label: "Flutter Mobile App" },
        { id: "general", label: "General Question" },
      ]

  const budgets = isAr
    ? [
        { id: "50k-80k", label: "50 – 80 ألف ج.م" },
        { id: "80k-120k", label: "80 – 120 ألف ج.م" },
        { id: "120k-150k", label: "120 – 150 ألف ج.م" },
        { id: "150k-plus", label: "+150 ألف فأكثر" },
      ]
    : [
        { id: "50k-80k", label: "50K – 80K EGP" },
        { id: "80k-120k", label: "80K – 120K EGP" },
        { id: "120k-150k", label: "120K – 150K EGP" },
        { id: "150k-plus", label: "150K+ EGP" },
      ]

  const first24Hours = isAr
    ? [
        { n: "01", title: "مراجعة مباشرة خلال 4 ساعات", desc: "يقرأ أحد الشركاء رسالتك تقنياً وتصميمياً دون وسطاء." },
        { n: "02", title: "مكالمة تحديد النطاق (25 دقيقة)", desc: "نناقش الأهداف الأساسية، المخاطر، وأسرع مسار لإطلاق v1." },
        { n: "03", title: "خطة عمل وتقدير مبدئي مكتوب", desc: "تستلم جدول أسابيع واضح وتكلفة تقريبية مرنة وفق النطاق النهائي." },
      ]
    : [
        { n: "01", title: "Founder review within 4h", desc: "A design & engineering partner reads your brief directly—no sales triage." },
        { n: "02", title: "25-min scope alignment call", desc: "We pressure-test core loops, edge cases, and the fastest path to v1." },
        { n: "03", title: "Written plan & tailored estimate", desc: "You receive a clear weekly milestone sheet and flexible cost estimate." },
      ]

  const activeTopicLabel = topics.find((t) => t.id === topic)?.label || topics[0].label
  const activeBudgetLabel = budgets.find((b) => b.id === budget)?.label || budgets[0].label

  const mailtoHref = React.useMemo(() => {
    const subject = encodeURIComponent(
      `[${brand}] ${activeTopicLabel} — ${name.trim() || (isAr ? "تواصل جديد" : "New inquiry")}`,
    )
    const body = encodeURIComponent(
      [
        `${isAr ? "الاسم" : "Name"}: ${name.trim() || "—"}`,
        `${isAr ? "البريد" : "Email"}: ${senderEmail.trim() || "—"}`,
        company.trim() ? `${isAr ? "الشركة" : "Company"}: ${company.trim()}` : null,
        `${isAr ? "الخدمة" : "Focus"}: ${activeTopicLabel}`,
        `${isAr ? "الميزانية" : "Budget"}: ${activeBudgetLabel}`,
        "",
        notes.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
    )
    return `mailto:${email}?subject=${subject}&body=${body}`
  }, [activeBudgetLabel, activeTopicLabel, brand, company, email, isAr, name, notes, senderEmail])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: typeof errors = {}
    if (!name.trim()) nextErrors.name = isAr ? "يرجى كتابة اسمك." : "Please share your name."
    if (!isEmail(senderEmail)) nextErrors.email = isAr ? "أدخل بريداً إلكترونياً صحيحاً." : "Enter a valid email."
    if (notes.trim().length < 6) nextErrors.notes = isAr ? "اكتب نبذة قصيرة عن فكرتك أو سؤالك." : "Share a few lines about your project or question."
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSending(true)
    await new Promise((r) => window.setTimeout(r, 380))
    setSending(false)
    setSent(true)
  }

  return (
    <section
      className="ovs-sec"
      style={{
        paddingTop: "clamp(96px, 11.5vw, 152px)",
        paddingBottom: "clamp(64px, 7.5vw, 108px)",
      }}
      data-sec="contact"
      aria-labelledby={uid + "-contact-h"}
    >
      <div className="ovs-wrap">
        {/* Minimal top bar with studio switcher & Cairo live time */}
        <div className="ovs-page-top">
          <a href="/" onClick={go("/")} className="ovs-back">
            <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
            <span>{isAr ? "العودة للرئيسية" : "Back to home"}</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 max-w-full">
            <nav className="ovs-legal-switch" aria-label={isAr ? "التنقل السريع" : "Studio pages"}>
              <a href="/services" onClick={go("/services")}>
                {isAr ? "الخدمات" : "Services"}
              </a>
              <a href="/process" onClick={go("/process")}>
                {isAr ? "كيف نعمل" : "How we work"}
              </a>
              <a href="/contact" onClick={go("/contact")} aria-current="page">
                {isAr ? "تواصل معنا" : "Contact"}
              </a>
            </nav>

            <div className="hidden sm:inline-flex items-center gap-2 text-[13px] text-[var(--ovs-ink2)] tabular-nums whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-[var(--ovs-accent)] dark:bg-[var(--ovs-soft)]" />
              <span>{isAr ? `القاهرة · ${cairoTime}` : `Cairo · ${cairoTime}`}</span>
            </div>
          </div>
        </div>

        {/* Clean 2-column editorial canvas */}
        <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-9">
            <div>
              <Kicker n="03" text={isAr ? "تواصل مباشر" : "Direct contact"} />
              <h1
                id={uid + "-contact-h"}
                className={`mt-4 text-[clamp(32px,4vw,52px)] font-medium leading-[1.08] [text-wrap:balance] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.035em]"}`}
              >
                {isAr ? "لنصنع منتجاً يستحق الحديث عنه." : "Let’s build something worth talking about."}
              </h1>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--ovs-ink2)] max-w-[42ch]">
                {isAr
                  ? "شاركنا ما تعمل عليه وسيرد عليك أحد المؤسسين مباشرة بخطة عملية واضحة — بلا وسطاء وبلا تعقيد."
                  : "Tell us what you are building and a founder will reply directly with a clear, practical next step—no sales layers."}
              </p>
            </div>

            {/* Hairline studio metadata list */}
            <dl className="flex flex-col border-t border-[var(--ovs-line)]">
              <div className="flex items-center justify-between gap-4 py-4 border-b border-[var(--ovs-line)]">
                <div className="min-w-0">
                  <dt className="text-[12px] text-[var(--ovs-ink2)]">{isAr ? "البريد المباشر" : "Direct email"}</dt>
                  <dd className="mt-0.5 text-[15px] font-medium text-[var(--ovs-ink)] truncate">
                    <a href={`mailto:${email}`} className="hover:underline">
                      {email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card)] px-3.5 text-[12.5px] font-medium text-[var(--ovs-ink)] hover:border-[var(--ovs-ink)] transition-colors whitespace-nowrap"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}</span>
                </button>
              </div>

              <div className="py-3.5 border-b border-[var(--ovs-line)] flex items-baseline justify-between gap-4">
                <dt className="text-[12px] text-[var(--ovs-ink2)]">{isAr ? "زمن الرد" : "Response time"}</dt>
                <dd className="text-[14px] font-medium text-[var(--ovs-ink)] tabular-nums">
                  {isAr ? "أقل من 4 ساعات عمل" : "Under 4 business hours"}
                </dd>
              </div>

              <div className="py-3.5 border-b border-[var(--ovs-line)] flex items-baseline justify-between gap-4">
                <dt className="text-[12px] text-[var(--ovs-ink2)]">{isAr ? "المقر والتغطية" : "Location"}</dt>
                <dd className="text-[14px] font-medium text-[var(--ovs-ink)] text-end">
                  {isAr ? "القاهرة، مصر · عمل عن بُعد عالمياً" : "Cairo, Egypt · Worldwide remote"}
                </dd>
              </div>

              <div className="py-3.5 border-b border-[var(--ovs-line)] flex items-baseline justify-between gap-4">
                <dt className="text-[12px] text-[var(--ovs-ink2)]">{isAr ? "نطاق المشاريع" : "Typical range"}</dt>
                <dd className="text-[14px] font-medium text-[var(--ovs-ink)] tabular-nums text-end">
                  {isAr ? "50 – +150 ألف ج.م (تقريبي قابل للتغير)" : "~50K–150K+ EGP (varies by scope)"}
                </dd>
              </div>
            </dl>

            {/* What happens in the first 24 hours */}
            <div>
              <h2 className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--ovs-ink2)]">
                {isAr ? "ماذا يحدث بعد إرسال رسالتك؟" : "What happens in the first 24 hours"}
              </h2>
              <ol className="mt-3 divide-y divide-[var(--ovs-line)] border-t border-[var(--ovs-line)]">
                {first24Hours.map((step) => (
                  <li key={step.n} className="flex items-baseline gap-3.5 py-3">
                    <span className="font-mono text-[11.5px] font-semibold text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] tabular-nums shrink-0">
                      {step.n}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--ovs-ink)]">{step.title}</div>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[var(--ovs-ink2)]">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Guided scope link */}
            <div className="pt-1">
              <button
                type="button"
                onClick={book("project-scope")}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--ovs-ink)] hover:opacity-75 transition-opacity"
              >
                <span>{isAr ? "تفضّل تحديد النطاق خطوة بخطوة؟ افتح نموذج المشروع" : "Prefer a guided brief? Open Project Scope"}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 shrink-0" />
              </button>
            </div>
          </div>

          {/* Clean Inline Inquiry Form Column */}
          <div className="lg:col-span-7 rounded-[28px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6 sm:p-9 lg:p-10">
            {sent ? (
              <div className="py-6 flex flex-col gap-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ovs-forest)] text-[#c4dc52]">
                  <Check className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <div>
                  <h2 className="text-[26px] sm:text-[30px] font-medium leading-tight text-[var(--ovs-ink)]">
                    {isAr
                      ? `وصلتنا رسالتك يا ${name.trim().split(" ")[0]}.`
                      : `We’ve got your note, ${name.trim().split(" ")[0]}.`}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ovs-ink2)] max-w-[48ch]">
                    {isAr
                      ? `سيرد عليك أحد المؤسسين على ${senderEmail.trim()} قريباً. يمكنك أيضاً إرسال نسخة فورية من تطبيق البريد لديك.`
                      : `A partner at ${brand} will reply to ${senderEmail.trim()} shortly. You can also send a copy directly from your mail client.`}
                  </p>
                </div>

                <div className="border-y border-[var(--ovs-line)] py-4 text-[14px]">
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--ovs-ink2)]">
                    <span className="font-semibold text-[var(--ovs-ink)]">{activeTopicLabel}</span>
                    <span>·</span>
                    <span className="tabular-nums">{activeBudgetLabel}</span>
                  </div>
                  <p className="mt-2 text-[var(--ovs-ink)] whitespace-pre-wrap leading-relaxed">{notes.trim()}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href={mailtoHref} className="ovs-btn ovs-btn-dark whitespace-nowrap">
                    <Mail className="h-4 w-4" />
                    <span>{isAr ? "إرسال عبر تطبيق البريد" : "Open in email app"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setNotes("")
                    }}
                    className="ovs-btn ovs-btn-line whitespace-nowrap"
                  >
                    <span>{isAr ? "إرسال رسالة جديدة" : "Send another note"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 sm:gap-7">
                {/* Desk Header */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[var(--ovs-line)]">
                  <div>
                    <h2 className="text-[19px] sm:text-[21px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "رسالة مباشرة لفريق التأسيس" : "Direct founder inquiry"}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[var(--ovs-ink2)]">
                      {isAr ? "الحقول المميزة بعلامة * مطلوبة للرد السريع" : "Fields marked * help us reply with a concrete plan"}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] tabular-nums">
                    {isAr ? "الرد خلال ساعات" : "Replies in hours"}
                  </span>
                </div>

                {/* Topic selection */}
                <div>
                  <span className="block text-[13px] font-medium text-[var(--ovs-ink)]">
                    {isAr ? "كيف يمكننا مساعدتك؟" : "What can we help you build?"}
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={isAr ? "مجال المشروع" : "Project focus"}>
                    {topics.map((item) => {
                      const active = topic === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTopic(item.id)}
                          className={[
                            "h-10 rounded-[12px] border px-3.5 text-[13.5px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]",
                            active
                              ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                              : "border-[var(--ovs-line)] bg-[var(--ovs-paper)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]",
                          ].join(" ")}
                        >
                          {item.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={uid + "-c-name"} className="text-[13px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "الاسم الكامل" : "Your name"} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={uid + "-c-name"}
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                      }}
                      placeholder={isAr ? "أحمد حسام" : "Maya Okafor"}
                      className="h-12 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-paper)] px-4 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                    />
                    {errors.name ? (
                      <span className="text-[12px] text-red-600 dark:text-[#f3a98f]" role="alert">
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={uid + "-c-email"} className="text-[13px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "البريد الإلكتروني" : "Work email"} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={uid + "-c-email"}
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                      }}
                      placeholder="name@company.com"
                      className="h-12 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-paper)] px-4 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                    />
                    {errors.email ? (
                      <span className="text-[12px] text-red-600 dark:text-[#f3a98f]" role="alert">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Company + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={uid + "-c-co"} className="text-[13px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "الشركة أو رابط الموقع (اختياري)" : "Company or website (optional)"}
                    </label>
                    <input
                      id={uid + "-c-co"}
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={isAr ? "مثال: شركتك الناشئة" : "e.g. Acme Labs"}
                      className="h-12 w-full rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-paper)] px-4 text-[14.5px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "الميزانية التقديرية" : "Estimated budget"}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {budgets.map((b) => {
                        const active = budget === b.id
                        return (
                          <button
                            key={b.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setBudget(b.id)}
                            className={[
                              "h-12 rounded-[12px] border px-3 text-[13px] font-medium tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]",
                              active
                                ? "border-[var(--ovs-ink)] bg-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                                : "border-[var(--ovs-line)] bg-[var(--ovs-paper)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]",
                            ].join(" ")}
                          >
                            {b.label}
                          </button>
                        )
                      })}
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[var(--ovs-ink2)]">
                      {isAr
                        ? "* جميع الأسعار تقريبية وقابلة للتغيير وفقاً لحجم المشروع والمتطلبات."
                        : "* All prices are approximate and subject to change based on final scope."}
                    </p>
                  </div>
                </div>

                {/* Project Notes */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor={uid + "-c-notes"} className="text-[13px] font-medium text-[var(--ovs-ink)]">
                      {isAr ? "تفاصيل المشروع أو الرسالة" : "Tell us about your project"} <span aria-hidden="true">*</span>
                    </label>
                    <span className="text-[11.5px] text-[var(--ovs-ink2)] tabular-nums">
                      {notes.trim().length > 0 ? `${notes.trim().length} ${isAr ? "حرف" : "chars"}` : isAr ? "مختصر ومباشر" : "Brief & practical"}
                    </span>
                  </div>
                  <textarea
                    id={uid + "-c-notes"}
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.notes)}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value)
                      if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }))
                    }}
                    placeholder={
                      isAr
                        ? "احكِ لنا باختصار عن منتجك، الهدف، والجدول الزمني المفضّل..."
                        : "Share a quick overview of your product, goals, and target launch window..."
                    }
                    className="min-h-[136px] w-full resize-y rounded-[14px] border border-[var(--ovs-line)] bg-[var(--ovs-paper)] p-4 text-[14.5px] leading-relaxed text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                  />
                  {errors.notes ? (
                    <span className="text-[12px] text-red-600 dark:text-[#f3a98f]" role="alert">
                      {errors.notes}
                    </span>
                  ) : null}
                </div>

                {/* Submit Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--ovs-line)]">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--ovs-ink)] px-7 text-[14.5px] font-semibold text-[var(--ovs-paper)] transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
                  >
                    <Send className="h-4 w-4 rtl:-scale-x-100" />
                    <span>
                      {sending
                        ? isAr
                          ? "جارٍ الإرسال..."
                          : "Sending..."
                        : isAr
                          ? "أرسل رسالتك"
                          : "Send inquiry"}
                    </span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] transition-colors whitespace-nowrap"
                  >
                    <span>{isAr ? "أو عبر تطبيق البريد" : "Or email directly"}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
