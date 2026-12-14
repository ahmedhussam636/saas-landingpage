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
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }, [])

  const toggleLang = React.useCallback(() => {
    setLangState((prev) => {
      const next = prev === "en" ? "ar" : "en"
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next)
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [])

  React.useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
    document.documentElement.dir = dir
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
  words: ["البرمجيات السحابية", "الذكاء الاصطناعي", "الفينتك", "أدوات المطورين"],
  tail: "الناشئة.",
  trusted: "موثوقون من أسرع الشركات الناشئة نمواً",
  cue: "مرّر للأعلى لترتفع فوق القمم",
  above: "فوق القمم",
}

export const AR_MANIFESTO = {
  kicker: "فوق القمم",
  text: "نحن فريق سينيور للتصميم والهندسة لمؤسسي المنتجات السحابية. [team] نحوّل الفكرة الأولية إلى منتج حقيقي يدفع العملاء مقابله، [chart] في أسابيع لا فصول، ونبقى معك حتى ينمو.",
}

export const AR_STATS: OvsStat[] = [
  { value: 48, label: "شركة ناشئة أُطلقت في 2026" },
  { value: 410, prefix: "$", suffix: "M", label: "تمويل جمعه عملاؤنا بعد الإطلاق" },
  { value: 6, suffix: " أسابيع", label: "متوسط الوقت لإطلاق النسخة الأولى" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "متوسط تقييم المؤسسين" },
]

export const AR_SERVICES_META = {
  kicker: "ماذا نقدّم",
  title: "فريق واحد للهوية، المنتج والكود خلفه.",
  text: "اختر سبرينت واحد أو اعمل مع الفريق الكامل. في الحالتين ستعمل مع خبراء بنوا وأطلقوا منتجات ناجحة من قبل.",
  items: [
    {
      title: "الهوية والعلامة التجارية",
      art: "brand" as const,
      time: "2 إلى 3 أسابيع",
      text: "التسمية، الشعار والهوية البصرية التي تجعل الشركة الناشئة تبدو كقائدة في سوقها منذ اليوم الأول.",
      tags: ["التسمية", "الشعار والرمز", "الخطوط والألوان", "دليل الهوية"],
    },
    {
      title: "تصميم المنتجات (UI/UX)",
      art: "product" as const,
      time: "3 إلى 6 أسابيع",
      text: "تدفقات المستخدمين والواجهات التفاعلية التي يفهمها العميل من أول نقرة، مختبرة قبل كتابة سطر كود.",
      tags: ["أبحاث المستخدم", "الهيكل الأولي", "واجهات عالية الدقة", "نماذج تفاعلية"],
    },
    {
      title: "مواقع التسويق والإطلاق",
      art: "site" as const,
      time: "2 إلى 4 أسابيع",
      text: "مواقع سريعة ومتحركة ومدعومة بنظام محتوى تحوّل زوار الإطلاق إلى عملاء ورسائل مباشرة.",
      tags: ["Next.js", "كتابة المحتوى", "إدارة المحتوى", "SEO والتحليلات"],
    },
    {
      title: "الهندسة والبرمجة",
      art: "code" as const,
      time: "تعاون مستمر",
      text: "كود إنتاجي بـ React و Next.js و Flutter و .NET يكتبه نفس الفريق الذي صمّم الواجهة.",
      tags: ["تطوير الواجهات", "بناء الـ APIs", "المصادقة والدفع", "النشر المستمر"],
    },
    {
      title: "أنظمة التصميم",
      art: "system" as const,
      time: "3 إلى 5 أسابيع",
      text: "توكنز ومكوّنات برمجية وتوثيق كامل حتى يواصل فريقك البناء بنفس الجودة بعد انتهاء المرحلة.",
      tags: ["مكتبة Figma", "مكوّنات مبرمجة", "Storybook", "التوثيق"],
    },
  ] satisfies OvsService[],
}

export const AR_WORK_META = {
  kicker: "أعمال مختارة",
  title: "منتجات ساعدنا في نموها.",
  next: "مشروعك القادم؟",
  cta: "ابدأ مشروعاً",
  all: "الكل",
  projectSingular: "مشروع",
  projectPlural: "مشاريع",
  items: [
    {
      client: "ScribeAI",
      mark: "scribe" as const,
      kind: "ملاحظات طبية بالذكاء الاصطناعي",
      title: "ملاحظات تُكتب تلقائياً، لعيادات تكره الأعمال الورقية.",
      metric: "$12M",
      metricLabel: "جولة Series A بعد أربعة أشهر من الإطلاق",
      year: "2026",
      stack: ["Next.js", "TypeScript", "AI SDK", "Design System"],
      mock: "doc" as const,
      tint: ["#cfe3d8", "#86b49a"] as [string, string],
    },
    {
      client: "Salesive",
      mark: "slash" as const,
      kind: "توجيه المبيعات بالذكاء الاصطناعي",
      title: "مساعد ذكي في كل مكالمة مبيعات، بدون صمت محرج.",
      metric: "+212%",
      metricLabel: "نسبة التفعيل بعد تجربة الإعداد الجديدة",
      year: "2026",
      stack: ["React", "TypeScript", "WebSockets", "Tailwind CSS"],
      mock: "chat" as const,
      tint: ["#e9e2cf", "#c9a865"] as [string, string],
    },
    {
      client: "watchup",
      mark: "watch" as const,
      kind: "مراقبة الفرق الميدانية",
      title: "لوحة تحكم هادئة واحدة لألفي فريق عمل عن بُعد.",
      metric: "3.1x",
      metricLabel: "التحول من التجربة المجانية إلى الاشتراك المدفوع",
      year: "2026",
      stack: ["React", "TypeScript", "Postgres", "Design System"],
      mock: "dashboard" as const,
      tint: ["#d4e0ee", "#7d9cc4"] as [string, string],
    },
    {
      client: "Venn",
      mark: "venn" as const,
      kind: "إدارة مالية مشتركة",
      title: "تطبيق مالي مشترك صُمم بوضوح لتسهيل الحياة اليومية.",
      metric: "48k",
      metricLabel: "تسجيل في قائمة الانتظار بأسبوع الإطلاق",
      year: "2026",
      stack: ["Flutter", ".NET", "TypeScript", "Design System"],
      mock: "mobile" as const,
      tint: ["#e6d9e4", "#b48aa8"] as [string, string],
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
      text: "نجلس مع المؤسسين ونحلل احتياجات المستخدمين والبيانات. تخرج برؤية واضحة ونطاق عمل وسعر ثابت.",
    },
    {
      name: "الشتلة",
      when: "الأسابيع 1 إلى 3",
      title: "التصميم",
      text: "الهوية، تدفقات الشاشات والواجهات النهائية في دورات أسبوعية. عمل حقيقي كل جمعة دون مفاجآت متأخرة.",
    },
    {
      name: "الفرع",
      when: "الأسابيع 3 إلى 7",
      title: "البناء",
      text: "يعمل المصممون والمهندسون معاً في نفس المسار. كود إنتاجي من الأسبوع الثالث مع رابط معاينة يومي.",
    },
    {
      name: "القمة",
      when: "الأسبوع 8 وما بعده",
      title: "الإطلاق والنمو",
      text: "نطلق ونقيس ونطوّر. احتفظ بنا كفريقك المدمج أو استلم مستودع كود ونظام تصميم نظيف يحبه مهندسوك.",
    },
  ] satisfies OvsStep[],
}

export const AR_QUOTES_KICKER = "في الظل، مع المؤسسين"

export const AR_QUOTES: OvsQuote[] = [
  {
    quote: "العمل مع كودلي كان أشبه بتوظيف فريق منتجات سينيور بين ليلة وضحاها. انتقلنا من فوضى الملفات إلى منتج حي في سبعة أسابيع.",
    name: "مايا أوكافور",
    role: "المدير التنفيذي، ScribeAI",
    mark: "scribe",
  },
  {
    quote: "قاموا بالتصميم والبرمجة معاً، فلم يضع أي تفصيل أثناء التسليم. تضاعف التفعيل في نفس الشهر الذي أُطلقت فيه تجربة البداية الجديدة.",
    name: "دانيال رييس",
    role: "المؤسس، Salesive",
    mark: "slash",
  },
  {
    quote: "نظام التصميم الذي تركوه لنا هو السبب في أن مهندسينا الثلاثة الجدد ما زالوا يطلقون واجهات متناسقة تماماً مع هويتنا.",
    name: "بريا ناتاراجان",
    role: "المدير التقني، watchup",
    mark: "watch",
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
      outcome: "12M$ جولة A · 7 أسابيع للإطلاق",
      body: "انتقلنا من مسودات Figma متفرقة إلى منصة ملاحظات طبية حية خلال سبعة أسابيع، وأغلقنا جولة Series A بعد أربعة أشهر.",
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
      body: "كل متغير لوني ومنحنى حركة واختصار لوحة مفاتيح في بيئة العمل طابق التصميم من أول إطلاق. حرفية سينيور حقيقية.",
      initials: "NV",
      tone: "amber" as const,
    },
    {
      id: "relayops",
      name: "كينجي ساتو",
      role: "شريك مؤسس",
      company: "RelayOps",
      outcome: "1.8M$ عائد سنوي خلال ربعين",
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
      a: "عادةً خلال أسبوعين. نقبل أربع فرق جديدة فقط في كل ربع سنة، حتى يحصل كل مشروع على خبراء سينيور متفرغين.",
    },
    {
      q: "هل تعملون مع شركات البرمجيات السحابية الناشئة فقط؟",
      a: "معظم مشاريعنا من مرحلة ما قبل التمويل حتى Series B في البرمجيات السحابية والذكاء الاصطناعي. إذا كنت تبني برنامجاً يدفع المستخدمون مقابله فنحن مناسبون تماماً.",
    },
    {
      q: "من يملك الكود والتصميم؟",
      a: "أنت تملكه منذ اليوم الأول. ملفات Figma ومستودعات GitHub والحسابات تعيش داخل مساحتك الخاصة.",
    },
    {
      q: "ما التقنيات التي تستخدمونها؟",
      a: "React و Next.js و Flutter و .NET و TypeScript و Tailwind و Postgres، بالإضافة إلى Figma للتصميم وما يناسب بيئة فريقك.",
    },
    {
      q: "هل يمكنكم العمل جنباً إلى جنب مع فريقنا؟",
      a: "بالتأكيد، ويفضل فريقنا ذلك. غالباً نعمل بجانب مهندسي الشركة ونترك نظام تصميم وتوثيقاً يسهل البناء عليه.",
    },
    {
      q: "ماذا لو احتجنا إلى إيقاف الاشتراك مؤقتاً؟",
      a: "خطة Partner يمكن إيقافها مؤقتاً في أي شهر، وتترحل الأيام المتبقية للاستخدام لمدة تصل إلى ستين يوماً.",
    },
  ] satisfies OvsFaq[],
}

