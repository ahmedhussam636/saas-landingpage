import * as React from "react"
import type { OvsCase, OvsFaq, OvsLink, OvsQuote, OvsService, OvsStat, OvsStep } from "./types"

export type Language = "en" | "ar"

const LANG_STORAGE_KEY = "codly_lang"

interface LanguageContextValue {
  lang: Language
  isAr: boolean
  dir: "ltr" | "rtl"
  setLang: (next: Language) => void
  toggleLang: () => void
}

const LanguageContext = React.createContext<LanguageContextValue>({
  lang: "en",
  isAr: false,
  dir: "ltr",
  setLang: () => {},
  toggleLang: () => {},
})

function readInitialLang(): Language {
  if (typeof window === "undefined") return "en"
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === "ar" || saved === "en") return saved
  } catch {
    // ignore storage errors
  }
  return "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Language>(readInitialLang)

  const setLang = React.useCallback((next: Language) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
    React.startTransition(() => {
      setLangState(next)
    })
  }, [])

  const toggleLang = React.useCallback(() => {
    React.startTransition(() => {
      setLangState((prev) => {
        const next = prev === "en" ? "ar" : "en"
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, next)
        } catch {
          // ignore storage errors
        }
        return next
      })
    })
  }, [])

  React.useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
    document.documentElement.removeAttribute("dir")
    document.body?.setAttribute("dir", dir)
  }, [lang])

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      lang,
      isAr: lang === "ar",
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return React.useContext(LanguageContext)
}

/* ---------------------------------------------------------- Arabic catalog */

export const AR_LINKS: OvsLink[] = [
  { label: "أعمالنا", href: "/work" },
  { label: "من نحن", href: "/about" },
  { label: "الخدمات", href: "#services" },
  { label: "المنهجية", href: "#process" },
  { label: "الفريق", href: "#team" },
  { label: "الأسئلة", href: "#faq" },
]

export const AR_HERO = {
  lead: "تصميم وهندسة لمشاريع",
  words: ["البرمجيات السحابية", "الذكاء الاصطناعي", "التقنية المالية", "أدوات المطورين"],
  tail: "الناشئة.",
  trusted: "ثقة أسرع الشركات الناشئة نمواً",
  cue: "مرّر للأسفل لترتفع فوق القمم",
  above: "فوق القمم",
}

export const AR_MANIFESTO = {
  kicker: "فوق القمم",
  text: "نحن فريق متمرّس في التصميم والهندسة يخدم مؤسسي المنصات الرقمية. [team] نحوّل الفكرة الأولية إلى منتج حقيقي يدفع المستخدمون مقابله، [chart] خلال أسابيع لا شهور، ونواصل معك حتى ينمو.",
}

export const AR_STATS: OvsStat[] = [
  { value: 48, label: "شركة ناشئة أُطلقت في 2026" },
  { value: 50, prefix: "~", suffix: " ألف+", label: "نطاق تقريبي قابل للتغير (50–150+ ألف ج.م)" },
  { value: 6, suffix: " أسابيع", label: "متوسط المدة لإطلاق النسخة الأولى" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "متوسط تقييم المؤسسين" },
]

