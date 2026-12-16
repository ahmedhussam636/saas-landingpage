import * as React from "react"
import { ArrowLeft, Check, Copy, Globe2, Mail, MapPin, MessageSquare } from "lucide-react"
import type { OvsCase, OvsFaq, OvsPalette, OvsQuote, OvsSeason, OvsService, OvsServiceArt, OvsStat, OvsStep } from "../types"
import { useLanguage } from "../i18n"
import { Arrow, Kicker, Split } from "../marks"
import { ServiceArt } from "../illustrations"
import { ServicesSection } from "./ServicesSection"
import { ProcessSection } from "./ProcessSection"
import { QuotesSection } from "./QuotesSection"
import { TestimonialsSection } from "./TestimonialsSection"
import { FaqSection } from "./FaqSection"
import { BentoSection } from "./BentoSection"
import { TeamSection } from "./TeamSection"
import Skiper39 from "@/components/ui/skiper39"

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
        paddingTop: "clamp(120px, 14vw, 168px)",
        paddingBottom: "clamp(48px, 6vw, 78px)",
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
        <span id={uid + "-subpage-h"}>
          <Split text={title} className="ovs-h2 ovs-h2-wide" />
        </span>
        <p className="ovs-lede" style={{ marginTop: "20px", maxWidth: "56ch" }}>
          {lede}
        </p>

        {book && ctaLabel ? (
          <div style={{ marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button type="button" className="ovs-btn ovs-btn-dark" onClick={book(sectionKey)}>
              <span>{ctaLabel}</span>
              <Arrow />
            </button>
            <a href="/work" onClick={go("/work")} className="ovs-btn ovs-btn-line">
              <span>{isAr ? "استعرض أعمالنا" : "Explore our work"}</span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function StudioServicesPage({
  uid,
  brand,
  scheme,
  setOverride,
  cases,
  stats,
  steps,
  svc,
  svcItems,
  svcOpen,
  setSvcOpen,
  svcHover,
  setSvcHover,
  go,
  book,
}: {
  uid: string
  brand: string
  scheme: "light" | "dark"
  setOverride: React.Dispatch<React.SetStateAction<null | "light" | "dark">>
  cases?: OvsCase[]
  stats: OvsStat[] | null
  steps?: OvsStep[]
  svc: { kicker: string; title: string; text: string; items: OvsService[] } | null
  svcItems: OvsService[]
  svcOpen: number
  setSvcOpen: React.Dispatch<React.SetStateAction<number>>
  svcHover: number
  setSvcHover: React.Dispatch<React.SetStateAction<number>>
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="services"
        kickerNum="01"
        kickerText={isAr ? "الخدمات والباقات" : "Services & capabilities"}
        title={
          isAr
            ? `الهوية، تصميم المنتج والهندسة الإنتاجية في فريق واحد.`
            : `Brand, product UI and production engineering under one roof.`
        }
        lede={
          isAr
            ? "اختر سبرينت إطلاق مركّز أو فريقاً متفرغاً. جميع المخرجات تُسلّم مباشرة في مستودعاتك ومساحات التصميم الخاصة بك."
            : "Pick a focused sprint or a dedicated product crew. Every design system, repo and launch ships straight into your own accounts."
        }
        ctaLabel={isAr ? "ابدأ مشروعك الآن" : "Start a project"}
        go={go}
        book={book}
        switchLinks={[
          { label: isAr ? "الهوية" : "Brand", href: "/brand-identity" },
          { label: isAr ? "تصميم المنتجات" : "Product Design", href: "/product-design" },
          { label: isAr ? "أنظمة التصميم" : "Design Systems", href: "/design-systems" },
          { label: isAr ? "الهندسة" : "Engineering", href: "/engineering" },
        ]}
      />
      <ServicesSection
        uid={uid + "-srv"}
        svc={svc}
        svcItems={svcItems}
        svcOpen={svcOpen}
        setSvcOpen={setSvcOpen}
        svcHover={svcHover}
        setSvcHover={setSvcHover}
      />
      <BentoSection
        uid={uid + "-bento"}
        brand={brand}
        scheme={scheme}
        onSchemeChange={(next) => setOverride(next)}
        cases={cases}
        stats={stats ?? undefined}
        steps={steps}
        book={book}
      />
    </>
  )
}

export function StudioProcessPage({
  uid,
  pr,
  seed,
  qs,
  curQuote,
  quote,
  setQuote,
  quotePaused,
  setQuotePaused,
  still,
  usePhoto,
  photo,
  season,
  pal,
  setPhotoFail,
  go,
  book,
}: {
  uid: string
  pr: { kicker: string; title: string; steps: OvsStep[] } | null
  seed: number
  qs: OvsQuote[]
  curQuote: OvsQuote
  quote: number
  setQuote: React.Dispatch<React.SetStateAction<number>>
  quotePaused: boolean
  setQuotePaused: React.Dispatch<React.SetStateAction<boolean>>
  still: boolean
  usePhoto: boolean
  photo: string | null
  season: OvsSeason
  pal: OvsPalette
  setPhotoFail: React.Dispatch<React.SetStateAction<boolean>>
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="process"
        kickerNum="02"
        kickerText={isAr ? "منهجية التنفيذ" : "How we work"}
        title={
          isAr
            ? "من فكرة أولية إلى منتج حي في السوق خلال 8 أسابيع."
            : "From rough product idea to live launch in eight focused weeks."
        }
        lede={
          isAr
            ? "روابط معاينة يومية، عروض فيديو كل يوم جمعة، وتنفيذ متزامن بين التصميم والهندسة بلا فجوات تسليم."
            : "Daily live staging previews, Friday product demos, and tight designer-engineer pairing with zero agency handoff drag."
        }
        ctaLabel={isAr ? "احجز خطة السبرينت" : "Plan your sprint"}
        go={go}
        book={book}
      />
      <ProcessSection uid={uid + "-proc"} pr={pr} seed={seed} />
      <QuotesSection
        uid={uid + "-pq"}
        qs={qs}
        curQuote={curQuote}
        quote={quote}
        setQuote={setQuote}
        quotePaused={quotePaused}
        setQuotePaused={setQuotePaused}
        still={still}
        usePhoto={usePhoto}
        photo={photo}
        season={season}
        seed={seed}
        pal={pal}
        setPhotoFail={setPhotoFail}
      />
    </>
  )
}

interface CapabilityConfig {
  slug: CapabilitySlug
  art: OvsServiceArt
  num: string
  budget: { en: string; ar: string }
  timeline: { en: string; ar: string }
  kicker: { en: string; ar: string }
  title: { en: string; ar: string }
  lede: { en: string; ar: string }
  deliverables: { en: string[]; ar: string[] }
  stack: string[]
}

const CAPABILITY_MAP: Record<CapabilitySlug, CapabilityConfig> = {
  "brand-identity": {
    slug: "brand-identity",
    art: "brand",
    num: "01",
    budget: { en: "120K EGP", ar: "120 ألف ج.م" },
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
    stack: ["Figma", "Illustrator", "Tokens Studio", "React / Motion"],
  },
  "product-design": {
    slug: "product-design",
    art: "product",
    num: "02",
    budget: { en: "120K – 135K EGP", ar: "120 – 135 ألف ج.م" },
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
    stack: ["Figma", "Prototyping", "UX Architecture", "RTL/LTR Systems"],
  },
  "design-systems": {
    slug: "design-systems",
    art: "system",
    num: "03",
    budget: { en: "120K – 135K EGP", ar: "120 – 135 ألف ج.م" },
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
    stack: ["TypeScript", "Tailwind CSS", "Radix UI", "Figma Variables"],
  },
  engineering: {
    slug: "engineering",
    art: "code",
    num: "04",
    budget: { en: "135K – 150K EGP", ar: "135 – 150 ألف ج.م" },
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
    stack: ["React / Next.js", "Flutter", ".NET Core", "PostgreSQL"],
  },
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

      <section className="ovs-sec" style={{ paddingTop: "clamp(32px, 4vw, 60px)" }}>
        <div className="ovs-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[18px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-5">
                  <div className="text-[12.5px] text-[var(--ovs-ink2)]">
                    {isAr ? "النطاق الاستثماري" : "Typical investment"}
                  </div>
                  <div className="mt-1.5 text-[24px] font-semibold tabular-nums text-[var(--ovs-ink)]">
                    {isAr ? cfg.budget.ar : cfg.budget.en}
                  </div>
                </div>
                <div className="rounded-[18px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-5">
                  <div className="text-[12.5px] text-[var(--ovs-ink2)]">
                    {isAr ? "المدة المتوقعة" : "Typical sprint timeline"}
                  </div>
                  <div className="mt-1.5 text-[24px] font-semibold text-[var(--ovs-ink)]">
                    {isAr ? cfg.timeline.ar : cfg.timeline.en}
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6">
                <h2 className="text-[18px] font-medium text-[var(--ovs-ink)]">
                  {isAr ? "ما الذي تستلمه عملياً" : "What you receive"}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {(isAr ? cfg.deliverables.ar : cfg.deliverables.en).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14.5px] text-[var(--ovs-ink2)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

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

            <div className="lg:col-span-5 rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-5 overflow-hidden">
              <div className="mb-3 text-[12.5px] font-medium text-[var(--ovs-ink2)]">
                {isAr ? "معاينة تفاعلية للمجال" : "Interactive capability preview"}
              </div>
              <div className="relative h-[280px] rounded-[14px] overflow-hidden bg-[var(--ovs-card2)] flex items-center justify-center">
                <ServiceArt art={cfg.art} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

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
  const directLeads = [
    {
      name: isAr ? "إبراهيم خالد" : "Ebrahim Khaled",
      role: isAr ? "شريك مؤسس وهندسة الواجهات" : "Co-Founder & Frontend",
      mail: "ebrahiimkhaled5@gmail.com",
    },
    {
      name: isAr ? "أحمد حسام" : "Ahmed Hussam",
      role: isAr ? "مهندس برمجيات وواجهات 3D" : "Software Engineer & Frontend",
      mail: "ahmedsteet600@gmail.com",
    },
    {
      name: isAr ? "محمود وليد" : "Mahmoud Waleed",
      role: isAr ? "تصميم تجربة وواجهة المستخدم" : "UI & UX Design",
      mail: "mahmoudwaleed433@gmail.com",
    },
    {
      name: isAr ? "عمر عبد الرؤوف" : "Omar Abd El Raouf",
      role: isAr ? "تطوير تطبيقات الجوال Flutter" : "Mobile App Engineering",
      mail: "omarraouf1899@gmail.com",
    },
    {
      name: isAr ? "محمود الشافعي" : "Mahmoud Elshafiy",
      role: isAr ? "تطوير الباك إند .NET" : "Backend .NET Architecture",
      mail: "mahmoud.elshafiy294@gmail.com",
    },
  ]

  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="contact"
        kickerNum="03"
        kickerText={isAr ? "تواصل مباشر مع المؤسسين" : "Direct founder contact"}
        title={
          isAr
            ? `تحدث مباشرة مع الفريق الذي سيبني منتجك في ${brand}.`
            : `Talk directly with the ${brand} engineers & designers shipping your product.`
        }
        lede={
          isAr
            ? "لا وسطاء ولا فرق مبيعات. أرسل تفاصيل مشروعك وسيرد عليك أحد المؤسسين خلال يوم عمل واحد بخطة سبرينت واضحة."
            : "No account managers or sales queues. Share what you are building and a founder replies within one business day with a written sprint plan."
        }
        ctaLabel={isAr ? "أرسل رسالة مباشرة" : "Send a quick message"}
        go={go}
        book={book}
      />

      <section className="ovs-sec" style={{ paddingTop: "clamp(28px, 4vw, 52px)" }}>
        <div className="ovs-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[13px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                  {isAr ? "البريد الرسمي للاستوديو" : "Studio desk"}
                </div>
                <h2 className="mt-2 text-[22px] font-medium text-[var(--ovs-ink)]">
                  {email}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--ovs-ink2)]">
                  {isAr
                    ? "نعمل من مصر ومع مؤسسين حول العالم في المنطقة العربية وأوروبا وأمريكا بتوقيت القاهرة (GMT+2/+3)."
                    : "Operating out of Egypt with founders worldwide across MENA, Europe and North America (Cairo GMT+2/+3)."}
                </p>

                <div className="mt-5 flex flex-col gap-3 text-[13.5px] text-[var(--ovs-ink2)]">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                    <span>{isAr ? "القاهرة، مصر · عمل عن بُعد عالمياً" : "Egypt · Worldwide remote studio"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="h-4 w-4 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                    <span>{isAr ? "متوسط زمن الرد: أقل من 24 ساعة" : "Average response: under 24 hours"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]" />
                    <span>{isAr ? "نطاق المشاريع: 120 – 150 ألف ج.م" : "Typical sprints: 120K – 150K EGP"}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="button" className="ovs-btn ovs-btn-dark" onClick={book("contact-page")}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? "أرسل رسالة" : "Send message"}</span>
                </button>
                <button type="button" className="ovs-btn ovs-btn-line" onClick={book("project-scope")}>
                  <span>{isAr ? "ابدأ مشروعاً" : "Start a project"}</span>
                  <Arrow />
                </button>
                <button type="button" className="ovs-btn ovs-btn-line" onClick={copyEmail}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>
                    {copied
                      ? isAr
                        ? "تم نسخ البريد"
                        : "Email copied"
                      : isAr
                        ? "نسخ البريد"
                        : "Copy email"}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[22px] border border-[var(--ovs-line)] bg-[var(--ovs-card)] p-6">
              <h2 className="text-[18px] font-medium text-[var(--ovs-ink)]">
                {isAr ? "تواصل مباشر مع أعضاء الفريق" : "Direct team contacts"}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {directLeads.map((m) => (
                  <a
                    key={m.mail}
                    href={`mailto:${m.mail}`}
                    className="group flex flex-col justify-between gap-2 rounded-[14px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-4 transition-colors hover:border-[var(--ovs-ink)]"
                  >
                    <div>
                      <div className="text-[15px] font-medium text-[var(--ovs-ink)]">{m.name}</div>
                      <div className="text-[12.5px] text-[var(--ovs-ink2)]">{m.role}</div>
                    </div>
                    <div className="text-[12.5px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)] truncate">
                      {m.mail}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function StudioTeamPage({
  uid,
  brand,
  still,
  go,
  book,
}: {
  uid: string
  brand: string
  still: boolean
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="team"
        kickerNum="04"
        kickerText={isAr ? "الفريق التنفيذي" : "The Crew"}
        title={
          isAr
            ? "المصممون والمهندسون الذين يعملون معك منذ اليوم الأول."
            : "Every senior specialist building with your team from day one."
        }
        lede={
          isAr
            ? "فريق متكامل يجمع هندسة الواجهات، تجربة المستخدم، تطوير الجوال Flutter، وهندسة الباك إند .NET."
            : "A compact crew uniting UI/UX design, frontend engineering, Flutter mobile apps, and .NET backend systems."
        }
        ctaLabel={isAr ? "اعمل معنا" : "Work with us"}
        go={go}
        book={book}
      />
      <TeamSection uid={uid + "-team"} brand={brand} still={still} book={book} kickerNumber="02" />
    </>
  )
}

export function StudioCommunityPage({
  uid,
  qs,
  curQuote,
  quote,
  setQuote,
  quotePaused,
  setQuotePaused,
  still,
  usePhoto,
  photo,
  season,
  seed,
  pal,
  setPhotoFail,
  go,
  book,
}: {
  uid: string
  qs: OvsQuote[]
  curQuote: OvsQuote
  quote: number
  setQuote: React.Dispatch<React.SetStateAction<number>>
  quotePaused: boolean
  setQuotePaused: React.Dispatch<React.SetStateAction<boolean>>
  still: boolean
  usePhoto: boolean
  photo: string | null
  season: OvsSeason
  seed: number
  pal: OvsPalette
  setPhotoFail: React.Dispatch<React.SetStateAction<boolean>>
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="community"
        kickerNum="05"
        kickerText={isAr ? "مجتمع كودلي" : "Join the walk"}
        title={
          isAr
            ? "انضم إلى مجتمع المؤسسين والمطورين في كودلي."
            : "Join the founders and builders walking alongside Codly."
        }
        lede={
          isAr
            ? "أضف بريدك الإلكتروني أدناه لتحصل على شخصيتك في المسيرة وتنضم لإصداراتنا وتحديثات المشاريع."
            : "Subscribe with your email below to get your own walking avatar and stay close to new studio drops and launches."
        }
        ctaLabel={isAr ? "أرسل رسالة" : "Send message"}
        go={go}
        book={book}
      />
      <Skiper39 uid={uid + "-crowd"} />
      <QuotesSection
        uid={uid + "-cq"}
        qs={qs}
        curQuote={curQuote}
        quote={quote}
        setQuote={setQuote}
        quotePaused={quotePaused}
        setQuotePaused={setQuotePaused}
        still={still}
        usePhoto={usePhoto}
        photo={photo}
        season={season}
        seed={seed}
        pal={pal}
        setPhotoFail={setPhotoFail}
      />
    </>
  )
}

export function StudioTestimonialsPage({
  uid,
  still,
  go,
  book,
}: {
  uid: string
  still: boolean
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="testimonials"
        kickerNum="06"
        kickerText={isAr ? "قصص العملاء" : "Client stories"}
        title={
          isAr
            ? "نتائج حقيقية مع مؤسسين أطلقوا منتجاتهم بسرعة وثقة."
            : "Real stories from founders who launched faster with Codly."
        }
        lede={
          isAr
            ? "آراء وتجارب مؤسسي شركات التكنولوجيا والمنصات الرقمية بعد العمل المباشر مع فريق كودلي."
            : "Verified reviews from founders and product leads across MENA, Europe and North America who shipped with our crew."
        }
        ctaLabel={isAr ? "ابدأ قصتك معنا" : "Start your build"}
        go={go}
        book={book}
      />
      <TestimonialsSection uid={uid + "-ts"} still={still} book={book} kickerNumber="02" />
    </>
  )
}

export function StudioFaqPage({
  uid,
  fq,
  faqOpen,
  setFaqOpen,
  copied,
  email,
  copyEmail,
  go,
  book,
}: {
  uid: string
  fq: { kicker: string; title: string; text: string; items: OvsFaq[] } | null
  faqOpen: number
  setFaqOpen: React.Dispatch<React.SetStateAction<number>>
  copied: boolean
  email: string
  copyEmail: () => void
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}) {
  const { isAr } = useLanguage()
  return (
    <>
      <SubpageHeader
        uid={uid}
        sectionKey="faq"
        kickerNum="07"
        kickerText={isAr ? "الأسئلة الشائعة" : "Frequently asked"}
        title={
          isAr
            ? "إجابات مباشرة حول الأسعار، المدة، وملكية الكود."
            : "Straight answers on pricing, timelines and full code ownership."
        }
        lede={
          isAr
            ? "كل ما يهم المؤسسين معرفته قبل بدء السبرينت الأول مع كودلي."
            : "Everything founders usually ask before kicking off their first sprint with Codly."
        }
        ctaLabel={isAr ? "اسألنا مباشرة" : "Ask us directly"}
        go={go}
        book={book}
      />
      <FaqSection
        uid={uid + "-fq"}
        fq={fq}
        faqOpen={faqOpen}
        setFaqOpen={setFaqOpen}
        copied={copied}
        email={email}
        copyEmail={copyEmail}
        book={book}
      />
    </>
  )
}