export const AR_BENTO_META = {
  kicker: "منظومة الاستوديو",
  title: (brand: string) => `كيف تبني ${brand} الهوية والكود كنظام واحد`,
  lede: "كل سبرينت يجمع تصميم المنتجات السينيور مع هندسة الإنتاج، فتخرج الألوان والمكوّنات والإطلاق من نفس الحلقة.",
  card1Title: "الوضع النهاري والليلي وأنظمة التصميم",
  card1Desc: (brand: string, list: string) => `بدّل ${brand} بين الوضع الفاتح والداكن وتصفح أنظمة التصميم التي بنيناها لـ ${list}.`,
  card2Title: "النتائج حتى الآن",
  card2Desc: "أربع فرق ناشئة جديدة كل ربع سنة، كل فريق يعمل مع مطورين ومصممين سينيور من اليوم الأول.",
  card3Title: "ملكك من اليوم الأول",
  card3Desc: "مكتبات Figma ومستودعات GitHub ووثائق التصميم تعيش داخل حساباتك الخاصة.",
  card4Title: "ثمانية أسابيع من الاستكشاف إلى الإطلاق",
  card4Desc: "البذرة والشتلة والفرع والقمة — أربع مراحل واضحة من بداية المشروع حتى الإطلاق الحي.",
  card4Cta: "أرسل رسالة للمشروع",
  week0: "الأسبوع 0",
  week8: "الأسبوع 8",
}

