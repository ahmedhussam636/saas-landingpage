import * as React from "react"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import aboutHeroSky from "@/assets/images/about_hero_sky_1797423441445.jpg"
import { Arrow, Magnet } from "@/components/ui/overstory/marks"
import { useLanguage } from "@/components/ui/overstory/i18n"

interface AboutHeroProps {
  uid: string
  brand: string
  still: boolean
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}

export function AboutHero({ uid, still, go, book }: AboutHeroProps) {
  const { isAr, dir } = useLanguage()

  const headlineLines = isAr
    ? ["استوديو تصميم وهندسة", "بقيادة خبراء متفرغين", "نطلق معك الفكرة حيّة."]
    : ["The product studio", "for founders & builders.", "Ship together, live."]

  const blurEase = [0.22, 1, 0.36, 1] as const

  return (
    <section
      dir={dir}
      data-sec="about"
      aria-labelledby={uid + "-about-h"}
      className="relative w-full pt-[92px] pb-6 px-3 sm:pt-[102px] sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto flex min-h-[540px] w-full max-w-[1408px] flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[var(--ovs-line)] bg-[#a7cbe0] shadow-[0_30px_80px_-40px_rgba(16,25,14,0.35)] sm:min-h-[600px] sm:rounded-[36px] lg:h-[min(740px,calc(100svh-124px))]">
        {/* Sky backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={aboutHeroSky}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(180deg, rgba(176, 212, 234, 0.14) 0%, rgba(226, 238, 245, 0.08) 54%, rgba(168, 198, 152, 0.16) 100%)",
            }}
          />
          {/* Dusk scrim in dark mode so light typography remains legible */}
          <div
            className="absolute inset-0 hidden dark:block"
            style={{
              background:
                "linear-gradient(180deg, rgba(10, 18, 36, 0.56) 0%, rgba(14, 24, 38, 0.42) 60%, rgba(10, 22, 14, 0.62) 100%)",
            }}
          />
        </div>

        {/* Top bar inside hero frame (Home link only) */}
        <div className="relative z-30 flex w-full items-center justify-start px-5 pt-5 sm:px-8 sm:pt-6">
          <a
            href="/"
            onClick={go("/")}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-[#121610] backdrop-blur-md transition-colors hover:bg-white dark:border-white/15 dark:bg-[#0e1711]/75 dark:text-[#edf1e6] dark:hover:bg-[#0e1711]"
          >
            <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" strokeWidth={1.7} />
            <span>{isAr ? "الرئيسية" : "Home"}</span>
          </a>
        </div>

        {/* Center Hero Copy (Serif Headline + Primary CTA) */}
        <div className="relative z-30 flex w-full max-w-[920px] flex-1 flex-col items-center justify-center px-5 pb-12 text-center sm:px-8 sm:pb-14">
          <h1
            id={uid + "-about-h"}
            className="text-center font-normal text-[#111510] dark:text-[#f3f6ee]"
            style={{
              fontFamily: "var(--ovs-serif)",
              fontSize: isAr
                ? "clamp(34px, 5.1vw, 66px)"
                : "clamp(38px, 5.4vw, 72px)",
              lineHeight: isAr ? 1.18 : 1.04,
              letterSpacing: isAr ? "0" : "-0.045em",
            }}
          >
            {headlineLines.map((line, idx) => (
              <motion.span
                key={line}
                className="block"
                initial={still ? false : { opacity: 0, y: 14, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.14 + idx * 0.14, ease: blurEase }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={still ? false : { opacity: 0, y: 12, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.5, ease: blurEase }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
          >
            <Magnet
              className="ovs-btn h-[50px] rounded-[10px] bg-[#1b1f18] px-6 text-[14.5px] text-white shadow-[0_14px_30px_-14px_rgba(16,22,14,0.6)] hover:bg-[#10130e] dark:bg-[var(--ovs-soft)] dark:text-[#10150d]"
              href="#contact"
              onClick={book("about-hero")}
            >
              <span>{isAr ? "اعمل معنا" : "Work with us"}</span>
              <Arrow />
            </Magnet>

            <a
              href="#about-story"
              onClick={go("#about-story")}
              className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-black/15 bg-white/80 px-5 text-[14px] font-medium text-[#141912] backdrop-blur-md transition-colors hover:bg-white dark:border-white/20 dark:bg-[#111b14]/75 dark:text-[#edf1e6] dark:hover:bg-[#111b14]"
            >
              {isAr ? "اقرأ قصتنا" : "Read our story"}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutHero
