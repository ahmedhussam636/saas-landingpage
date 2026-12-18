/**
 * Project Deck. Designed & built by Aakash Mehra.
 *
 * A scroll-dealt deck of websites. Each card is a whole site, its live front page edge to edge. As
 * you scroll, the next card rises from below leaning toward you in 3D and out of focus, and flattens and
 * sharpens as it lands in the middle of the window; the cards beneath lean back a touch, sink back
 * and dim. The bottom-right corner of each card is cut away to hold the visit button: the project's
 * name and address.
 *
 * Scroll-linked, spring-smoothed transforms (one smoothed value drives every card), and a still,
 * sharp, straight deck under prefers-reduced-motion. Pass your projects in `projects`.
 */
"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/ui/overstory/i18n";

export type Project = {
  name: string;
  nameAr?: string;
  /** One sentence for screen readers: what the site is. */
  summary: string;
  summaryAr?: string;
  url: string;
  /** Short address shown on the button when the real one is long (a preview URL). */
  display?: string;
  /** A screenshot of the site, ideally 16:9. */
  image: string;
  /** The arrow's colour, from the site's own brand. */
  accent: string;
  /** Interactive technology stack tags for filtering and inspection. */
  stack?: string[];
};

/** Five featured live projects with local screenshots and direct links. */
export const DEFAULT_PROJECTS: Project[] = [
  {
    name: "PrepWise",
    summary: "An AI-powered mock interview platform for realistic technical practice and instant feedback.",
    summaryAr: "منصة تدريبية بالذكاء الاصطناعي لمحاكاة مقابلات العمل التقنية مع تقييم فوري للأداء.",
    url: "https://interviews-opal.vercel.app/",
    display: "interviews-opal.vercel.app",
    image: "/assets/aistudio/Screenshot__115__d517572a.png",
    accent: "#7C6AF2",
  },
  {
    name: "Ahmed | 3D Portfolio",
    summary: "An interactive 3D developer portfolio showcasing WebGL visuals, UI craft, and web applications.",
    summaryAr: "معرض أعمال ثلاثي الأبعاد تفاعلي يستعرض واجهات الويب والرسوميات التفاعلية.",
    url: "https://ahmedhussam636.github.io/3D-portfolio/",
    display: "ahmedhussam636.github.io/3D-portfolio",
    image: "/assets/aistudio/Screenshot__60__5d981d95.png",
    accent: "#915EFF",
  },
  {
    name: "Brainwave",
    summary: "An open AI chat and code-generation productivity web app with a sleek dark interface.",
    summaryAr: "تطبيق محادثة وإنتاجية مدعوم بالذكاء الاصطناعي وتوليد الأكواد بواجهة عصرية.",
    url: "https://ahmedhussam636.github.io/BrainWave/",
    display: "ahmedhussam636.github.io/BrainWave",
    image: "/assets/aistudio/Screenshot__104__f92cf4de.png",
    accent: "#AC6AFF",
  },
  {
    name: "Pato Place",
    summary: "A full-featured restaurant website with menu exploration, table reservations, gallery, and blog.",
    summaryAr: "موقع متكامل لمطعم يضم قائمة الطعام وحجز الطاولات ومعرض الصور والمدونة.",
    url: "https://ahmedhussam636.github.io/patoHome/",
    display: "ahmedhussam636.github.io/patoHome",
    image: "/assets/aistudio/Screenshot__116__a045fe27.png",
    accent: "#EC1D25",
  },
  {
    name: "El Kabas House",
    nameAr: "الكباس هاوس",
    summary: "A full Arabic RTL e-commerce storefront for home appliances and kitchenware with fast search, categories, and nationwide delivery.",
    summaryAr: "متجر إلكتروني متكامل للأجهزة المنزلية وأدوات المطبخ مع بحث ذكي، أقسام منظمة، وشحن سريع لجميع المحافظات.",
    url: "https://elkabashouse.com/",
    display: "elkabashouse.com",
    image: "/assets/aistudio/Screenshot__117__fec2de10.png",
    accent: "#D99600",
  },
];

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects?: Project[];
  /** The page ground; the cut-out corner that holds the visit button is filled with it. */
  ground?: string;
  activeTech?: string;
  onSelectTech?: (tech: string) => void;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({ projects = DEFAULT_PROJECTS, ground = "#E7E8EA", activeTech, onSelectTech, className, children }: ProjectDeckProps) {
  const deck = useRef(null as HTMLElement | null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const { isAr } = useLanguage();
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  // a light, critically damped smoothing: it follows the wheel closely and never overshoots
  const progress = useSpring(scrollYProgress, { stiffness: 380, damping: 48, mass: 0.35 });
  return (
    <MotionConfig reducedMotion="user">
      {/* one screen of scroll per card; the stage stays pinned while they are dealt onto it */}
      <section ref={deck} className={cn("relative w-full", className)} style={{ height: `${Math.max(1, count) * 100}svh` }} aria-label={isAr ? "المشاريع" : "Projects"}>
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-5 [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card key={p.url} p={p} i={i} count={count} progress={progress} still={reduce} ground={ground} activeTech={activeTech} onSelectTech={onSelectTech} />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72; // share of each card's screen spent arriving; the rest it rests in place

/** How far card `j` has arrived (0 below the window, 1 landed) at deck progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function Card({ p, i, count, progress, still, ground, activeTech, onSelectTech }: {
  p: Project; i: number; count: number; progress: MotionValue<number>; still: boolean; ground: string; activeTech?: string; onSelectTech?: (tech: string) => void;
}) {
  const { isAr } = useLanguage();
  // cards now lying on top of this one, counted smoothly
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`); // covered cards lift so their edges show
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5);
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const filter = useTransform(progress, (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`);
  const dim = useTransform(progress, (v) => above(v) * 0.15);
  // reduced motion: no travel, each card simply appears in place when its turn comes
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"));
  const displayName = isAr && p.nameAr ? p.nameAr : p.name;
  const displaySummary = isAr && p.summaryAr ? p.summaryAr : p.summary;
  return (
    <motion.article
      aria-label={`${displayName}: ${displaySummary}`}
      className="col-start-1 row-start-1 mt-[4svh] w-[min(100%,calc(84svh*16/9),1480px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, rotateX, scale, filter }) }}
    >
      <div className="relative overflow-hidden rounded-[24px] shadow-[0_50px_90px_-35px_rgba(10,12,20,0.5)]" style={{ background: ground }}>
        {/* the whole site, edge to edge */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={isAr ? `واجهة موقع ${displayName}` : `The ${host(p.url)} homepage`}
          loading={i < 2 ? "eager" : "lazy"}
          decoding="async"
          className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]"
        />
        {p.stack && p.stack.length > 0 ? (
          <div
            role="group"
            aria-label={`${displayName} technology stack`}
            className="absolute bottom-4 left-4 z-10 hidden max-w-[calc(100%-260px)] flex-wrap items-center gap-1.5 sm:flex"
          >
            {p.stack.map((tech) => {
              const isSelected = activeTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onSelectTech?.(tech)}
                  aria-pressed={isSelected}
                  className={cn(
                    "inline-flex min-h-[30px] items-center rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap backdrop-blur-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                    isSelected
                      ? "border-[#c4dc52] bg-[#c4dc52] text-[#10150d] shadow-sm"
                      : "border-white/20 bg-[#0A0C14]/75 text-white hover:border-white/50 hover:bg-[#0A0C14]/90",
                  )}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        ) : null}
        <Visit p={p} ground={ground} />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0A0C14]" style={{ opacity: still ? 0 : dim }} />
      </div>
    </motion.article>
  );
}

/** The visit button, set into a corner cut out of the card. */
function Visit({ p, ground }: { p: Project; ground: string }) {
  const { isAr } = useLanguage();
  const displayName = isAr && p.nameAr ? p.nameAr : p.name;
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );
  return (
    <div dir="ltr" className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isAr ? `زيارة ${displayName} عبر ${host(p.url)} (يفتح في تبويب جديد)` : `Visit ${displayName} at ${host(p.url)} (opens in a new tab)`}
        className="group flex items-center gap-4 rounded-tl-[20px] py-3 pr-1 pl-5 text-[#111318] outline-none sm:gap-5 sm:py-4 sm:pl-7"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-semibold tracking-[-0.015em] sm:text-[19px]">{displayName}</span>
          <span className="text-[13px] text-[#3B3F48] underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[15px]">{p.display ?? host(p.url)}</span>
        </span>
        <span
          className="grid size-11 place-items-center rounded-full text-white transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 sm:size-[52px]"
          style={{ background: p.accent, outlineColor: p.accent }}
        >
          <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  );
}