export const AR_SERVICES_META = {
  kicker: "ماذا نقدّم",
  title: "فريق واحد للهوية، المنتج والكود خلفه.",
  text: "اختر مساراً واحداً أو اعمل مع الفريق كاملاً؛ في الحالتين ستعمل مع خبراء بنوا وأطلقوا منتجات ناجحة من قبل.",
  items: [
    {
      title: "الهوية والعلامة التجارية",
      art: "brand" as const,
      time: "2 إلى 3 أسابيع",
      text: "التسمية، الشعار والهوية البصرية التي تجعل مشروعك الناشئ يظهر بمستوى رواد السوق منذ اليوم الأول.",
      tags: ["التسمية", "الشعار والرمز", "الخطوط والألوان", "دليل الهوية"],
    },
    {
      title: "تصميم المنتجات (UI/UX)",
      art: "product" as const,
      time: "3 إلى 6 أسابيع",
      text: "مسارات استخدام واضحة وواجهات تفاعلية يفهمها عميلك من أول نقرة، ومختبرة قبل كتابة سطر كود.",
      tags: ["أبحاث المستخدم", "الهيكل الأولي", "واجهات عالية الدقة", "نماذج تفاعلية"],
    },
    {
      title: "مواقع التسويق والإطلاق",
      art: "site" as const,
      time: "2 إلى 4 أسابيع",
      text: "مواقع سريعة ومتحركة ومدعومة بنظام إدارة محتوى تحوّل زيارات الإطلاق إلى عملاء ورسائل مباشرة.",
      tags: ["Next.js", "كتابة المحتوى", "إدارة المحتوى", "SEO والتحليلات"],
    },
    {
      title: "الهندسة والبرمجة",
      art: "code" as const,
      time: "تعاون مستمر",
      text: "كود إنتاجي بـ React و Next.js و Flutter و .NET يطوّره نفس الفريق الذي صمّم الواجهة.",
      tags: ["تطوير الواجهات", "بناء الـ APIs", "المصادقة والدفع", "النشر المستمر"],
    },
    {
      title: "أنظمة التصميم",
      art: "system" as const,
      time: "3 إلى 5 أسابيع",
      text: "متغيرات تصميم ومكوّنات برمجية وتوثيق متكامل، ليواصل فريقك التطوير بنفس الجودة بعد التسليم.",
      tags: ["مكتبة Figma", "مكوّنات مبرمجة", "Storybook", "التوثيق"],
    },
  ] satisfies OvsService[],
}

