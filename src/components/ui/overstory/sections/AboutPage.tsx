import * as React from "react"
import { ArrowLeft } from "lucide-react"
import type { OvsStat } from "../types"
import { formatNumber, manifestoParts } from "../canopy"
import { Arrow, BrandMark, Kicker, Magnet, Split, WordMorph } from "../marks"
import DuotoneTeamRoster, {
  DEFAULT_MEMBERS,
  type RosterMember,
} from "@/components/ui/duotone-team-roster"
import { useLanguage } from "../i18n"

interface AboutPageProps {
  uid: string
  brand: string
  still: boolean
  stats: OvsStat[] | null
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}

const ABOUT_STORY =
  "Codly started in Egypt with one rule: [team] never hand a Figma file over a wall and walk away. [chart] We pair senior product designers and full-stack engineers in one compact crew [leaf] so startups go from raw napkin sketch to shipped software in weeks."

const STUDIO_FACTS = [
  {
    title: "A small senior crew",
    detail:
      "You work directly with principal designers and full-stack engineers, in Egypt or remote. There are no account managers in between.",
  },
  {
    title: "Brand, interface and code together",
    detail:
      "Design systems, motion and production TypeScript are built in the same weekly sprint by the same people.",
  },
  {
    title: "Daily previews, Friday demos",
    detail:
      "A live staging link every day, a recorded demo every Friday, and the repository is yours from the first commit.",
  },
]

const ABOUT_PRINCIPLES = [
  {
    title: "No handoff tax",
    tag: "Design and code",
    text: "The designer who sets the typography and interaction states sits in the same daily loop as the engineer shipping React and APIs. Nothing gets lost in translation.",
    chips: ["Shared daily standups", "Figma to TypeScript", "Motion specs in code"],
  },
  {
    title: "Four startups a quarter",
    tag: "Senior only",
    text: "We cap our active roster so every founding team works directly with principal builders who have scaled products before. Work is never handed down to juniors.",
    chips: ["Direct founder access", "Principal pods", "No account managers"],
  },
  {
    title: "Weekly ships, daily links",
    tag: "Cadence",
    text: "Instead of disappearing for two months before one big reveal, you get a live preview link every day and a recorded product demo every Friday.",
    chips: ["Friday Loom and live demos", "Daily staging previews", "Fixed weekly cadence"],
  },
  {
    title: "Yours from the first commit",
    tag: "Full ownership",
    text: "Every repository, Figma library, token system and deployment pipeline lives inside your own GitHub and workspace from day one.",
    chips: ["Client-owned repos", "Documented components", "No lock-in"],
  },
]

const ABOUT_MILESTONES = [
  {
    year: "Jan 2026",
    stage: "Seed",
    title: "Founded in Egypt",
    text: "Two designers and two engineers left agency retainers to build a fast, transparent product pod for early-stage software founders.",
  },
  {
    year: "Apr 2026",
    stage: "Sapling",
    title: "The no-handoff subscription",
    text: "We introduced the Product Partner sprint, one weekly crew in place of a separate branding agency and freelance dev shop.",
  },
  {
    year: "Jul 2026",
    stage: "Branch",
    title: "SaaS and AI launches shipped",
    text: "Clinical AI, fintech and devtool teams cut median time to v1 to six weeks, with design systems their own hires can maintain.",
  },
  {
    year: "Oct 2026",
    stage: "Canopy",
    title: "$410M+ raised by partner startups",
    text: "48+ startups that launched with Codly have gone on to raise seed through Series B rounds.",
  },
]

