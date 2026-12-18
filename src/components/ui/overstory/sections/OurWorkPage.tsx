import * as React from "react"
import { ArrowDown, ArrowLeft } from "lucide-react"
import type { OvsCase, OvsStat } from "../types"
import { Arrow, Kicker, Magnet, WordMorph } from "../marks"
import { CloudShader } from "@/components/ui/cloud-shader"
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards"
import { DEMO_PROJECTS } from "@/components/ui/scroll-stacking-projects"
import { useLanguage } from "../i18n"

interface OurWorkPageProps {
  uid: string
  brand: string
  still: boolean
  cases?: OvsCase[]
  stats?: OvsStat[] | null
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}

export function OurWorkPage({
  uid,
  brand,
  still,
  go,
  book,
}: OurWorkPageProps) {
  const { isAr } = useLanguage()

  const scrollToStack = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById("work-stack")
    if (!el) return
    el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
  }

  return (
    <>
      {/* ---------------------------------------------------------- CloudShader Centered Header */}
      <section
        className="relative w-full h-screen min-h-[600px] overflow-hidden"
        data-sec="work-hero"
        aria-labelledby={uid + "-work-h"}
      >
        <CloudShader className="h-full w-full">
          <div className="ovs-wrap relative z-10 flex flex-col items-center justify-center text-center pt-16">
            <div className="mb-5 flex justify-center">
              <a
                href="/"
                onClick={go("/")}
                className="ovs-back"
                style={{
                  color: "#091524",
                  border: "1px solid rgba(9, 21, 36, 0.22)",
                  backgroundColor: "rgba(255, 255, 255, 0.72)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  padding: "0 16px",
                  borderRadius: "999px",
                  fontWeight: 500,
                }}
              >
                <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
                <span>{isAr ? "الرئيسية" : "Home"}</span>
              </a>
            </div>

            <div
              className="flex justify-center [&_.ovs-kicker]:justify-center [&_.ovs-kicker]:mb-4"
              style={{ color: "#091524" }}
            >
              <Kicker n={brand} text={isAr ? "أعمال مختارة · 2026" : "Selected work · 2026"} />
            </div>

            <h1
              id={uid + "-work-h"}
              className="ovs-h1 mx-auto text-center"
              style={{ color: "#091524" }}
            >
              {isAr ? (
                <>
                  <span className="ovs-line">
                    <span>
                      أطلقنا{" "}
                      <span className="ovs-sr">منتجات </span>
                      <span aria-hidden="true">
                        <WordMorph
                          words={["منتجات", "أنظمة", "هويات", "إطلاقات"]}
                          still={still}
                        />
                      </span>
                    </span>
                  </span>
                  <span className="ovs-line">
                    <span>مصممة لتنمو بثبات</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="ovs-line">
                    <span>
                      Shipped{" "}
                      <span className="ovs-sr">Products </span>
                      <span aria-hidden="true">
                        <WordMorph
                          words={["Products", "Systems", "Brands", "Launches"]}
                          still={still}
                        />
                      </span>
                    </span>
                  </span>
                  <span className="ovs-line">
                    <span>built to scale cleanly</span>
                  </span>
                </>
              )}
            </h1>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnet
                className="ovs-btn"
                href="#contact"
                onClick={book("our-work-hero")}
                style={{
                  backgroundColor: "#091524",
                  color: "#ffffff",
                  boxShadow: "0 12px 30px -12px rgba(9, 21, 36, 0.45)",
                }}
              >
                <span>{isAr ? "ابدأ مشروعاً" : "Start a project"}</span>
                <Arrow />
              </Magnet>
              <a
                className="ovs-btn"
                href="#work-stack"
                onClick={scrollToStack}
                style={{
                  color: "#091524",
                  border: "1px solid rgba(9, 21, 36, 0.28)",
                  backgroundColor: "rgba(255, 255, 255, 0.72)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                }}
              >
                <span>{isAr ? "تصفح المشاريع" : "Browse projects"}</span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </CloudShader>
      </section>

      {/* ---------------------------------------------------------- ProjectDeck Showcase */}
      <div
        id="work-stack"
        data-sec="work-cases"
        className="mt-10 w-full rounded-t-[28px] bg-[#E7E8EA] text-[#141414] sm:mt-14 sm:rounded-t-[36px] md:mt-20 md:rounded-t-[44px]"
      >
        <div className="ovs-wrap pt-20 pb-8 sm:pt-24 md:pt-32 md:pb-12">
          <div className="flex flex-col justify-between gap-6 border-t border-[#141414]/12 pt-8 sm:pt-10 md:flex-row md:items-end">
            <div>
              <p
                className={`text-xs font-semibold ${isAr ? "" : "tracking-[0.16em] uppercase"}`}
                style={{ color: "#525866", marginBottom: "14px" }}
              >
                {isAr
                  ? `( ${brand} ) · أرشيف المشاريع المختارة`
                  : `( ${brand} ) · Selected Case Stack`}
              </p>
              <h2
                className="ovs-h2"
                style={{ color: "#141414", maxWidth: "14ch" }}
              >
                {isAr ? "إطلاقات رائدة ومنتجات حية" : "Flagship launches & live products"}
              </h2>
            </div>
          </div>
        </div>

        <ProjectDeck
          projects={DEMO_PROJECTS}
          ground="#E7E8EA"
        />
      </div>
    </>
  )
}