export const AR_WORK_META = {
  kicker: "أعمال مختارة",
  title: "مشاريع حقيقية أطلقناها بنجاح.",
  next: "مشروعك القادم؟",
  cta: "ابدأ مشروعاً",
  all: "الكل",
  projectSingular: "مشروع",
  projectPlural: "مشاريع",
  items: [
    {
      client: "PrepWise",
      mark: "scribe" as const,
      kind: "منصة مقابلات بالذكاء الاصطناعي",
      title: "محاكاة مقابلات تقنية بالذكاء الاصطناعي مع تقييم فوري ومنظم للأداء.",
      metric: "92%",
      metricLabel: "نسبة إتمام الجلسات التدريبية بالكامل",
      year: "2026",
      timeline: "5 أسابيع",
      stack: ["Next.js", "TypeScript", "AI SDK", "Tailwind CSS"],
      image: "/assets/aistudio/Screenshot__115__d517572a.png",
      url: "https://interviews-opal.vercel.app/",
      displayUrl: "interviews-opal.vercel.app",
      accent: "#7C6AF2",
      tint: ["#d8d3f7", "#6f5ce4"] as [string, string],
      challenge: "احتاج المتقدمون للوظائف إلى تدريب واقعي على المقابلات التقنية دون تعقيد أو إجابات عامة غير دقيقة.",
      solution: "صممنا تجربة مقابلات مركزة مع مسارات مخصصة لكل تخصص وتقييم فوري بالذكاء الاصطناعي ونقاط تحسين عملية.",
      deliverables: ["تصميم UI/UX", "تطوير Next.js", "نظام التقييم الذكي", "الوضع الليلي"],
    },
    {
      client: "Ahmed | 3D Portfolio",
      mark: "knot" as const,
      kind: "معرض أعمال ثلاثي الأبعاد",
      title: "تجربة ويب تفاعلية تجمع مشاهد WebGL ثلاثية الأبعاد بواجهة فائقة السرعة.",
      metric: "60fps",
      metricLabel: "أداء سلس ومستقر عبر مختلف الأجهزة",
      year: "2026",
      timeline: "4 أسابيع",
      stack: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
      image: "/assets/aistudio/Screenshot__60__5d981d95.png",
      url: "https://ahmedhussam636.github.io/3D-portfolio/",
      displayUrl: "ahmedhussam636.github.io/3D-portfolio",
      accent: "#915EFF",
      tint: ["#dfd2ff", "#7b4ae2"] as [string, string],
      challenge: "معظم مواقع الـ 3D تعاني من بطء التحميل وضعف تجربة القراءة على الأجهزة المتوسطة.",
      solution: "قمنا بهندسة مشاهد Three.js محسّنة مع تحميل تدريجي وتصميم حركي متزن يحافظ على الوضوح والسرعة.",
      deliverables: ["إخراج 3D تفاعلي", "React + Three.js", "حركة وتفاعل", "ضبط الأداء"],
    },
    {
      client: "Brainwave",
      mark: "slash" as const,
      kind: "مساحة عمل للذكاء الاصطناعي",
      title: "واجهة عصرية داكنة تجمع محادثة الذكاء الاصطناعي وتوليد الأكواد بوضوح.",
      metric: "3.4x",
      metricLabel: "سرعة أعلى في تحويل الأفكار إلى أكواد أولية",
      year: "2026",
      timeline: "4 أسابيع",
      stack: ["React", "TypeScript", "Design System", "Parallax Motion"],
      image: "/assets/aistudio/Screenshot__104__f92cf4de.png",
      url: "https://ahmedhussam636.github.io/BrainWave/",
      displayUrl: "ahmedhussam636.github.io/BrainWave",
      accent: "#AC6AFF",
      tint: ["#e5d4ff", "#8d52d9"] as [string, string],
      challenge: "الكثير من أدوات الذكاء الاصطناعي تبدو متشابهة بصرياً مما يضعف الانطباع الأول عند الإطلاق.",
      solution: "صممنا نظام واجهات متباين مع شبكات بينتو تفاعلية وتدرجات لونية واضحة تبرز قدرات المنتج فوراً.",
      deliverables: ["التوجيه البصري", "مكتبة المكوّنات", "تطوير الواجهة", "شبكات تفاعلية"],
    },
    {
      client: "Pato Place",
      mark: "venn" as const,
      kind: "ضيافة وحجز طاولات",
      title: "موقع متكامل لمطعم يضم استعراض القائمة وحجز الطاولات ومعرض الصور.",
      metric: "+165%",
      metricLabel: "زيادة في طلبات حجز الطاولات المباشرة أونلاين",
      year: "2026",
      timeline: "3 أسابيع",
      stack: ["JavaScript", "Responsive UI", "Booking Flow", "SEO"],
      image: "/assets/aistudio/Screenshot__116__a045fe27.png",
      url: "https://ahmedhussam636.github.io/patoHome/",
      displayUrl: "ahmedhussam636.github.io/patoHome",
      accent: "#EC1D25",
      tint: ["#f4d5d2", "#c84644"] as [string, string],
      challenge: "الزوار يغادرون مواقع المطاعم البطيئة عند محاولة تصفح المنيو أو حجز طاولة من الهاتف.",
      solution: "بنّينا تصميماً تحريرياً سريعاً يسهّل استكشاف الأطباق وإتمام الحجز في ثوانٍ على الموبايل والديسكتوب.",
      deliverables: ["واجهة تحريرية", "مسار الحجز", "تنظيم القائمة", "تحسين الموبايل"],
    },
    {
      client: "الكباس هاوس",
      mark: "watch" as const,
      kind: "تجارة إلكترونية RTL",
      title: "متجر إلكتروني متكامل للأجهزة المنزلية وأدوات المطبخ مع شحن لجميع المحافظات.",
      metric: "48h",
      metricLabel: "توصيل قياسي خلال 48 ساعة مع معاينة عند الاستلام",
      year: "2026",
      timeline: "6 أسابيع",
      stack: ["RTL Storefront", "Smart Search", "Checkout UX", "Catalog System"],
      image: "/assets/aistudio/Screenshot__117__fec2de10.png",
      url: "https://elkabashouse.com/",
      displayUrl: "elkabashouse.com",
      accent: "#D99600",
      tint: ["#f2e3b8", "#c88d12"] as [string, string],
      challenge: "المتسوقون يبحثون عن مئات الأجهزة المنزلية ويحتاجون بحثاً عربياً سريعاً ومؤشرات ثقة واضحة قبل الشراء.",
      solution: "أطلقنا متجراً عربياً سريعاً يضم بحثاً ذكياً وأقساماً منظمة وشعارات المعاينة والضمان ودعم واتساب مباشر.",
      deliverables: ["متجر RTL متكامل", "أقسام وبحث فوري", "تجربة سلة سلسة", "عناصر الثقة"],
    },
  ] satisfies OvsCase[],
}

