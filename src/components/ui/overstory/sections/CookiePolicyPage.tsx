import * as React from "react"
import { ArrowLeft, Check, Copy, SlidersHorizontal } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"
import {
  COOKIE_CONSENT_KEY,
  COOKIE_RESET_EVENT,
} from "@/components/ui/cookie-notice"
import { Kicker, Split } from "../marks"
import { useLanguage } from "../i18n"

interface CookieClause {
  id: string
  num: string
  title: string
  summary: string
  paragraphs: string[]
  bullets?: string[]
}

interface CookiePolicyPageProps {
  uid: string
  brand: string
  email: string
  copied: boolean
  copyEmail: () => void
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}

function getCookieClauses(brand: string): CookieClause[] {
  return [
    {
      id: "what-are-cookies",
      num: "01",
      title: "What cookies & local storage we use",
      summary:
        "Lightweight browser storage only—never invasive cross-site tracking",
      paragraphs: [
        `Cookies and browser localStorage are small pieces of data stored locally on your device. ${brand} keeps storage strictly minimal so the site loads quickly and remembers the choices you make during a visit.`,
        "We do not run third-party advertising pixels, behavioral retargeting scripts, or cross-site data brokers on this website.",
      ],
    },
    {
      id: "essential-storage",
      num: "02",
      title: "Essential & functional keys",
      summary: "Remembers your consent banner decision and page state",
      paragraphs: [
        "Essential storage keys are necessary for core site behavior and remembering the privacy preferences you selected in the notification banner.",
      ],
      bullets: [
        "codly_cookie_consent — remembers whether you clicked Accept or Decline in the cookie notification.",
        "Session routing & navigation state — preserves clean client-side scrolling when switching between pages and sections.",
      ],
    },
    {
      id: "interface-preferences",
      num: "03",
      title: "Experience & community preferences",
      summary: "Stores your community walk count and visual preferences locally",
      paragraphs: [
        "When enabled, preference storage keeps playful and ergonomic touches consistent across reloads without sending personal identifiers to a server.",
      ],
      bullets: [
        "codly_community_subscribers_v1 — stores community email subscriptions and generated member avatars starting from 11 members.",
        "Light / dark scheme state — honors your chosen palette or your device prefers-color-scheme setting.",
      ],
    },
    {
      id: "no-ad-trackers",
      num: "04",
      title: "No third-party ad networks",
      summary: "Zero ad cookies, fingerprinting or third-party data reselling",
      paragraphs: [
        `${brand} does not place third-party advertising cookies on your browser or sell browsing behavior to third parties. External font and CDN assets are fetched strictly to render typography and interactive visuals.`,
      ],
    },
    {
      id: "manage-cookies",
      num: "05",
      title: "Managing or clearing your choices",
      summary: "Update your choice below or clear browser storage anytime",
      paragraphs: [
        "You can change your cookie preference anytime using the interactive controls below, reopen the cookie notice popup, or clear site data directly in Chrome, Safari, Firefox, or Edge settings.",
      ],
    },
  ]
}

function getArCookieClauses(brand: string): CookieClause[] {
  return [
    {
      id: "what-are-cookies",
      num: "01",
      title: "ملفات الارتباط والتخزين المحلي الذي نستخدمه",
      summary: "تخزين محلي خفيف فقط — بلا تتبع متطفل عبر المواقع",
      paragraphs: [
        `ملفات تعريف الارتباط ومساحة localStorage هي بيانات صغيرة تُحفظ محلياً على جهازك. تبقي ${brand} التخزين في أضيق الحدود ليعمل الموقع بسرعة ويتذكر اختياراتك أثناء الزيارة.`,
        "لا نستخدم أي بكسلات إعلانية من أطراف ثالثة أو سكربتات إعادة استهداف سلوكي أو وسطاء بيانات.",
      ],
    },
    {
      id: "essential-storage",
      num: "02",
      title: "مفاتيح التخزين الأساسية والوظيفية",
      summary: "يتذكر قرار الموافقة في الإشعار وحالة الصفحات",
      paragraphs: [
        "المفاتيح الأساسية ضرورية لعمل الموقع وتذكّر تفضيلات الخصوصية التي اخترتها في شريط الإشعار.",
      ],
      bullets: [
        "codly_cookie_consent — يحفظ ما إذا اخترت «موافق» أو «رفض» في إشعار الكوكيز.",
        "codly_lang — يحفظ تفضيل اللغة واتجاه العرض (العربية أو الإنجليزية).",
        "حالة التنقل — تحافظ على التمرير السلس عند الانتقال بين الصفحات والأقسام.",
      ],
    },
    {
      id: "interface-preferences",
      num: "03",
      title: "تفضيلات التجربة والمجتمع",
      summary: "يحفظ عدد أعضاء المجتمع والوضع النهاري/الليلي محلياً",
      paragraphs: [
        "عند تفعيلها، تحافظ تفضيلات التخزين على سلاسة العناصر التفاعلية بين الزيارات دون إرسال أي معرّفات شخصية إلى أي خادم.",
      ],
      bullets: [
        "codly_community_subscribers_v1 — يحفظ اشتراكات البريد الإلكتروني وأفاتارات أعضاء المجتمع بدءاً من 11 عضواً.",
        "حالة الوضع الفاتح والداكن — تحترم اختيارك أو إعداد جهازك التلقائي.",
      ],
    },
    {
      id: "no-ad-trackers",
      num: "04",
      title: "لا توجد شبكات إعلانية خارجية",
      summary: "صفر كوكيز إعلانية أو بصمة متصفح أو بيع للبيانات",
      paragraphs: [
        `لا تضع ${brand} أي ملفات ارتباط إعلانية على متصفحك ولا تبيع سلوك التصفح لأي طرف ثالث. تُجلب الخطوط والأصول حصراً لعرض التصميم والواجهات التفاعلية.`,
      ],
    },
    {
      id: "manage-cookies",
      num: "05",
      title: "إدارة أو مسح اختياراتك",
      summary: "عدّل اختيارك من هنا أو امسح بيانات المتصفح في أي وقت",
      paragraphs: [
        "يمكنك تغيير تفضيلات الكوكيز في أي وقت باستخدام عناصر التحكم أدناه، أو إعادة فتح إشعار الكوكيز، أو مسح بيانات الموقع مباشرة من إعدادات المتصفح.",
      ],
    },
  ]
}

