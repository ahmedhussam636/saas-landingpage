"use client"

import * as React from "react"
import { Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type {
  OverstoryStudioLandingProps,
  OvsCase,
  OvsFaq,
  OvsLink,
  OvsLogo,
  OvsMark,
  OvsMock,
  OvsPlan,
  OvsQuote,
  OvsSeason,
  OvsService,
  OvsServiceArt,
  OvsStat,
  OvsStep,
} from "./overstory/types"
import {
  DEFAULT_CASES,
  DEFAULT_CTA,
  DEFAULT_FAQ,
  DEFAULT_FOOTER,
  DEFAULT_HERO,
  DEFAULT_LINKS,
  DEFAULT_LOGOS,
  DEFAULT_MANIFESTO,
  DEFAULT_PLANS,
  DEFAULT_QUOTES,
  DEFAULT_SERVICES,
  DEFAULT_STATS,
  DEFAULT_STEPS,
  SEASONS,
} from "./overstory/defaults"
import { isEmail } from "./overstory/canopy"
import { readScheme } from "./overstory/marks"
import { OVS_CSS } from "./overstory/styles"
import { OVS_PHOTO } from "./overstory/photo"
import { ScrollProgressBar } from "./overstory/motion"
import { useOverstoryScroll } from "./overstory/useOverstoryScroll"
import {
  AR_CTA,
  AR_FAQ_META,
  AR_HERO,
  AR_LINKS,
  AR_MANIFESTO,
  AR_PROCESS_META,
  AR_QUOTES,
  AR_SERVICES_META,
  AR_STATS,
  AR_WORK_META,
  useLanguage,
} from "./overstory/i18n"
import { NavSection } from "./overstory/sections/NavSection"
import { HeroSection } from "./overstory/sections/HeroSection"
import { ManifestoSection } from "./overstory/sections/ManifestoSection"
import { ServicesSection } from "./overstory/sections/ServicesSection"
import { WorkSection } from "./overstory/sections/WorkSection"
import { ProcessSection } from "./overstory/sections/ProcessSection"
import { QuotesSection } from "./overstory/sections/QuotesSection"
import { TestimonialsSection } from "./overstory/sections/TestimonialsSection"
import { FaqSection } from "./overstory/sections/FaqSection"
import { BentoSection } from "./overstory/sections/BentoSection"
import { FinaleSection } from "./overstory/sections/FinaleSection"
import { BookingModal } from "./overstory/sections/BookingModal"
import { QuickMessageModal } from "./overstory/sections/QuickMessageModal"
import { AboutPage } from "./overstory/sections/AboutPage"
import { OurWorkPage } from "./overstory/sections/OurWorkPage"
import { LegalPage } from "./overstory/sections/LegalPage"
import { CookiePolicyPage } from "./overstory/sections/CookiePolicyPage"
import {
  CapabilityDetailPage,
  StudioCommunityPage,
  StudioContactPage,
  StudioFaqPage,
  StudioProcessPage,
  StudioServicesPage,
  StudioTeamPage,
  StudioTestimonialsPage,
} from "./overstory/sections/FooterDedicatedPages"
import AlertCookieNotice from "@/components/ui/cookie-notice"
import Skiper39 from "@/components/ui/skiper39"
import Footer27 from "@/components/watermelon-ui/footer-27"

const PrismaHero = React.lazy(() => import("@/components/ui/prisma-hero").then((m) => ({ default: m.PrismaHero })))
const TeamSection = React.lazy(() => import("./overstory/sections/TeamSection").then((m) => ({ default: m.TeamSection })))

export type {
  OverstoryStudioLandingProps,
  OvsCase,
  OvsFaq,
  OvsLink,
  OvsLogo,
  OvsMark,
  OvsMock,
  OvsPlan,
  OvsQuote,
  OvsSeason,
  OvsService,
  OvsServiceArt,
  OvsStat,
  OvsStep,
}

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

export default function OverstoryStudioLanding({
  brand = "Codly",
  links = DEFAULT_LINKS,
  status = null,
  hero,
  logos = DEFAULT_LOGOS as OvsLogo[],
  manifesto = DEFAULT_MANIFESTO,
  stats = DEFAULT_STATS,
  services,
  work,
  process,
  quotes = DEFAULT_QUOTES as OvsQuote[],
  pricing,
  faq,
  cta = DEFAULT_CTA,
  footer = DEFAULT_FOOTER,
  email = "hello@codly.studio",
  currency = "EGP",
  season = "summer",
  photo = OVS_PHOTO,
  seed = 7,
  theme = "auto",
  themeToggle = true,
  onBook,
  onSubscribe,
  height = "100svh",
  className = "",
}: OverstoryStudioLandingProps) {
  const { lang, isAr, dir } = useLanguage()
  const uid = "ovs" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const root = React.useRef(null as HTMLDivElement | null)
  const effectiveLinks = isAr && links === DEFAULT_LINKS ? AR_LINKS : links
  const H = isAr && !hero ? AR_HERO : { ...DEFAULT_HERO, ...hero }
  const words = H.words && H.words.length ? H.words : isAr ? AR_HERO.words : DEFAULT_HERO.words
  const effectiveManifesto = isAr && manifesto === DEFAULT_MANIFESTO ? AR_MANIFESTO : manifesto
  const effectiveStats = isAr && stats === DEFAULT_STATS ? AR_STATS : stats
  const svc = services === null ? null : isAr && !services ? AR_SERVICES_META : {
    kicker: services?.kicker || "What we grow",
    title: services?.title || "One team for the brand, the product and the code behind it.",
    text: services?.text || "Pick a single sprint or keep the whole crew. Either way you get senior people who have shipped this before.",
    items: services?.items || (DEFAULT_SERVICES as OvsService[]),
  }
  const wk = work === null ? null : isAr && !work ? {
    kicker: AR_WORK_META.kicker,
    title: AR_WORK_META.title,
    next: AR_WORK_META.next,
    items: AR_WORK_META.items,
  } : {
    kicker: work?.kicker || "Selected work",
    title: work?.title || "Products we helped grow.",
    next: work?.next || "Your product, next",
    items: work?.items || (DEFAULT_CASES as OvsCase[]),
  }
  const pr = process === null ? null : isAr && !process ? AR_PROCESS_META : { kicker: process?.kicker || "How we work", title: process?.title || "From seed to canopy in eight weeks.", steps: process?.steps || DEFAULT_STEPS }
  const pc = pricing === null ? null : {
    kicker: pricing?.kicker || "Engagements",
    title: pricing?.title || "Simple pricing. No surprises at the end of the month.",
    text: pricing?.text || "Every engagement starts with a free 30-minute call and a written plan.",
    plans: pricing?.plans || (DEFAULT_PLANS as OvsPlan[]),
    quarterlyNote: pricing?.quarterlyNote || "Save 10%",
  }
  const fq = faq === null ? null : isAr && !faq ? AR_FAQ_META : { kicker: faq?.kicker || "Questions", title: faq?.title || "Things founders ask us first.", text: faq?.text || "Anything else, write to us. A founder answers every email.", items: faq?.items || DEFAULT_FAQ }
  const effectiveQuotes = isAr && quotes === (DEFAULT_QUOTES as OvsQuote[]) ? AR_QUOTES : quotes
  const effectiveCta = isAr && cta === DEFAULT_CTA ? AR_CTA : cta
  const ft = footer === null ? null : {
    columns: footer?.columns || DEFAULT_FOOTER.columns,
    city: footer?.city || DEFAULT_FOOTER.city,
    timeZone: footer?.timeZone || DEFAULT_FOOTER.timeZone,
    note: footer?.note || DEFAULT_FOOTER.note,
  }
  const pal = SEASONS[season] || SEASONS.summer

  const [scheme, setScheme] = React.useState("light" as "light" | "dark")
  const [override, setOverride] = React.useState(null as null | "light" | "dark")
  const [still, setStill] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const [photoFail, setPhotoFail] = React.useState(false)
  const usePhoto = !!photo && !photoFail
  const [active, setActive] = React.useState("")
  const [svcOpen, setSvcOpen] = React.useState(-1)
  const [svcHover, setSvcHover] = React.useState(0)
  const [quarterly, setQuarterly] = React.useState(false)
  const [faqOpen, setFaqOpen] = React.useState(0)
  const [quote, setQuote] = React.useState(0)
  const [quotePaused, setQuotePaused] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [mail, setMail] = React.useState("")
  const [mailState, setMailState] = React.useState("idle" as "idle" | "sending" | "done" | "error" | "invalid")
  const [caseIdx, setCaseIdx] = React.useState(0)
  const [bookingFrom, setBookingFrom] = React.useState<string | null>(null)
  const [quickMessageFrom, setQuickMessageFrom] = React.useState<string | null>(null)
  type PageKey =
    | "home"
    | "about"
    | "work"
    | "services"
    | "process"
    | "contact"
    | "brand-identity"
    | "product-design"
    | "design-systems"
    | "engineering"
    | "team"
    | "community"
    | "testimonials"
    | "faq"
    | "fair-use"
    | "terms"
    | "subprocessors"
    | "privacy"
    | "cookies"
  const location = useLocation()
  const navigate = useNavigate()
  const page: PageKey = React.useMemo(() => {
    const p = location.pathname
    if (p === "/about") return "about"
    if (p === "/work" || p === "/our-work") return "work"
    if (p === "/services") return "services"
    if (p === "/process") return "process"
    if (p === "/contact") return "contact"
    if (p === "/brand-identity") return "brand-identity"
    if (p === "/product-design") return "product-design"
    if (p === "/design-systems") return "design-systems"
    if (p === "/engineering") return "engineering"
    if (p === "/team") return "team"
    if (p === "/community") return "community"
    if (p === "/testimonials") return "testimonials"
    if (p === "/faq") return "faq"
    if (p === "/fair-use") return "fair-use"
    if (p === "/terms") return "terms"
    if (p === "/subprocessors") return "subprocessors"
    if (p === "/privacy") return "privacy"
    if (p === "/cookie-policy" || p === "/cookies") return "cookies"
    return "home"
  }, [location.pathname])
  const pendingSec = React.useRef<string | null>(null)
  const heroIn = React.useRef(null as null | (() => void))
  const heroReady = React.useRef(false)
  const gust = React.useRef(null as null | ((x: number) => void))

  React.useEffect(() => {
    heroReady.current = false
    setActive(page === "home" ? "" : page === "cookies" ? "cookie-policy" : page)
  }, [page])

  React.useEffect(() => {
    const routeMeta: Record<PageKey, { title: string; description: string }> = isAr
      ? {
          home: {
            title: `${brand} — تصميم وهندسة لمشاريع البرمجيات السحابية الناشئة`,
            description:
              "فريق متمرّس للتصميم والهندسة لمشاريع البرمجيات السحابية والذكاء الاصطناعي. نطلق الهوية وواجهة المنتج والكود الإنتاجي في أسابيع.",
          },
          about: {
            title: `من نحن — ${brand} استوديو تصميم وهندسة البرمجيات السحابية`,
            description:
              "تعرّف على الفريق المتكامل في مصر وعن بُعد الذي يجمع الهوية وتصميم المنتجات وتطوير TypeScript لمؤسسي البرمجيات السحابية.",
          },
          work: {
            title: `أعمالنا — استوديو ${brand}`,
            description:
              "استكشف إطلاقات مختارة في البرمجيات السحابية والذكاء الاصطناعي والتقنية المالية من تصميم وهندسة كودلي.",
          },
          services: {
            title: `الخدمات — ${brand}`,
            description: `باقات الهوية وتصميم المنتجات وهندسة البرمجيات المتكاملة من استوديو ${brand}.`,
          },
          process: {
            title: `كيف نعمل — ${brand}`,
            description: `منهجية التنفيذ السريع في ${brand} من الفكرة إلى الإطلاق خلال 8 أسابيع.`,
          },
          contact: {
            title: `تواصل معنا — ${brand}`,
            description: `تواصل مباشرة مع فريق ومؤسسي ${brand} لبدء مشروعك الرقمي.`,
          },
          "brand-identity": {
            title: `الهوية والعلامة التجارية — ${brand}`,
            description: `تصميم الهوية البصرية ونظام الألوان والخطوط لمنتجك في ${brand}.`,
          },
          "product-design": {
            title: `تصميم المنتجات (UI/UX) — ${brand}`,
            description: `تصميم تجارب الاستخدام وواجهات التطبيقات والويب في ${brand}.`,
          },
          "design-systems": {
            title: `أنظمة التصميم — ${brand}`,
            description: `مكتبات مكونات Figma و TypeScript متكاملة من ${brand}.`,
          },
          engineering: {
            title: `هندسة متكاملة — ${brand}`,
            description: `تطوير الويب وتطبيقات الجوال Flutter وخوادم .NET في ${brand}.`,
          },
          team: {
            title: `الفريق — ${brand}`,
            description: `تعرّف على المصممين والمهندسين في استوديو ${brand}.`,
          },
          community: {
            title: `مجتمع ${brand} — انضم إلينا`,
            description: `اشترك ببريدك الإلكتروني للانضمام لمجتمع المؤسسين في ${brand}.`,
          },
          testimonials: {
            title: `قصص العملاء — ${brand}`,
            description: `آراء وتجارب المؤسسين مع فريق ${brand}.`,
          },
          faq: {
            title: `الأسئلة الشائعة — ${brand}`,
            description: `إجابات مباشرة حول الأسعار وملكية الكود والعمل مع ${brand}.`,
          },
          "fair-use": {
            title: `الاستخدام العادل — ${brand}`,
            description: `سياسة الاستخدام العادل وإيقاع العمل في استوديو ${brand}.`,
          },
          terms: {
            title: `الشروط والأحكام — ${brand}`,
            description: `الشروط الواضحة التي تحكم باقات العمل في ${brand} وحقوق الملكية الفكرية والسرية.`,
          },
          subprocessors: {
            title: `المعالجون الفرعيون — ${brand}`,
            description: `الأدوات ومزودو البنية التحتية المعتمدون لدى استوديو ${brand}.`,
          },
          privacy: {
            title: `سياسة الخصوصية — ${brand}`,
            description: `كيف يتعامل استوديو ${brand} مع الاستفسارات والتخزين المحلي في المتصفح وحقوق بياناتك.`,
          },
          cookies: {
            title: `سياسة الكوكيز — ${brand}`,
            description: `كيف يستخدم استوديو ${brand} التخزين المحلي البسيط لحفظ تفضيلاتك فقط.`,
          },
        }
      : {
          home: {
            title: `${brand} — Design & Engineering for SaaS Startups`,
            description:
              "Senior design and engineering crew for SaaS and AI startups. Ship brand, product UI, and production code in weeks—book an intro call.",
          },
          about: {
            title: `About ${brand} — Senior SaaS Design & Engineering Studio`,
            description:
              "Meet the compact senior crew in Egypt & remote uniting brand identity, product design, and production TypeScript for ambitious SaaS founders.",
          },
          work: {
            title: `Our Work — ${brand} Studio`,
            description:
              "Explore selected SaaS, AI, and fintech launches crafted end-to-end by Codly Studio.",
          },
          services: {
            title: `Services — ${brand} Studio`,
            description: `Full-stack product design, branding, and engineering sprints by ${brand}.`,
          },
          process: {
            title: `How We Work — ${brand} Studio`,
            description: `See how ${brand} ships from napkin sketch to production launch in eight weeks.`,
          },
          contact: {
            title: `Contact — ${brand} Studio`,
            description: `Reach the ${brand} engineering and design team directly to scope your product.`,
          },
          "brand-identity": {
            title: `Brand & Identity — ${brand} Studio`,
            description: `Visual identity, marks, and launch direction crafted for software startups by ${brand}.`,
          },
          "product-design": {
            title: `Product Design — ${brand} Studio`,
            description: `UI/UX workflows, high-craft interfaces, and prototypes built by ${brand}.`,
          },
          "design-systems": {
            title: `Design Systems — ${brand} Studio`,
            description: `Token-driven Figma & TypeScript component systems built by ${brand}.`,
          },
          engineering: {
            title: `Full-Stack Engineering — ${brand} Studio`,
            description: `Production React, Next.js, Flutter mobile & .NET APIs engineered by ${brand}.`,
          },
          team: {
            title: `The Crew — ${brand} Studio`,
            description: `Meet the designers and engineers behind ${brand} Studio.`,
          },
          community: {
            title: `Join the Walk — ${brand} Community`,
            description: `Subscribe with your email to join the ${brand} community crowd.`,
          },
          testimonials: {
            title: `Client Stories — ${brand} Studio`,
            description: `Verified founder testimonials and outcomes from shipping with ${brand}.`,
          },
          faq: {
            title: `FAQ — ${brand} Studio`,
            description: `Answers on ${brand} Studio pricing, sprints, and full IP ownership.`,
          },
          "fair-use": {
            title: `Fair Use Policy — ${brand}`,
            description: `Sprint cadence, revision fairness, and acceptable use rules at ${brand} Studio.`,
          },
          terms: {
            title: `Terms & Conditions — ${brand}`,
            description: `Plain-English terms governing ${brand} Studio sprints, Product Partner subscriptions, IP ownership, billing, and confidentiality.`,
          },
          subprocessors: {
            title: `Subprocessors — ${brand}`,
            description: `Verified design, code, hosting, and billing vendors used by ${brand} Studio.`,
          },
          privacy: {
            title: `Privacy Policy — ${brand}`,
            description: `How ${brand} Studio handles inquiries, minimal browser storage, subprocessors, and your data privacy rights.`,
          },
          cookies: {
            title: `Cookie Policy — ${brand}`,
            description: `How ${brand} Studio uses minimal browser storage and essential cookies to remember your preferences.`,
          },
        }
    const meta = routeMeta[page]
    const fullUrl =
      window.location.origin +
      window.location.pathname +
      (location.pathname !== "/" ? `#${location.pathname}` : "")
    const ogImageUrl = window.location.origin + "/og-image.webp"

    document.title = meta.title
    const setMeta = (selector: string, content: string, attr = "content") => {
      document.querySelector(selector)?.setAttribute(attr, content)
    }
    setMeta('meta[name="title"]', meta.title)
    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
    setMeta('meta[property="og:url"]', fullUrl)
    setMeta('meta[property="og:image"]', ogImageUrl)
    setMeta('meta[name="twitter:title"]', meta.title)
    setMeta('meta[name="twitter:description"]', meta.description)
    setMeta('meta[name="twitter:image"]', ogImageUrl)
    setMeta('link[rel="canonical"]', fullUrl, "href")
  }, [page, brand, location.pathname, isAr])

  // scheme: an explicit theme, else the nav switch, else the host's .dark class
  React.useEffect(() => {
    const apply = () => setScheme(override || readScheme(theme))
    apply()
    if (theme !== "auto" || override) return
    const mo = new MutationObserver(apply)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [theme, override])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setStill(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const go = React.useCallback((href?: string) => (e?: React.MouseEvent) => {
    if (!href) return
    const routeTarget: Record<string, { page: Exclude<PageKey, "home">; path: string }> = {
      "/about": { page: "about", path: "/about" },
      "#about-page": { page: "about", path: "/about" },
      "/work": { page: "work", path: "/work" },
      "/our-work": { page: "work", path: "/work" },
      "/services": { page: "services", path: "/services" },
      "/process": { page: "process", path: "/process" },
      "/contact": { page: "contact", path: "/contact" },
      "/brand-identity": { page: "brand-identity", path: "/brand-identity" },
      "/product-design": { page: "product-design", path: "/product-design" },
      "/design-systems": { page: "design-systems", path: "/design-systems" },
      "/engineering": { page: "engineering", path: "/engineering" },
      "/team": { page: "team", path: "/team" },
      "/community": { page: "community", path: "/community" },
      "/testimonials": { page: "testimonials", path: "/testimonials" },
      "/faq": { page: "faq", path: "/faq" },
      "/fair-use": { page: "fair-use", path: "/fair-use" },
      "/terms": { page: "terms", path: "/terms" },
      "#terms": { page: "terms", path: "/terms" },
      "/subprocessors": { page: "subprocessors", path: "/subprocessors" },
      "/privacy": { page: "privacy", path: "/privacy" },
      "#privacy": { page: "privacy", path: "/privacy" },
      "/cookie-policy": { page: "cookies", path: "/cookie-policy" },
      "/cookies": { page: "cookies", path: "/cookie-policy" },
      "#cookies": { page: "cookies", path: "/cookie-policy" },
      "#cookie-policy": { page: "cookies", path: "/cookie-policy" },
    }
    const target = routeTarget[href]
    if (target) {
      e?.preventDefault()
      setMenu(false)
      if (page !== target.page) {
        heroReady.current = false
        navigate(target.path)
        window.scrollTo({ top: 0, behavior: "auto" })
      } else {
        window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
      }
      return
    }
    if (href === "/") {
      e?.preventDefault()
      setMenu(false)
      if (page !== "home") {
        heroReady.current = false
        navigate("/")
        window.scrollTo({ top: 0, behavior: "auto" })
      } else {
        window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
      }
      return
    }
    if (!href.startsWith("#") || href.length < 2) return
    const secName = href.slice(1)
    const el = root.current?.querySelector('[data-sec="' + secName + '"]')
    if (!el) {
      if (page !== "home") {
        e?.preventDefault()
        setMenu(false)
        pendingSec.current = secName
        heroReady.current = false
        navigate("/")
      }
      return
    }
    e?.preventDefault()
    setMenu(false)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
  }, [page, still, navigate])

  React.useEffect(() => {
    if (page !== "home" || !pendingSec.current) return
    const secName = pendingSec.current
    pendingSec.current = null
    const timer = window.setTimeout(() => {
      const el = root.current?.querySelector('[data-sec="' + secName + '"]')
      el?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [page, still])

  const closeBooking = React.useCallback(() => setBookingFrom(null), [])
  const closeQuickMessage = React.useCallback(() => setQuickMessageFrom(null), [])

  const book = React.useCallback((from: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenu(false)
    if (onBook) {
      onBook(from)
      return
    }
    const quickMessageTriggers = new Set([
      "faq",
      "legal-privacy",
      "legal-terms",
      "legal-cookies",
      "contact-page",
    ])
    if (quickMessageTriggers.has(from)) {
      setBookingFrom(null)
      setQuickMessageFrom(from)
    } else {
      setQuickMessageFrom(null)
      setBookingFrom(from)
    }
  }, [onBook])

  // nav: crisp canopy -> scrolled glass -> solid pill, hysteresis hide/show, accurate scroll-spy across lazy sections
  React.useEffect(() => {
    const r = root.current
    if (!r) return
    if (page !== "home") {
      setActive(page)
    }

    let lastY = window.scrollY
    let hidden = false
    let raf = 0

    const getScrollSpySection = () => {
      if (page !== "home") return page
      if (window.scrollY < 80) return ""
      const probeY = Math.min(Math.max(window.innerHeight * 0.36, 140), 420)
      const sections = r.querySelectorAll<HTMLElement>("[data-sec]")
      let matched = ""
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = sec.dataset.sec || ""
        }
      })
      return matched
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const top = r.getBoundingClientRect().top + y
        const scrolled = page !== "home" || y > top + 36
        const solidThreshold =
          !usePhoto || still
            ? top + 64
            : top + Math.min(540, Math.max(240, window.innerHeight * 0.54))
        const solid = page !== "home" || y >= solidThreshold

        r.toggleAttribute("data-scrolled", scrolled)
        r.toggleAttribute("data-solid", solid)

        const delta = y - lastY
        const doc = document.documentElement
        const nearBottom = y + window.innerHeight >= doc.scrollHeight - 72
        const hideThreshold = top + 380

        if (menu || y <= top + 140) {
          hidden = false
          lastY = y
        } else if (delta > 8 && y > hideThreshold && !nearBottom) {
          hidden = true
          lastY = y
        } else if (delta < -6) {
          hidden = false
          lastY = y
        } else if (Math.abs(delta) >= 6) {
          lastY = y
        }

        r.toggleAttribute("data-navhide", hidden)

        const nextActive = getScrollSpySection()
        setActive((prev) => (prev === nextActive ? prev : nextActive))
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    onScroll()

    const mo = new MutationObserver(() => {
      const nextActive = getScrollSpySection()
      setActive((prev) => (prev === nextActive ? prev : nextActive))
    })
    mo.observe(r, { childList: true, subtree: true })

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
      mo.disconnect()
    }
  }, [page, menu, usePhoto, still])

  // phone menu: Escape closes, focus moves in and comes back
  const menuBtn = React.useRef(null as HTMLButtonElement | null)
  const sheet = React.useRef(null as HTMLDivElement | null)
  React.useEffect(() => {
    if (!menu) return
    const first = sheet.current?.querySelector("a,button") as HTMLElement | null
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false)
        menuBtn.current?.focus()
      }
      if (e.key === "Tab" && sheet.current) {
        const f = Array.from(sheet.current.querySelectorAll("a,button")) as HTMLElement[]
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menu])

  useOverstoryScroll({
    root,
    still,
    usePhoto,
    page,
    lang,
    heroIn,
    heroReady,
    gust,
    setCaseIdx,
    quoteCount: effectiveQuotes?.length || 0,
    quote,
    quotePaused,
    setQuote,
  })

  const copyEmail = () => {
    const done = () => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, done)
    else done()
  }

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isEmail(mail)) {
      setMailState("invalid")
      return
    }
    setMailState("sending")
    let ok = true
    try {
      const res = onSubscribe ? await onSubscribe(mail.trim()) : await new Promise((r) => window.setTimeout(() => r(true), 700))
      if (res === false) ok = false
    } catch {
      ok = false
    }
    setMailState(ok ? "done" : "error")
    if (ok) setMail("")
  }

  const qs = effectiveQuotes || []
  const curQuote = qs[quote % Math.max(1, qs.length)]
  const svcItems = svc?.items || []
  const style = {
    "--ovs-h": height,
    "--ovs-accent": pal.accent,
    "--ovs-soft": pal.soft,
  } as React.CSSProperties

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={root}
        dir={dir}
        lang={lang}
        className={"ovs-root " + className}
        data-scheme={scheme}
        data-season={season}
        data-photo={usePhoto && page === "home" ? "" : undefined}
        data-menu={menu ? "" : undefined}
        style={style}
      >
        <style>{OVS_CSS}</style>
        <ScrollProgressBar />
        <a className="ovs-skip" href={"#" + uid + "main"}>
          {isAr ? "تخطي إلى المحتوى" : "Skip to content"}
        </a>

      <NavSection
        uid={uid}
        root={root}
        still={still}
        brand={brand}
        links={effectiveLinks}
        active={active}
        themeToggle={themeToggle}
        scheme={scheme}
        setOverride={setOverride}
        menu={menu}
        setMenu={setMenu}
        menuBtn={menuBtn}
        sheet={sheet}
        go={go}
        book={book}
      />

      <main id={uid + "main"}>
        <Routes>
          <Route
            path="/about"
            element={
              <>
                <AboutPage
                  uid={uid}
                  brand={brand}
                  still={still}
                  stats={effectiveStats}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "ab"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/work"
            element={
              <>
                <OurWorkPage
                  uid={uid}
                  brand={brand}
                  still={still}
                  cases={wk?.items || (DEFAULT_CASES as OvsCase[])}
                  stats={effectiveStats}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "wk"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/our-work"
            element={
              <>
                <OurWorkPage
                  uid={uid}
                  brand={brand}
                  still={still}
                  cases={wk?.items || (DEFAULT_CASES as OvsCase[])}
                  stats={effectiveStats}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "wk2"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <StudioServicesPage
                  uid={uid}
                  brand={brand}
                  scheme={scheme}
                  setOverride={setOverride}
                  cases={wk?.items}
                  stats={effectiveStats}
                  steps={pr?.steps}
                  svc={svc}
                  svcItems={svcItems}
                  svcOpen={svcOpen}
                  setSvcOpen={setSvcOpen}
                  svcHover={svcHover}
                  setSvcHover={setSvcHover}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "svc"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/process"
            element={
              <>
                <StudioProcessPage
                  uid={uid}
                  pr={pr}
                  seed={seed}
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
                  pal={pal}
                  setPhotoFail={setPhotoFail}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "pr"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <StudioContactPage
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          {(["brand-identity", "product-design", "design-systems", "engineering"] as const).map((cap) => (
            <Route
              key={cap}
              path={"/" + cap}
              element={
                <>
                  <CapabilityDetailPage capability={cap} uid={uid} go={go} book={book} />
                  <FinaleSection
                    uid={uid + cap}
                    cta={effectiveCta}
                    usePhoto={usePhoto}
                    photo={photo}
                    season={season}
                    scheme={scheme}
                    seed={seed}
                    pal={pal}
                    email={email}
                    copied={copied}
                    copyEmail={copyEmail}
                    book={book}
                    onBook={onBook}
                  />
                </>
              }
            />
          ))}
          <Route
            path="/team"
            element={
              <>
                <StudioTeamPage uid={uid} brand={brand} still={still} go={go} book={book} />
                <FinaleSection
                  uid={uid + "tm"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/community"
            element={
              <>
                <StudioCommunityPage
                  uid={uid}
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
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "cm"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/testimonials"
            element={
              <>
                <StudioTestimonialsPage uid={uid} still={still} go={go} book={book} />
                <FinaleSection
                  uid={uid + "tsm"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/faq"
            element={
              <>
                <StudioFaqPage
                  uid={uid}
                  fq={fq}
                  faqOpen={faqOpen}
                  setFaqOpen={setFaqOpen}
                  copied={copied}
                  email={email}
                  copyEmail={copyEmail}
                  go={go}
                  book={book}
                />
                <FinaleSection
                  uid={uid + "fq"}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
              </>
            }
          />
          <Route
            path="/fair-use"
            element={
              <LegalPage
                mode="fair-use"
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="/terms"
            element={
              <LegalPage
                mode="terms"
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="/subprocessors"
            element={
              <LegalPage
                mode="subprocessors"
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <LegalPage
                mode="privacy"
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="/cookie-policy"
            element={
              <CookiePolicyPage
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="/cookies"
            element={
              <CookiePolicyPage
                uid={uid}
                brand={brand}
                email={email}
                copied={copied}
                copyEmail={copyEmail}
                go={go}
                book={book}
              />
            }
          />
          <Route
            path="*"
            element={
              <>
                <HeroSection
                  uid={uid}
                  status={status}
                  H={H}
                  words={words}
                  logos={logos}
                  still={still}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  heroReady={heroReady}
                  heroIn={heroIn}
                  gust={gust}
                  setPhotoFail={setPhotoFail}
                  go={go}
                />
                <ManifestoSection uid={uid} logos={logos} manifesto={effectiveManifesto} stats={effectiveStats} />
                <ServicesSection
                  uid={uid}
                  svc={svc}
                  svcItems={svcItems}
                  svcOpen={svcOpen}
                  setSvcOpen={setSvcOpen}
                  svcHover={svcHover}
                  setSvcHover={setSvcHover}
                />
                <WorkSection uid={uid} wk={wk} caseIdx={caseIdx} go={go} book={book} />
                <ProcessSection uid={uid} pr={pr} seed={seed} />
                <QuotesSection
                  uid={uid}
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
                <TestimonialsSection uid={uid} still={still} book={book} kickerNumber="05" />
                {pc ? (
                  <div data-sec="pricing">
                    <React.Suspense fallback={<div className="h-screen w-full" />}>
                      <PrismaHero onMessageClick={book("showcase")} />
                    </React.Suspense>
                  </div>
                ) : null}
                <FaqSection
                  uid={uid}
                  fq={fq}
                  faqOpen={faqOpen}
                  setFaqOpen={setFaqOpen}
                  copied={copied}
                  email={email}
                  copyEmail={copyEmail}
                  book={book}
                />
                <BentoSection
                  uid={uid}
                  brand={brand}
                  scheme={scheme}
                  onSchemeChange={(next) => setOverride(next)}
                  cases={wk?.items}
                  stats={effectiveStats ?? undefined}
                  steps={pr?.steps}
                  book={book}
                />
                <React.Suspense fallback={<div className="min-h-[420px] w-full" />}>
                  <TeamSection uid={uid} brand={brand} still={still} book={book} />
                </React.Suspense>
                <FinaleSection
                  uid={uid}
                  cta={effectiveCta}
                  usePhoto={usePhoto}
                  photo={photo}
                  season={season}
                  scheme={scheme}
                  seed={seed}
                  pal={pal}
                  email={email}
                  copied={copied}
                  copyEmail={copyEmail}
                  book={book}
                  onBook={onBook}
                />
                <Skiper39 uid={uid} />
              </>
            }
          />
        </Routes>
      </main>
      <AlertCookieNotice still={still} onLearnMore={() => setMenu(false)} />
      <BookingModal
        open={bookingFrom !== null}
        triggerFrom={bookingFrom}
        brand={brand}
        email={email}
        currency={currency}
        still={still}
        onClose={closeBooking}
        onSwitchToMessage={() => {
          setBookingFrom(null)
          setQuickMessageFrom("switched")
        }}
      />
      <QuickMessageModal
        open={quickMessageFrom !== null}
        triggerFrom={quickMessageFrom}
        brand={brand}
        email={email}
        still={still}
        onClose={closeQuickMessage}
        onSwitchToProject={() => {
          setQuickMessageFrom(null)
          setBookingFrom("project-scope")
        }}
      />
      </div>
      {ft ? (
        <div dir={dir} lang={lang}>
          <Footer27
            brand={brand}
            email={email}
            onNavigate={(href, e) => go(href)(e)}
            onBook={book}
          />
        </div>
      ) : null}
    </MotionConfig>
  )
}