export const AR_PROCESS_META = {
  kicker: "كيف نعمل",
  title: "من البذرة إلى القمة في ثمانية أسابيع.",
  steps: [
    {
      name: "البذرة",
      when: "الأسبوع 0 إلى 1",
      title: "الاستكشاف",
      text: "نجلس مع المؤسسين ونحلل احتياجات المستخدمين والبيانات، لتخرج برؤية واضحة ونطاق عمل وتكلفة تقريبية مرنة حسب المتطلبات.",
    },
    {
      name: "الشتلة",
      when: "الأسابيع 1 إلى 3",
      title: "التصميم",
      text: "الهوية، مسارات الشاشات والواجهات النهائية في دورات أسبوعية — عمل ملموس كل جمعة بلا مفاجآت.",
    },
    {
      name: "الفرع",
      when: "الأسابيع 3 إلى 7",
      title: "البناء",
      text: "يعمل المصممون والمهندسون معاً في مسار واحد، مع كود إنتاجي ورابط معاينة يومي ابتداءً من الأسبوع الثالث.",
    },
    {
      name: "القمة",
      when: "الأسبوع 8 وما بعده",
      title: "الإطلاق والنمو",
      text: "نطلق ونقيس ونطوّر؛ استمر معنا كفريقك المدمج أو استلم كوداً نظيفاً ونظام تصميم يسهل البناء عليه.",
    },
  ] satisfies OvsStep[],
}

export const AR_QUOTES_KICKER = "في الظل، مع المؤسسين"

export const AR_QUOTES: OvsQuote[] = [
  {
    quote: "نركّز على الثواني الثلاث الأولى من كل واجهة؛ حين تكون الخطوط والحركة وسرعة الاستجابة متقنة منذ اليوم الأول، يكسب المؤسس ثقة مستخدميه فوراً.",
    name: "أحمد حسام",
    role: "مهندس برمجيات ومطور واجهات، كودلي",
    mark: "knot",
    avatar: "/team/ahmed-hussam-home.webp",
  },
  {
    quote: "تتعثر المنتجات حين ينفصل التصميم عن البرمجة. في كودلي، نفس الفريق الذي يرسم تجربة المستخدم هو الذي يطلق الكود الإنتاجي كل أسبوع.",
    name: "إبراهيم خالد",
    role: "شريك مؤسس ومطور واجهات، كودلي",
    mark: "slash",
    avatar: "/team/ebrahim-khaled.webp",
  },
  {
    quote: "الوضوح هو أصعب ميزة يمكن تصميمها؛ عندما نزيل التشويش البصري يفهم المستخدم قيمة المنتج من أول نقرة.",
    name: "محمود وليد",
    role: "مصمم واجهات وتجربة مستخدم UI & UX، كودلي",
    mark: "venn",
    avatar: "/team/mahmoud-waleed-home.webp",
  },
  {
    quote: "مستخدم الموبايل يلاحظ أي بطء أو تعقيد فوراً، لذلك نهندس كل شاشة في Flutter لتكون سريعة وسلسة وكأنها جزء أصيل من الجهاز.",
    name: "عمر عبد الرؤوف",
    role: "مطور تطبيقات Flutter، كودلي",
    mark: "watch",
    avatar: "/team/omar-abd-el-raouf.webp",
  },
  {
    quote: "البنية الخلفية النظيفة هي ما يمنح أي منتج ناشئ قدرة على التوسع دون إعادة بناء؛ نكتب واجهات .NET وقواعد بيانات جاهزة للنمو على المدى الطويل.",
    name: "محمود الشافعي",
    role: "مهندس باك إند .NET، كودلي",
    mark: "scribe",
    avatar: "/team/mahmoud-elshafiy.webp",
  },
]

