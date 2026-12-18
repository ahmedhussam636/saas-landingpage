import * as React from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Layers } from "lucide-react"
import type { OvsCase } from "../types"
import { CaseMock } from "../illustrations"
import { AR_WORK_META, useLanguage } from "../i18n"
import { OVS_EASE, OVS_VIEWPORT } from "../motion"
import { Arrow, BrandMark, Kicker, Mark, Split } from "../marks"

interface WorkSectionProps {
  uid: string
  wk: { kicker: string; title: string; next: string; items: OvsCase[] } | null
  caseIdx: number
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
  onSelectCase?: (item: OvsCase) => void
}

export function WorkSection({ uid, wk, caseIdx, go, book, onSelectCase }: WorkSectionProps) {
  const { isAr } = useLanguage()

  if (!wk) return null

  const totalCards = wk.items.length + 1
  const safeIdx = Math.min(caseIdx, Math.max(0, totalCards - 1))

  return (
    <section className="ovs-work" data-work data-sec="work" aria-labelledby={uid + "wk"}>
      <div className="ovs-work-stage" data-workstage>
        <div className="ovs-wrap">
          <div className="ovs-work-head">
            <div>
              <Kicker n="03" text={wk.kicker} />
              <span id={uid + "wk"}>
                <Split text={wk.title} className="ovs-h2" />
              </span>
            </div>
            <div className="ovs-work-meter" aria-hidden="true">
              <span className="ovs-work-count">
                {String(safeIdx + 1).padStart(2, "0")} / {String(totalCards).padStart(2, "0")}
              </span>
              <span className="ovs-work-track">
                <i data-bar />
              </span>
            </div>
          </div>
        </div>

        <div className="ovs-track" data-track>
          {wk.items.map((c, i) => {
            const handleCardClick = (e: React.MouseEvent) => {
              if (onSelectCase) {
                e.preventDefault()
                onSelectCase(c)
                return
              }
              if (!c.url && !c.href) {
                go("#contact")(e)
              }
            }
            return (
              <article
                key={c.client}
                className="ovs-card group"
                data-card
                style={{ "--t1": (c.tint || ["#dfe8d6", "#9fbf7a"])[0], "--t2": (c.tint || ["#dfe8d6", "#9fbf7a"])[1] } as React.CSSProperties}
              >
                <a
                  href={c.url || c.href || "#contact"}
                  onClick={handleCardClick}
                  className="ovs-card-link"
                  aria-label={isAr ? `عرض دراسة حالة ${c.client}: ${c.title}` : `Inspect ${c.client} case study: ${c.title}`}
                >
                  <div className="ovs-card-art">
                    <span className="ovs-card-sun" />
                    {c.image ? (
                      <div className="ovs-card-shot" data-mock>
                        <div className="ovs-shot-bar" dir="ltr">
                          <div className="ovs-shot-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </div>
                          <span>{c.displayUrl || c.client}</span>
                          {c.timeline ? <em className="ovs-shot-time">{c.timeline}</em> : null}
                        </div>
                        <div className="ovs-shot-frame">
                          <img
                            src={c.image}
                            alt={isAr ? `لقطة شاشة من مشروع ${c.client}` : `${c.client} live screenshot`}
                            loading={i < 2 ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </div>
                      </div>
                    ) : (
                      <CaseMock mock={c.mock} name={c.client} />
                    )}
                    <span className="ovs-card-inspect">
                      <Layers className="size-3.5" aria-hidden="true" />
                      <span>{isAr ? "دراسة الحالة" : "Case study"}</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <motion.div
                    className="ovs-card-meta"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={OVS_VIEWPORT}
                    transition={{ duration: 0.65, delay: 0.08, ease: OVS_EASE }}
                  >
                    <p className="ovs-card-client">
                      <Mark kind={c.mark} uid={uid + "c" + i} />
                      {c.client}
                      <span>
                        {c.kind} · {c.year}
                      </span>
                    </p>
                    <h3 className="ovs-card-title">{c.title}</h3>
                    <p className="ovs-card-metric">
                      <b>{c.metric}</b>
                      <span>{c.metricLabel}</span>
                    </p>
                    {c.stack && c.stack.length > 0 ? (
                      <div className="ovs-card-stack">
                        {c.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="ovs-stack-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </motion.div>
                </a>
              </article>
            )
          })}
          <article className="ovs-card ovs-card-next" data-card>
            <motion.a
              href="#contact"
              onClick={book("work")}
              className="ovs-card-link"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={OVS_VIEWPORT}
              transition={{ duration: 0.7, ease: OVS_EASE }}
            >
              <BrandMark />
              <span className="ovs-card-next-t">{wk.next}</span>
              <span className="ovs-btn ovs-btn-dark">
                {isAr ? AR_WORK_META.cta : "Start a project"} <Arrow />
              </span>
            </motion.a>
          </article>
        </div>
      </div>
    </section>
  )
}

