import * as React from "react"
import { ArrowLeft, Check, Copy, SlidersHorizontal } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"
import {
  COOKIE_CONSENT_KEY,
  COOKIE_RESET_EVENT,
} from "@/components/ui/cookie-notice"
import { Kicker, Split } from "../marks"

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
        "codly_crowd_count — saves how many community members are currently walking in the Join our community stage.",
        "codly_crowd_joined — prevents automatically re-incrementing the counter after your first visit.",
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

export function CookiePolicyPage({
  uid,
  brand,
  email,
  copied,
  copyEmail,
  go,
  book,
}: CookiePolicyPageProps) {
  const clauses = React.useMemo(() => getCookieClauses(brand), [brand])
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
              <ArrowLeft aria-hidden="true" strokeWidth={1.5} />
              <span>Home</span>
            </a>

            <nav className="ovs-legal-switch" aria-label="Legal documents">
              <a href="#/terms" onClick={go("/terms")}>
                Terms
              </a>
              <a href="#/privacy" onClick={go("/privacy")}>
                Privacy
              </a>
              <a
                href="#/cookie-policy"
                onClick={go("/cookie-policy")}
                aria-current="page"
              >
                Cookies
              </a>
            </nav>
          </div>

          <Kicker n="Legal" text="Cookies and local preferences" />
          <span id={uid + "-cookie-h"}>
            <Split
              text="Cookies and local storage explained simply"
              className="ovs-h2 ovs-h2-wide"
            />
          </span>

          <p className="ovs-legal-meta" data-rv>
            In effect from November 27, 2026. {brand} Studio, Egypt.
          </p>
        </div>
      </section>

      <section
        className="ovs-sec"
        style={{ paddingTop: "clamp(40px, 5vw, 80px)" }}
        aria-label="Cookie policy sections"
      >
        <div className="ovs-wrap">
          <div className="ovs-legal-grid">
            <nav className="ovs-legal-toc" aria-label="On this page">
              <p className="ovs-legal-toc-h">On this page</p>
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
                    <small>In short</small>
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
                      Cookie preferences
                    </h3>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--ovs-ink2)" }}
                    >
                      Essential storage stays active; toggle preference memory
                      or reopen the consent popup.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Toggle
                      pressed={prefsEnabled}
                      onPressedChange={togglePreferences}
                      variant="outline"
                      size="sm"
                      aria-label="Toggle preference cookies"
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
                      {prefsEnabled ? "Preferences: On" : "Preferences: Off"}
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
                      <span>Open cookie banner</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="ovs-legal-contact">
                <h2>Questions about cookies</h2>
                <p>
                  Write to {email} and a founder will answer. We can also sign
                  a custom MSA or DPA for your procurement team.
                </p>
                <div className="ovs-legal-contact-a">
                  <button
                    type="button"
                    className="ovs-btn ovs-btn-dark"
                    onClick={book("legal-cookies")}
                  >
                    Book an intro call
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
                    <span>{copied ? "Email copied" : "Copy email"}</span>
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