export const AR_TEAM_META = {
  kicker: "الفريق",
  title: "خبراء سينيور في فريق مركز. اقلب البطاقة للتعرف علينا.",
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
  brandDesc: "استوديو تصميم وهندسة سينيور يصنع تجارب برمجية سحابية تترك أثراً دائماً.",
  letsConnect: "لنتواصل",
  stayConnected: "ابقَ على تواصل",
  stayDesc: "تابعنا لإطلاقات المنتجات والرؤى التقنية وجرعة من الإلهام.",
  columns: [
    {
      title: "الاستوديو",
      links: [
        { label: "من نحن", href: "/about" },
        { label: "أعمالنا", href: "/work" },
        { label: "الخدمات", href: "#services" },
        { label: "كيف نعمل", href: "#process" },
        { label: "تواصل معنا", href: "#contact" },
      ],
    },
    {
      title: "القدرات",
      links: [
        { label: "الهوية والعلامة", href: "#services" },
        { label: "تصميم المنتجات", href: "#services" },
        { label: "أنظمة التصميم", href: "#services" },
        { label: "هندسة متكاملة", href: "#services" },
      ],
    },
    {
      title: "المجتمع",
      links: [
        { label: "الفريق", href: "#team" },
        { label: "انضم للمسيرة", href: "#crowd" },
        { label: "قصص العملاء", href: "#quotes" },
        { label: "الأسئلة الشائعة", href: "#faq" },
      ],
    },
    {
      title: "قانوني",
      links: [
        { label: "الاستخدام العادل", href: "/terms" },
        { label: "الشروط والأحكام", href: "/terms" },
        { label: "المعالجون الفرعيون", href: "/privacy" },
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