export const AR_TESTIMONIALS_META = {
  kicker: "قصص العملاء",
  title: "مؤسسون أطلقوا منتجاتهم أسرع مع كودلي.",
  lede: "نتائج موثقة من فرق البرمجيات السحابية والذكاء الاصطناعي التي استبدلت شهور التسليم الطويلة بفريق تصميم وهندسة واحد.",
  cta: "ابدأ بناء مشروعك",
  items: [
    {
      id: "scribeai",
      name: "مايا أوكافور",
      role: "المدير التنفيذي",
      company: "ScribeAI",
      outcome: "سبرينت ~145 ألف ج.م · 7 أسابيع للإطلاق",
      body: "انتقلنا من مسودات Figma متفرقة إلى منصة ملاحظات طبية حية خلال سبعة أسابيع، مع انطلاقة قوية للنمو بعد الإطلاق.",
      initials: "MO",
      tone: "sage" as const,
    },
    {
      id: "salesive",
      name: "دانيال رييس",
      role: "المؤسس",
      company: "Salesive",
      outcome: "+212% تفعيل خلال 30 يوماً",
      body: "أعادت كودلي تصميم تجربة البدء للمكالمات الحية وبنت واجهة React في نفس السبرينت، فتضاعف التفعيل في الشهر الأول.",
      initials: "DR",
      tone: "amber" as const,
    },
    {
      id: "watchup",
      name: "بريا ناتاراجان",
      role: "المدير التقني",
      company: "watchup",
      outcome: "3.1x تحويل إلى خطط مدفوعة",
      body: "نظام التصميم ومكتبة TypeScript سمحت لمهندسينا الجدد بإطلاق الميزات بسرعة مضاعفة دون أي تشتت بصري.",
      initials: "PN",
      tone: "slate" as const,
    },
    {
      id: "venn",
      name: "طارق منصور",
      role: "شريك مؤسس",
      company: "Venn",
      outcome: "48 ألف منتظر في أسبوع الإطلاق",
      body: "وجود تطوير Flutter وباك إند .NET وتصميم الواجهات تحت سقف واحد أنهى تماماً تأخيرات التنسيق قبل الإطلاق.",
      initials: "TM",
      tone: "berry" as const,
    },
    {
      id: "kestrel",
      name: "هانا ليندكفيست",
      role: "نائب رئيس المنتج",
      company: "Kestrel Cloud",
      outcome: "6 أسابيع من الملخص للإنتاج",
      body: "بدلاً من مراحل استكشاف بطيئة، كنا نحصل على روابط معاينة حية كل يوم وأطلقنا تحديث الفوترة قبل موعده بستة أسابيع.",
      initials: "HL",
      tone: "sage" as const,
    },
    {
      id: "ledgerflow",
      name: "عمر فاروق",
      role: "المؤسس",
      company: "LedgerFlow",
      outcome: "-64% تسرب أثناء الإعداد",
      body: "راجعوا لوحة إدارة الخزينة وأعادوا بناءها بـ Next.js، مما قلّص وقت إعداد الشركات من أربعة أيام إلى أربعين دقيقة.",
      initials: "OF",
      tone: "slate" as const,
    },
    {
      id: "promptgrid",
      name: "نادية فانس",
      role: "رئيسة التصميم",
      company: "PromptGrid",
      outcome: "صفر أخطاء تسليم عبر 90 شاشة",
      body: "كل متغير لوني ومنحنى حركة واختصار لوحة مفاتيح في بيئة العمل طابق التصميم من أول إطلاق. حرفية وإتقان حقيقي.",
      initials: "NV",
      tone: "amber" as const,
    },
    {
      id: "relayops",
      name: "كينجي ساتو",
      role: "شريك مؤسس",
      company: "RelayOps",
      outcome: "3.4x نمو في العائد خلال ربعين",
      body: "حوّلت كودلي أداة سطر أوامر داخلية إلى مساحة عمل متصفح متقنة نالت ثقة عملاء الشركات من أول عرض حي.",
      initials: "KS",
      tone: "berry" as const,
    },
  ],
}

export const AR_FAQ_META = {
  kicker: "الأسئلة الشائعة",
  title: "أشياء يسألنا عنها المؤسسون أولاً.",
  text: "هل لديك سؤال آخر؟ راسلنا وسيرد عليك أحد المؤسسين مباشرة.",
  copied: "تم النسخ للحافظة",
  items: [
    {
      q: "ما مدى سرعة البدء معكم؟",
      a: "عادةً خلال أسبوعين. نستقبل أربعة فرق جديدة فقط في كل ربع سنة، لضمان تفرّغ خبرائنا لكل مشروع.",
    },
    {
      q: "هل تعملون مع شركات البرمجيات السحابية الناشئة فقط؟",
      a: "غالبية مشاريعنا في المنصات الرقمية وتطبيقات الذكاء الاصطناعي من المراحل المبكرة حتى التوسع. إذا كنت تبني منتجاً يعتمد عليه العملاء فنحن الخيار الأنسب.",
    },
    {
      q: "من يملك الكود والتصميم؟",
      a: "أنت تملكه منذ اليوم الأول. ملفات Figma ومستودعات GitHub والحسابات تعيش داخل مساحتك الخاصة.",
    },
    {
      q: "ما التقنيات التي تستخدمونها؟",
      a: "نعتمد على React و Next.js و Flutter و .NET و TypeScript و Tailwind و Postgres، إلى جانب Figma للتصميم وما يناسب بيئة فريقك.",
    },
    {
      q: "هل يمكنكم العمل جنباً إلى جنب مع فريقنا؟",
      a: "بالتأكيد، ويفضل فريقنا ذلك. غالباً نعمل بجانب مهندسي الشركة ونترك نظام تصميم وتوثيقاً يسهل البناء عليه.",
    },
    {
      q: "ماذا لو احتجنا إلى إيقاف الاشتراك مؤقتاً؟",
      a: "في باقة الشراكة يمكن إيقاف الاشتراك مؤقتاً في أي شهر، وتُرحَّل الأيام المتبقية للاستخدام حتى ستين يوماً.",
    },
  ] satisfies OvsFaq[],
}

