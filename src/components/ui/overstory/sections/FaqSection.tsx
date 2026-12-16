import * as React from "react"
import { motion } from "framer-motion"
import type { OvsFaq } from "../types"
import { OVS_EASE, ScrollParallax } from "../motion"
import { Arrow, Kicker, Split } from "../marks"
import { AR_FAQ_META, useLanguage } from "../i18n"

interface FaqSectionProps {
  uid: string
  fq: { kicker: string; title: string; text: string; items: OvsFaq[] } | null
  faqOpen: number
  setFaqOpen: React.Dispatch<React.SetStateAction<number>>
  copied: boolean
  email: string
  copyEmail: () => void
  book?: (from: string) => (e: React.MouseEvent) => void
}

export function FaqSection({
  uid,
  fq,
  faqOpen,
  setFaqOpen,
  copied,
  email,
  copyEmail,
  book,
}: FaqSectionProps) {
  const { isAr } = useLanguage()
  if (!fq) return null
  return (

          <section className="ovs-sec ovs-faq" data-sec="faq" aria-labelledby={uid + "fq"}>
            <div className="ovs-wrap ovs-faq-grid">
              <ScrollParallax offset={16}>
                <Kicker n="06" text={fq.kicker} />
                <span id={uid + "fq"}>
                  <Split text={fq.title} className="ovs-h2" />
                </span>
                <div className="ovs-faq-card" data-rv>
                  <p>{fq.text}</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {book ? (
                      <button type="button" className="ovs-btn ovs-btn-dark" onClick={book("faq")}>
                        <span>{isAr ? "اسألنا مباشرة" : "Ask us directly"}</span>
                        <Arrow />
                      </button>
                    ) : null}
                    <button type="button" className="ovs-btn ovs-btn-line" onClick={copyEmail}>
                      <span aria-live="polite">{copied ? (isAr ? AR_FAQ_META.copied : "Copied to clipboard") : email}</span>
                    </button>
                  </div>
                </div>
              </ScrollParallax>
              <div className="ovs-acc">
                {fq.items.map((f, i) => {
                  const open = faqOpen === i
                  return (
                    <div key={f.q} className="ovs-acc-item" data-open={open ? "" : undefined} data-rv>
                      <h3>
                        <button type="button" aria-expanded={open} aria-controls={uid + "fa" + i} onClick={() => setFaqOpen(open ? -1 : i)}>
                          {f.q}
                          <span className="ovs-plus" aria-hidden="true" />
                        </button>
                      </h3>
                      <div id={uid + "fa" + i} className="ovs-fold" role="region" aria-label={f.q}>
                        <div>
                          <motion.p
                            initial={false}
                            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                            transition={{ duration: 0.35, ease: OVS_EASE }}
                          >
                            {f.a}
                          </motion.p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        
  )
}