const ABOUT_CREW: RosterMember[] = [
  {
    ...DEFAULT_MEMBERS[0],
    name: "Ahmed Hussam",
    role: "Software Engineer & Frontend",
    craft: "Frontend",
    bio: "Turns fuzzy product ideas into fast, interactive web interfaces and 3D experiences.",
    photo: "/team/ahmed-hussam-about.webp",
    focus: "50% 25%",
    href: "mailto:ahmedsteet600@gmail.com",
    secondaryHref: "https://ahmedhussam636.github.io/3D-portfolio/",
    secondaryLinkLabel: "Portfolio",
  },
  {
    ...DEFAULT_MEMBERS[1],
    name: "Ebrahim Khaled",
    role: "Co-Founder & Frontend",
    craft: "Co-Founder",
    bio: "Leads frontend architecture and product delivery, keeping every release sharp and fast.",
    photo: "/team/ebrahim-khaled.webp",
    focus: "50% 18%",
    href: "mailto:ebrahiimkhaled5@gmail.com",
    secondaryHref: "https://ebrahiiiim-portfolio2.vercel.app",
    secondaryLinkLabel: "Portfolio",
  },
  {
    ...DEFAULT_MEMBERS[2],
    name: "Mahmoud Waleed",
    role: "UI & UX",
    craft: "UI & UX",
    bio: "Crafts intuitive user journeys and clean design systems that turn complex flows into effortless products.",
    photo: "/team/mahmoud-waleed-about.webp",
    focus: "50% 34%",
    href: "mailto:mahmoudwaleed433@gmail.com",
  },
  {
    ...DEFAULT_MEMBERS[3],
    name: "Omar Abd El Raouf",
    role: "Flutter",
    craft: "Flutter",
    bio: "Builds fast, polished cross-platform mobile apps with Flutter that feel native on every screen.",
    photo: "/team/omar-abd-el-raouf.webp",
    focus: "50% 42%",
    href: "mailto:omarraouf1899@gmail.com",
  },
  {
    ...DEFAULT_MEMBERS[4],
    name: "Mahmoud Elshafiy",
    role: "Backend .NET",
    craft: "Backend .NET",
    bio: "Architects reliable .NET APIs and scalable backend systems that keep every product running smoothly.",
    photo: "/team/mahmoud-elshafiy.webp",
    focus: "50% 38%",
    href: "mailto:mahmoud.elshafiy294@gmail.com",
  },
]

const AR_ABOUT_STORY =
  "انطلقت كودلي من مصر بقاعدة واحدة: [team] لا تسلم ملف Figma من خلف جدار وتختفي. [chart] نجمع مصممي المنتجات السينيور ومهندسي البرمجيات في فريق واحد مركز [leaf] لتتحول الفكرة الأولية إلى برمجيات حية خلال أسابيع."

const AR_STUDIO_FACTS = [
  {
    title: "فريق سينيور متكامل",
    detail:
      "تعمل مباشرة مع مصممين رئيسيين ومهندسي برمجيات متفرغين، في مصر أو عن بُعد، بدون مديري حسابات وسطاء.",
  },
  {
    title: "الهوية والواجهة والكود معاً",
    detail:
      "تُبنى أنظمة التصميم والحركة وكود TypeScript الإنتاجي في نفس السبرينت الأسبوعي وعلى يد نفس الأشخاص.",
  },
  {
    title: "معاينات يومية، عروض الجمعة",
    detail:
      "رابط معاينة حي كل يوم، عرض مسجّل كل جمعة، ومستودع الكود ملكك منذ أول Commit.",
  },
]

const AR_ABOUT_PRINCIPLES = [
  {
    title: "بلا ضريبة تسليم بين الفرق",
    tag: "تصميم وكود",
    text: "المصمم الذي يضبط الخطوط وحالات التفاعل يجلس في نفس الحلقة اليومية مع المهندس الذي يبني React والـ APIs. لا يضيع أي تفصيل.",
    chips: ["لقاءات يومية مشتركة", "من Figma إلى TypeScript", "توصيف الحركة بالكود"],
  },
  {
    title: "أربع شركات ناشئة كل ربع سنة",
    tag: "خبراء سينيور فقط",
    text: "نحدّ عدد مشاريعنا حتى يعمل كل فريق مؤسس مباشرة مع خبراء بنوا وأطلقوا منتجات ناجحة من قبل. لا يُحوّل العمل أبداً لمبتدئين.",
    chips: ["تواصل مباشر مع المؤسسين", "فرق رئيسية مركزة", "بدون وسطاء"],
  },
  {
    title: "إطلاقات أسبوعية وروابط يومية",
    tag: "إيقاع التنفيذ",
    text: "بدلاً من الاختفاء لشهرين قبل كشف واحد، تحصل على رابط معاينة حي يومياً وعرض منتج مسجّل كل جمعة.",
    chips: ["عروض الجمعة المباشرة", "معاينات يومية حية", "إيقاع أسبوعي ثابت"],
  },
  {
    title: "ملكك منذ أول Commit",
    tag: "ملكية كاملة",
    text: "كل مستودع كود ومكتبة Figma ونظام توكنز وخط نشر يعيش داخل حسابات GitHub ومساحتك الخاصة من اليوم الأول.",
    chips: ["مستودعات بملكية العميل", "مكوّنات موثّقة", "بدون احتكار تقني"],
  },
]

