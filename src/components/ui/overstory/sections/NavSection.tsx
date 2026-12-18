import * as React from "react"
import { motion } from "framer-motion"
import { Globe } from "lucide-react"
import type { OvsLink } from "../types"
import { useLanguage } from "../i18n"
import { Arrow, Magnet } from "../marks"

interface NavSectionProps {
  uid: string
  root: React.RefObject<HTMLDivElement | null>
  still: boolean
  brand: string
  links: OvsLink[]
  active: string
  themeToggle: boolean
  scheme: "light" | "dark"
  setOverride: React.Dispatch<React.SetStateAction<null | "light" | "dark">>
  menu: boolean
  setMenu: React.Dispatch<React.SetStateAction<boolean>>
  menuBtn: React.RefObject<HTMLButtonElement | null>
  sheet: React.RefObject<HTMLDivElement | null>
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
  onPrefetch?: (href?: string) => void
}

export function NavSection({
  uid,
  still,
  brand,
  links,
  active,
  themeToggle,
  scheme,
  setOverride,
  menu,
  setMenu,
  menuBtn,
  sheet,
  go,
  book,
  onPrefetch,
}: NavSectionProps) {
  const { lang, isAr, toggleLang } = useLanguage()
  const warm = (href?: string) => () => onPrefetch?.(href)

  return (
    <>
      {/* ---------------------------------------------------------- nav */}
      <header className="ovs-nav">
        <div className="ovs-nav-in">
          <a
            className="ovs-brand"
            href="/"
            onClick={go("/")}
            onMouseEnter={warm("/")}
            onFocus={warm("/")}
          >
            <img className="ovs-brandmark" src="/codly-logo-symbol.webp" alt="" aria-hidden="true" decoding="async" />
            <img className="ovs-brand-word ovs-brand-word-dark" src="/codly-wordmark.webp" alt={brand} decoding="async" />
            <img className="ovs-brand-word ovs-brand-word-light" src="/codly-wordmark-light.webp" alt="" aria-hidden="true" decoding="async" />
          </a>
          <nav className="ovs-links" aria-label={isAr ? "القائمة الرئيسية" : "Main"}>
            {links.map((l) => {
              const isOn = !!(l.href && active === l.href.slice(1))
              return (
                <a
                  key={l.href || l.label}
                  href={l.href || "#"}
                  onClick={go(l.href)}
                  onMouseEnter={warm(l.href)}
                  onFocus={warm(l.href)}
                  onTouchStart={warm(l.href)}
                  data-on={isOn ? "" : undefined}
                  aria-current={isOn ? "location" : undefined}
                >
                  {isOn ? (
                    <motion.span
                      layoutId={`${uid}-nav-pill-${lang}`}
                      className="ovs-link-pill"
                      transition={
                        still
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 460, damping: 34, mass: 0.65 }
                      }
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="ovs-link-label">{l.label}</span>
                </a>
              )
            })}
          </nav>
          <div className="ovs-nav-end">
            <button
              type="button"
              className="ovs-lang-btn"
              onClick={toggleLang}
              aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
              title={isAr ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Globe size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>{isAr ? "EN" : "عربي"}</span>
            </button>
            {themeToggle ? (
              <button
                type="button"
                className="ovs-icon-btn"
                onClick={() => setOverride(scheme === "dark" ? "light" : "dark")}
                aria-label={
                  isAr
                    ? scheme === "dark"
                      ? "التبديل للوضع النهاري"
                      : "التبديل للوضع الليلي"
                    : scheme === "dark"
                      ? "Switch to daylight"
                      : "Switch to dusk"
                }
              >
                <svg className="ovs-svg" viewBox="0 0 24 24" aria-hidden="true">
                  {scheme === "dark" ? (
                    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                      <circle cx="12" cy="12" r="4.2" />
                      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
                    </g>
                  ) : (
                    <path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  )}
                </svg>
              </button>
            ) : null}
            <Magnet className="ovs-btn ovs-btn-dark ovs-nav-cta" href="#contact" onClick={book("nav")}>
              <span>{isAr ? "أرسل رسالة" : "Send message"}</span>
              <Arrow />
            </Magnet>
            <button
              ref={menuBtn}
              type="button"
              className="ovs-icon-btn ovs-burger"
              aria-expanded={menu}
              aria-controls={uid + "menu"}
              aria-label={isAr ? "القائمة" : "Menu"}
              onClick={() => setMenu((m) => !m)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div
        id={uid + "menu"}
        ref={sheet}
        className="ovs-sheet"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menu || undefined}
        aria-label={isAr ? "القائمة" : "Menu"}
        data-open={menu ? "" : undefined}
        hidden={!menu}
      >
        {links.map((l, i) => (
          <a
            key={l.href || l.label}
            href={l.href || "#"}
            onClick={go(l.href)}
            onMouseEnter={warm(l.href)}
            onTouchStart={warm(l.href)}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span>0{i + 1}</span>
            {l.label}
          </a>
        ))}
        <button
          type="button"
          className="ovs-btn ovs-btn-line"
          onClick={() => {
            toggleLang()
            setMenu(false)
          }}
          style={{ "--i": links.length, alignSelf: "flex-start" } as React.CSSProperties}
        >
          <Globe size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{isAr ? "English" : "العربية"}</span>
        </button>
        <a href="#contact" className="ovs-btn ovs-btn-dark" onClick={book("menu")} style={{ "--i": links.length + 1 } as React.CSSProperties}>
          {isAr ? "أرسل رسالة" : "Send message"} <Arrow />
        </a>
      </div>

    </>
  )
}