export const AR_BENTO_META = {
  kicker: "منظومة الاستوديو",
  title: (brand: string) => `كيف تبني ${brand} الهوية والكود كنظام واحد`,
  lede: "كل مسار عمل يجمع بين خبرة تصميم المنتجات وهندسة الإنتاج، لتخرج الهوية والمكوّنات والإطلاق من حلقة واحدة متناسقة.",
  card1Title: "الوضع النهاري والليلي وأنظمة التصميم",
  card1Desc: (brand: string, list: string) => `بدّل ${brand} بين الوضع الفاتح والداكن وتصفح أنظمة التصميم التي بنيناها لـ ${list}.`,
  card2Title: "النتائج حتى الآن",
  card2Desc: "أربعة فرق ناشئة جديدة كل ربع سنة، يعمل مع كل فريق مصممون ومطورون متمرّسون منذ اليوم الأول.",
  card3Title: "ملكك من اليوم الأول",
  card3Desc: "مكتبات Figma ومستودعات GitHub ووثائق التصميم تعيش داخل حساباتك الخاصة.",
  card4Title: "ثمانية أسابيع من الاستكشاف إلى الإطلاق",
  card4Desc: "البذرة والشتلة والفرع والقمة — أربع مراحل واضحة من بداية المشروع حتى الإطلاق الحي.",
  card4Cta: "ابدأ مشروعك",
  week0: "الأسبوع 0",
  week8: "الأسبوع 8",
}

export const AR_TEAM_META = {
  kicker: "الفريق",
  title: "فريق متمرّس ومتناغم. اقلب البطاقة للتعرف علينا.",
  lede: "مرّر على الشريط، اسحب أي بطاقة للأسفل، أو انقر لقلبها ورؤية ما يبنيه كل شخص.",
  caption: "مرّر على الشريط للتعرف على الفريق، اسحب البطاقة للأسفل، أو انقر لقلبها.",
  labels: {
    flip: "انقر أو اضغط Enter لقلب البطاقة",
    back: "انقر مجدداً أو اضغط Esc للعودة للأمام",
    show: "عرض",
  },
  members: [
    {
      id: "ahmed-hussam",
      name: "أحمد حسام",
      role: "مهندس برمجيات ومطور واجهات",
      team: "كودلي · الهندسة",
      bio: "يحوّل أفكار المنتجات الأولية إلى واجهات ويب سريعة وتفاعلية وتجارب ثلاثية الأبعاد.",
      tags: ["واجهة أمامية", "TypeScript", "يناير 2026"],
      links: [
        { label: "البريد", href: "mailto:ahmedsteet600@gmail.com" },
        { label: "الأعمال", href: "https://ahmedhussam636.github.io/3D-portfolio/" },
      ],
    },
    {
      id: "ebrahim-khaled",
      name: "إبراهيم خالد",
      role: "شريك مؤسس ومطور واجهات",
      team: "كودلي · القيادة",
      bio: "يقود معمارية الواجهات الأمامية وتسليم المنتجات بسرعة ودقة في كل إطلاق.",
      tags: ["شريك مؤسس", "واجهة أمامية", "يناير 2026"],
      links: [
        { label: "البريد", href: "mailto:ebrahiimkhaled5@gmail.com" },
        { label: "الأعمال", href: "https://ebrahiiiim-portfolio2.vercel.app" },
      ],
    },
    {
      id: "mahmoud-waleed",
      name: "محمود وليد",
      role: "مصمم واجهات وتجربة مستخدم UI & UX",
      team: "كودلي · التصميم",
      bio: "يصمم رحلات مستخدم بديهية وأنظمة تصميم نظيفة تحوّل التدفقات المعقدة إلى منتجات سلسة.",
      tags: ["UI/UX", "Figma", "فبراير 2026"],
      links: [
        { label: "البريد", href: "mailto:mahmoudwaleed433@gmail.com" },
        { label: "المنهجية", href: "#process" },
      ],
    },
    {
      id: "omar-abd-el-raouf",
      name: "عمر عبد الرؤوف",
      role: "مطور تطبيقات Flutter",
      team: "كودلي · الموبايل",
      bio: "يبني تطبيقات جوال سريعة ومتقنة بـ Flutter تمنح إحساساً أصلياً على كل شاشة.",
      tags: ["Flutter", "موبايل", "مارس 2026"],
      links: [
        { label: "البريد", href: "mailto:omarraouf1899@gmail.com" },
        { label: "الأعمال", href: "#work" },
      ],
    },
    {
      id: "mahmoud-elshafiy",
      name: "محمود الشافعي",
      role: "مهندس باك إند .NET",
      team: "كودلي · الباك إند",
      bio: "يبني واجهات برمجية موثوقة بـ .NET وأنظمة خلفية قابلة للتوسع تحافظ على استقرار كل منتج.",
      tags: [".NET", "APIs", "يناير 2026"],
      links: [
        { label: "البريد", href: "mailto:mahmoud.elshafiy294@gmail.com" },
        { label: "الخدمات", href: "#services" },
      ],
    },
  ],
}