const AR_ABOUT_MILESTONES = [
  {
    year: "يناير 2026",
    stage: "البذرة",
    title: "التأسيس في مصر",
    text: "ترك مصممان ومهندسان عقود الوكالات التقليدية لبناء فريق منتج سريع وشفاف يخدم مؤسسي البرمجيات في مراحلهم الأولى.",
  },
  {
    year: "أبريل 2026",
    stage: "الشتلة",
    title: "نظام الشراكة بلا تسليم معقّد",
    text: "أطلقنا مسار Product Partner، فريق أسبوعي واحد يحل محل التعاقد المنفصل مع وكالة هوية وشركة برمجة.",
  },
  {
    year: "يوليو 2026",
    stage: "الفرع",
    title: "إطلاقات البرمجيات السحابية والذكاء الاصطناعي",
    text: "قلّصت فرق الذكاء الاصطناعي الطبي والفينتك وأدوات المطورين متوسط الوصول للنسخة الأولى إلى ستة أسابيع مع أنظمة تصميم قابلة للتوسع.",
  },
  {
    year: "أكتوبر 2026",
    stage: "القمة",
    title: "أكثر من 410M$ تمويلات لشركائنا",
    text: "أكثر من 48 شركة ناشئة انطلقت مع كودلي نجحت في جمع جولات تمويل من Seed حتى Series B.",
  },
]

const AR_ABOUT_CREW: RosterMember[] = [
  {
    ...ABOUT_CREW[0],
    name: "أحمد حسام",
    role: "مهندس برمجيات ومطور واجهات",
    craft: "واجهة أمامية",
    bio: "يحوّل أفكار المنتجات الأولية إلى واجهات ويب سريعة وتفاعلية وتجارب ثلاثية الأبعاد.",
    secondaryLinkLabel: "الأعمال",
  },
  {
    ...ABOUT_CREW[1],
    name: "إبراهيم خالد",
    role: "شريك مؤسس ومطور واجهات",
    craft: "شريك مؤسس",
    bio: "يقود معمارية الواجهات الأمامية وتسليم المنتجات بسرعة ودقة في كل إطلاق.",
    secondaryLinkLabel: "الأعمال",
  },
  {
    ...ABOUT_CREW[2],
    name: "محمود وليد",
    role: "مصمم واجهات وتجربة مستخدم UI & UX",
    craft: "UI & UX",
    bio: "يصمم رحلات مستخدم بديهية وأنظمة تصميم نظيفة تحوّل التدفقات المعقدة إلى منتجات سلسة.",
  },
  {
    ...ABOUT_CREW[3],
    name: "عمر عبد الرؤوف",
    role: "مطور تطبيقات Flutter",
    craft: "Flutter",
    bio: "يبني تطبيقات جوال سريعة ومتقنة بـ Flutter تمنح إحساساً أصلياً على كل شاشة.",
  },
  {
    ...ABOUT_CREW[4],
    name: "محمود الشافعي",
    role: "مهندس باك إند .NET",
    craft: "باك إند .NET",
    bio: "يبني واجهات برمجية موثوقة بـ .NET وأنظمة خلفية قابلة للتوسع تحافظ على استقرار كل منتج.",
  },
]