export function CookiePolicyPage({
  uid,
  brand,
  email,
  copied,
  copyEmail,
  go,
  book,
}: CookiePolicyPageProps) {
  const { isAr } = useLanguage()
  const clauses = React.useMemo(
    () => (isAr ? getArCookieClauses(brand) : getCookieClauses(brand)),
    [brand, isAr],
  )
  const [active, setActive] = React.useState(clauses[0]?.id ?? "")
  const [prefsEnabled, setPrefsEnabled] = React.useState<boolean>(() => {
    if (typeof window === "undefined") return true
    try {
      return window.localStorage.getItem(COOKIE_CONSENT_KEY) !== "declined"
    } catch {
      return true
    }
  })

  React.useEffect(() => {
    setActive(clauses[0]?.id ?? "")
    if (typeof IntersectionObserver === "undefined") return
    const els = clauses
      .map((c) => document.getElementById(uid + "-cp-" + c.id))
      .filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.slice(uid.length + 4))
      },
      { rootMargin: "-120px 0px -55% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [clauses, uid])

  const jumpTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(uid + "-cp-" + id)
    if (!el) return
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    setActive(id)
  }

  const togglePreferences = (next: boolean) => {
    setPrefsEnabled(next)
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_KEY,
        next ? "accepted" : "declined",
      )
    } catch {
      // ignore storage errors
    }
  }

  const reopenBanner = () => {
    try {
      window.localStorage.removeItem(COOKIE_CONSENT_KEY)
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent(COOKIE_RESET_EVENT))
  }

  return (
    <>
      <section
        className="ovs-sec ovs-manifesto"
        style={{
          paddingTop: "clamp(120px, 14vw, 168px)",
          paddingBottom: "clamp(48px, 6vw, 80px)",
        }}
        data-sec="cookie-policy"
        aria-labelledby={uid + "-cookie-h"}
      >
        <div className="ovs-wrap">
          <div className="ovs-page-top">
            <a href="#/" onClick={go("/")} className="ovs-back">
              <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
              <span>{isAr ? "الرئيسية" : "Home"}</span>
            </a>

            <nav className="ovs-legal-switch" aria-label={isAr ? "الوثائق القانونية" : "Legal documents"}>
              <a href="#/terms" onClick={go("/terms")}>
                {isAr ? "الشروط" : "Terms"}
              </a>
              <a href="#/fair-use" onClick={go("/fair-use")}>
                {isAr ? "الاستخدام العادل" : "Fair Use"}
              </a>
              <a href="#/privacy" onClick={go("/privacy")}>
                {isAr ? "الخصوصية" : "Privacy"}
              </a>
              <a href="#/subprocessors" onClick={go("/subprocessors")}>
                {isAr ? "المعالجون" : "Subprocessors"}
              </a>
              <a
                href="#/cookie-policy"
                onClick={go("/cookie-policy")}
                aria-current="page"
              >
                {isAr ? "الكوكيز" : "Cookies"}
              </a>
            </nav>
          </div>

          <Kicker n={isAr ? "قانوني" : "Legal"} text={isAr ? "الكوكيز والتفضيلات المحلية" : "Cookies and local preferences"} />
          <span id={uid + "-cookie-h"}>
            <Split
              text={
                isAr
                  ? "ملفات الارتباط والتخزين المحلي ببساطة"
                  : "Cookies and local storage explained simply"
              }
              className="ovs-h2 ovs-h2-wide"
            />
          </span>

          <p className="ovs-legal-meta" data-rv>
            {isAr
              ? `سارية اعتباراً من 27 نوفمبر 2026. استوديو ${brand}، مصر.`
              : `In effect from November 27, 2026. ${brand} Studio, Egypt.`}
          </p>
        </div>
      </section>

      <section
        className="ovs-sec"
        style={{ paddingTop: "clamp(40px, 5vw, 80px)" }}
        aria-label={isAr ? "أقسام سياسة الكوكيز" : "Cookie policy sections"}
      >
        <div className="ovs-wrap">
          <div className="ovs-legal-grid">
            <nav className="ovs-legal-toc" aria-label={isAr ? "في هذه الصفحة" : "On this page"}>
              <p className="ovs-legal-toc-h">{isAr ? "في هذه الصفحة" : "On this page"}</p>
              <ol>
                {clauses.map((c) => (
                  <li key={c.id}>
                    <a
                      href={"#" + uid + "-cp-" + c.id}
                      onClick={jumpTo(c.id)}
                      aria-current={active === c.id ? "true" : undefined}
                    >
                      <span>{c.num}</span>
                      {c.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div>
              {clauses.map((c) => (
                <article
                  key={c.id}
                  id={uid + "-cp-" + c.id}
                  className="ovs-clause"
                  aria-labelledby={uid + "-cp-" + c.id + "-h"}
                >
                  <h2 id={uid + "-cp-" + c.id + "-h"}>
                    <span>{c.num}</span>
                    {c.title}
                  </h2>
                  <div className="ovs-short">
                    <small>{isAr ? "باختصار" : "In short"}</small>
                    <p>{c.summary}</p>
                  </div>
                  <div className="ovs-clause-body">
                    {c.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {c.bullets && c.bullets.length ? (
                    <ul>
                      {c.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}

              <div
                className="mt-4 rounded-2xl border p-6"
                style={{
                  borderColor: "var(--ovs-line)",
                  backgroundColor: "var(--ovs-card)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3
                      className="text-lg font-medium"
                      style={{ color: "var(--ovs-ink)" }}
                    >
                      {isAr ? "تفضيلات الكوكيز" : "Cookie preferences"}
                    </h3>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--ovs-ink2)" }}
                    >
                      {isAr
                        ? "يبقى التخزين الأساسي مفعّلاً؛ يمكنك تبديل حفظ التفضيلات أو إعادة فتح نافذة الموافقة."
                        : "Essential storage stays active; toggle preference memory or reopen the consent popup."}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Toggle
                      pressed={prefsEnabled}
                      onPressedChange={togglePreferences}
                      variant="outline"
                      size="sm"
                      aria-label={isAr ? "تبديل كوكيز التفضيلات" : "Toggle preference cookies"}
                      style={{
                        height: "36px",
                        padding: "0 14px",
                        borderRadius: "999px",
                        border: "1px solid var(--ovs-line)",
                        backgroundColor: prefsEnabled
                          ? "var(--ovs-ink)"
                          : "transparent",
                        color: prefsEnabled
                          ? "var(--ovs-paper)"
                          : "var(--ovs-ink)",
                        fontSize: "13px",
                        fontWeight: 500,
                        cursor: "pointer",
                      }}
                    >
                      {isAr
                        ? prefsEnabled
                          ? "التفضيلات: مفعّلة"
                          : "التفضيلات: متوقفة"
                        : prefsEnabled
                          ? "Preferences: On"
                          : "Preferences: Off"}
                    </Toggle>

                    <button
                      type="button"
                      className="ovs-btn ovs-btn-line"
                      onClick={reopenBanner}
                    >
                      <SlidersHorizontal
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.5}
                      />
                      <span>{isAr ? "فتح نافذة الكوكيز" : "Open cookie banner"}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="ovs-legal-contact">
                <h2>{isAr ? "أسئلة حول الكوكيز؟" : "Questions about cookies"}</h2>
                <p>
                  {isAr
                    ? `راسلنا على ${email} وسيرد عليك أحد المؤسسين. يمكننا أيضاً توقيع اتفاقية MSA أو DPA مخصصة لفريق المشتريات لديك.`
                    : `Write to ${email} and a founder will answer. We can also sign a custom MSA or DPA for your procurement team.`}
                </p>
                <div className="ovs-legal-contact-a">
                  <button
                    type="button"
                    className="ovs-btn ovs-btn-dark"
                    onClick={book("legal-cookies")}
                  >
                    {isAr ? "أرسل رسالة" : "Send a message"}
                  </button>
                  <button
                    type="button"
                    className="ovs-btn ovs-btn-line"
                    onClick={copyEmail}
                    aria-live="polite"
                  >
                    {copied ? (
                      <Check aria-hidden="true" strokeWidth={1.5} />
                    ) : (
                      <Copy aria-hidden="true" strokeWidth={1.5} />
                    )}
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
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default CookiePolicyPage