export const AR_CTA = {
  title: "لنزرع معاً منتجاً يستحق التطلع إليه.",
  text: "أخبرنا بما تبنيه، وسيرد عليك أحد المؤسسين خلال يوم واحد بخطة عمل وتسعير واضح.",
  button: "أرسل رسالة",
  copied: "تم النسخ",
}

export const AR_FOOTER = {
  heroTitleLine1: "مستقبل البرمجيات السحابية",
  heroTitleLine2: "يُصنع بسرعة وإتقان.",
  heroDesc: (brand: string) =>
    `تتعاون ${brand} مع المؤسسين الطموحين لتصميم وهندسة وإطلاق منتجات يحبها المستخدمون خلال أسابيع.`,
  contactUs: "تواصل معنا",
  brandDesc: "استوديو تصميم وهندسة متكامل يصنع تجارب ومنتجات رقمية تترك أثراً دائماً.",
  letsConnect: "لنتواصل",
  stayConnected: "ابقَ على تواصل",
  stayDesc: "تابعنا لأحدث إطلاقات المنتجات والرؤى الهندسية وجرعة من الإلهام.",
  columns: [
    {
      title: "الاستوديو",
      links: [
        { label: "من نحن", href: "/about" },
        { label: "أعمالنا", href: "/work" },
        { label: "الخدمات", href: "/services" },
        { label: "كيف نعمل", href: "/process" },
        { label: "تواصل معنا", href: "/contact" },
      ],
    },
    {
      title: "القدرات",
      links: [
        { label: "الهوية والعلامة", href: "/brand-identity" },
        { label: "تصميم المنتجات", href: "/product-design" },
        { label: "أنظمة التصميم", href: "/design-systems" },
        { label: "هندسة متكاملة", href: "/engineering" },
      ],
    },
    {
      title: "قانوني",
      links: [
        { label: "الاستخدام العادل", href: "/fair-use" },
        { label: "الشروط والأحكام", href: "/terms" },
        { label: "المعالجون الفرعيون", href: "/subprocessors" },
        { label: "سياسة الخصوصية", href: "/privacy" },
      ],
    },
  ],
  copyright: (brand: string) => `© ${new Date().getFullYear()} ${brand}. جميع الحقوق محفوظة.`,
  bottomLinks: [
    { label: "سياسة الخصوصية", href: "/privacy" },
    { label: "شروط الخدمة", href: "/terms" },
    { label: "سياسة الكوكيز", href: "/cookie-policy" },
  ],
}