export function AboutPage({
  uid,
  brand,
  still,
  stats,
  go,
  book,
}: AboutPageProps) {
  const { isAr } = useLanguage()
  const [openPrinciple, setOpenPrinciple] = React.useState(0)
  const facts = isAr ? AR_STUDIO_FACTS : STUDIO_FACTS
  const principles = isAr ? AR_ABOUT_PRINCIPLES : ABOUT_PRINCIPLES
  const milestones = isAr ? AR_ABOUT_MILESTONES : ABOUT_MILESTONES
  const crew = isAr ? AR_ABOUT_CREW : ABOUT_CREW
  const storyText = isAr ? AR_ABOUT_STORY : ABOUT_STORY

  return (
    <>
      {/* ---------------------------------------------------------- intro */}
      <section
        className="ovs-sec ovs-manifesto"
        style={{
          paddingTop: "clamp(120px, 14vw, 168px)",
          paddingBottom: "clamp(56px, 7vw, 96px)",
        }}
        data-sec="about"
        aria-labelledby={uid + "-about-h"}
      >
        <div className="ovs-wrap">
          <div className="ovs-page-top">
            <a href="/" onClick={go("/")} className="ovs-back">
              <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
              <span>{isAr ? "الرئيسية" : "Home"}</span>
            </a>
          </div>

          <Kicker n={brand} text={isAr ? "استوديو في مصر وعن بُعد" : "Studio in Egypt and remote"} />

          <h1
            id={uid + "-about-h"}
            className="ovs-h2 ovs-h2-wide"
            style={{ maxWidth: isAr ? "22ch" : "16ch" }}
          >
            {isAr ? (
              <>
                يبنيه{" "}
                <span className="ovs-sr">صنّاعاً </span>
                <span aria-hidden="true">
                  <WordMorph
                    words={["صنّاع", "مهندسون", "مصممون", "شركاء"]}
                    still={still}
                  />
                </span>{" "}
                سينيور يطلقون بجانب المؤسسين
              </>
            ) : (
              <>
                Built by senior{" "}
                <span className="ovs-sr">Crafters </span>
                <span aria-hidden="true">
                  <WordMorph
                    words={["Crafters", "Engineers", "Designers", "Partners"]}
                    still={still}
                  />
                </span>{" "}
                who ship beside founders
              </>
            )}
          </h1>

          <div
            className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
            data-rv
          >
            <p className="ovs-lede" style={{ maxWidth: "46ch", margin: 0 }}>
              {isAr
                ? "استوديو مركز واحد للهوية البصرية وتصميم المنتجات وهندسة الإنتاج، لتنطلق برمجيات المراحل الأولى في أسابيع بدلاً من أرباع سنة."
                : "One compact studio for brand identity, product design and production engineering, so early-stage software ships in weeks instead of quarters."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet
                className="ovs-btn ovs-btn-dark"
                href="#contact"
                onClick={book("about-intro")}
              >
                <span>{isAr ? "اعمل معنا" : "Work with us"}</span>
                <Arrow />
              </Magnet>
              <a
                className="ovs-btn ovs-btn-line"
                href="#about-story"
                onClick={go("#about-story")}
              >
                {isAr ? "اقرأ قصتنا" : "Read our story"}
              </a>
            </div>
          </div>

          <dl className="ovs-about-facts">
            {facts.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------------------------------------------------- 01 story */}
      <section className="ovs-sec" data-sec="about-story" aria-label={isAr ? "قصتنا" : "Our story"}>
        <div className="ovs-wrap">
          <Kicker n="01" text={isAr ? "لماذا بدأنا" : "Why we exist"} />
          <p className="ovs-man" data-manifesto>
            {manifestoParts(storyText).map((p, i) =>
              p.pic ? (
                <span
                  key={i}
                  className={"ovs-pic ovs-pic-" + p.pic}
                  aria-hidden="true"
                >
                  {p.pic === "team" ? (
                    <>
                      <i>
                        <b>AL</b>
                      </i>
                      <i>
                        <b>RM</b>
                      </i>
                      <i>
                        <b>KA</b>
                      </i>
                    </>
                  ) : p.pic === "chart" ? (
                    <svg className="ovs-svg" viewBox="0 0 80 40">
                      <path
                        d="M4 34 L20 26 L32 30 L48 16 L60 20 L76 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="76" cy="6" r="4" fill="currentColor" />
                    </svg>
                  ) : (
                    <BrandMark />
                  )}
                </span>
              ) : (
                <React.Fragment key={i}>
                  <span data-mw>{p.word}</span>{" "}
                </React.Fragment>
              ),
            )}
          </p>

          {stats && stats.length ? (
            <dl className="ovs-stats">
              {stats.map((s) => (
                <div key={s.label} className="ovs-stat" data-rv>
                  <span className="ovs-stat-rule" />
                  <dd
                    data-count={s.value}
                    data-dec={s.decimals || 0}
                    data-pre={s.prefix || ""}
                    data-suf={s.suffix || ""}
                  >
                    {(s.prefix || "") +
                      formatNumber(s.value, s.decimals || 0) +
                      (s.suffix || "")}
                  </dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      {/* ---------------------------------------------------------- 02 principles */}
      <section
        className="ovs-sec"
        data-sec="about-principles"
        aria-labelledby={uid + "abp"}
      >
        <div className="ovs-wrap">
          <div className="ovs-head">
            <div>
              <Kicker n="02" text={isAr ? "كيف نفكر" : "How we think"} />
              <span id={uid + "abp"}>
                <Split
                  text={
                    isAr
                      ? "أربعة مبادئ خلف كل منتج نبنيه"
                      : "Four principles behind every product we build"
                  }
                  className="ovs-h2"
                />
              </span>
            </div>
            <div className="ovs-head-side" data-rv>
              <p className="ovs-lede">
                {isAr
                  ? "تتقادم البرمجيات سريعاً عندما ينفصل التصميم عن الهندسة. نحافظ على صغر الفريق عمداً كي لا تتراجع الجودة."
                  : "Software ages fast when design and engineering drift apart. We stay small on purpose so quality never gets delegated."}
              </p>
            </div>
          </div>

          <div className="ovs-svc-list" data-plain="">
            {principles.map((item, i) => {
              const open = openPrinciple === i
              return (
                <div
                  key={item.title}
                  className="ovs-svc-row"
                  data-open={open ? "" : undefined}
                >
                  <h3 className="ovs-svc-h">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={uid + "prp" + i}
                      onClick={() => setOpenPrinciple(open ? -1 : i)}
                    >
                      <span className="ovs-svc-t">{item.title}</span>
                      <span className="ovs-svc-time">{item.tag}</span>
                      <span className="ovs-plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={uid + "prp" + i}
                    className="ovs-fold"
                    role="region"
                    aria-label={item.title}
                  >
                    <div>
                      <div className="ovs-svc-body">
                        <p>{item.text}</p>
                        <ul>
                          {item.chips.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- 03 timeline */}
      <section
        className="ovs-sec ovs-process"
        data-sec="about-timeline"
        aria-labelledby={uid + "abt"}
      >
        <div className="ovs-wrap">
          <div className="ovs-head">
            <div>
              <Kicker n="03" text={isAr ? "كيف نما الاستوديو" : "How the studio grew"} />
              <span id={uid + "abt"}>
                <Split
                  text={
                    isAr
                      ? "بُني في 2026 لفرق برمجية هادئة وسريعة"
                      : "Built in 2026 for calm, fast software teams"
                  }
                  className="ovs-h2"
                />
              </span>
            </div>
            <div className="ovs-head-side" data-rv>
              <p className="ovs-lede">
                {isAr
                  ? "من مكتبنا الأول في مصر إلى الشراكة مع شركات ناشئة في سان فرانسيسكو ولندن وستوكهولم."
                  : "From our first desk in Egypt to partnering with startups in San Francisco, London and Stockholm."}
              </p>
            </div>
          </div>

          <div className="ovs-proc-grid">
            <div className="ovs-tree-col">
              <div className="ovs-tree-stick">
                <figure className="ovs-about-card">
                  <figcaption className="ovs-about-card-by">
                    <span className="ovs-brandmark inline-flex">
                      <BrandMark />
                    </span>
                    <span>{isAr ? `${brand}، مصر` : `${brand}, Egypt`}</span>
                  </figcaption>
                  <blockquote>
                    {isAr
                      ? "«الفرق الصغيرة من الخبراء السينيور تنجز أسرع وأدق من الوكالات الضخمة، أسبوعاً بعد أسبوع.»"
                      : "“Small senior crews out-ship large agencies, week after week.”"}
                  </blockquote>
                  <p>
                    {isAr
                      ? "يحصل كل مشروع على نفس الفريق المتخصص الذي يبني أدواتنا الخاصة: أنظمة التصميم والحركة وTypeScript الإنتاجي تحت سقف واحد."
                      : "Every project gets the same eight people who build our own tools: design systems, motion and production TypeScript under one roof."}
                  </p>
                  <a
                    href="/work"
                    onClick={go("/work")}
                    className="ovs-btn ovs-btn-dark"
                  >
                    {isAr ? "شاهد أعمالاً مختارة" : "See selected work"} <Arrow />
                  </a>
                </figure>
              </div>
            </div>

            <ol>
              {milestones.map((m) => (
                <li key={m.year} className="ovs-mile">
                  <div className="ovs-mile-k">
                    <span>{m.year}</span>
                    <b>{m.stage}</b>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- 04 crew */}
      <div
        className="w-full"
        onClick={(e) => {
          const anchor = (e.target as HTMLElement).closest("a.dtr-cta")
          if (anchor) book("about-crew")(e)
        }}
      >
        <DuotoneTeamRoster
          members={crew}
          eyebrow={isAr ? "تعرّف على" : "Meet"}
          title={isAr ? "فريق\nكودلي" : "The\ncrew"}
          intro={
            isAr
              ? "مصممو منتجات ومهندسو واجهات وتطبيقات سينيور يعملون معك في فريق واحد مركز من التصميم حتى الإطلاق."
              : undefined
          }
          cta={isAr ? { label: "ابدأ مشروعاً", href: "#contact" } : undefined}
          fontFamily={isAr ? "var(--ovs-sans)" : undefined}
          stretch={isAr ? 1 : 1.16}
          uppercase={!isAr}
          labels={
            isAr
              ? {
                  pause: "إيقاف",
                  play: "تشغيل",
                  team: "الفريق",
                  openRole: "وظيفة متاحة",
                  hiring: "توظيف",
                  roleLink: "شاهد الدور",
                  memberLink: "تواصل الآن",
                }
              : undefined
          }
        />
      </div>
    </>
  )
}
