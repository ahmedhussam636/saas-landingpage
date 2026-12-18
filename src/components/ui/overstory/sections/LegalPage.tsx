import * as React from "react"
import { ArrowLeft, Check, Copy } from "lucide-react"
import { Kicker, Split } from "../marks"
import { useLanguage } from "../i18n"

interface LegalClause {
  id: string
  num: string
  title: string
  summary: string
  paragraphs: string[]
  bullets?: string[]
}

export type LegalMode = "terms" | "privacy" | "fair-use" | "subprocessors"

interface LegalPageProps {
  mode: LegalMode
  uid: string
  brand: string
  email: string
  copied: boolean
  copyEmail: () => void
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
}

function getTermsClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "scope",
      num: "01",
      title: "Scope of studio engagements",
      summary: "Every engagement starts with a written scope, price and start date",
      paragraphs: [
        `These Terms & Conditions govern your access to the ${brand} website and any design, product strategy, or software engineering engagement agreed between you ("Client") and ${brand} Studio ("${brand}", "we", "us").`,
        "Published pricing ranges (typically ~50K–150K+ EGP) are approximate and subject to change based on technical complexity. Every engagement begins with a written Statement of Work specifying finalized deliverables, weekly cadence, pricing, and start dates.",
      ],
      bullets: [
        "Launch Sprints run on a focused three-week scope with pricing finalized in your written Statement of Work.",
        "Product Partner subscriptions operate month-to-month with active requests worked one at a time unless otherwise agreed.",
        "Embedded Team pods follow the dedicated headcount and response commitments stated in your order form.",
      ],
    },
    {
      id: "ip-ownership",
      num: "02",
      title: "Intellectual property & client ownership",
      summary: "Once paid, everything we make for your product belongs to you",
      paragraphs: [
        `From day one, all custom Figma libraries, brand assets, source code, repositories, and technical documentation produced specifically for Client under a paid engagement belong exclusively to Client upon receipt of applicable payment.`,
        `${brand} retains ownership only of pre-existing general utilities, internal scaffolding, open-source packages, and non-confidential studio know-how. Unless you ask us in writing not to, ${brand} may showcase non-confidential launched visuals in our selected work portfolio.`,
      ],
    },
    {
      id: "billing-pause",
      num: "03",
      title: "Billing, pauses & cancellation",
      summary: "Monthly plans can be paused or cancelled before renewal without a fee",
      paragraphs: [
        "Invoices are due according to the schedule in your engagement summary. For Partner plans, billing recurs monthly in advance unless paused or cancelled prior to the next billing cycle.",
        "If you pause a Product Partner subscription mid-cycle, unused billing days remain banked and roll over for up to sixty (60) days so you can resume without losing paid sprint time.",
      ],
      bullets: [
        "Pause or cancel any monthly Partner subscription before renewal without a penalty fee.",
        "Milestone Launch Sprints are billed 50% at kickoff and 50% upon final Figma/code handover based on the agreed SOW.",
      ],
    },
    {
      id: "confidentiality",
      num: "04",
      title: "Confidentiality & mutual NDA",
      summary: "Your roadmap, code and research stay private, on both sides",
      paragraphs: [
        `Both ${brand} and Client agree to protect non-public business plans, product roadmaps, source code, credentials, and user research shared during discovery or active sprints.`,
        "Access to your repositories, analytics, and design workspaces is limited strictly to the senior builders assigned to your pod.",
      ],
    },
    {
      id: "liability",
      num: "05",
      title: "Warranties, fair use & liability",
      summary: "Our liability is capped at the fees you paid in the last three months",
      paragraphs: [
        `${brand} warrants that all custom deliverables are original work created by our crew and free from undisclosed third-party restrictions. Third-party open-source dependencies remain governed by their respective licenses.`,
        `To the maximum extent permitted by applicable law, neither party shall be liable for indirect or consequential damages, and ${brand}'s aggregate liability under any engagement shall not exceed the fees paid by Client during the preceding three (3) months. Questions regarding these terms can always be sent to ${email}.`,
      ],
    },
  ]
}

function getPrivacyClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "collect",
      num: "01",
      title: "Information we collect",
      summary: "Only what you send us when you get in touch",
      paragraphs: [
        `At ${brand}, we keep data collection minimal and transparent. When you reach out to book an intro call or email us at ${email}, we collect the name, work email, company details, and project notes you choose to share.`,
        "We do not sell, rent, or trade founder contact details or client project information with third-party data brokers or ad networks.",
      ],
      bullets: [
        "Contact details submitted voluntarily via email or intro call inquiries.",
        "Basic technical metadata (browser type, viewport size, preferred light/dark mode) processed locally to render the interface smoothly.",
      ],
    },
    {
      id: "cookies",
      num: "02",
      title: "Local storage & cookies",
      summary: "Your theme and crowd-walk choice stay in your browser. No ad trackers",
      paragraphs: [
        `${brand} uses browser localStorage solely to remember lightweight interface preferences—such as whether you joined the interactive community crowd walk, your cookie consent decision, and your preferred light/dark theme.`,
        "You can clear localStorage, adjust consent preferences on our Cookie Policy page, or reset the interactive crowd state at any time directly inside your browser.",
      ],
    },
    {
      id: "usage",
      num: "03",
      title: "How we use your information",
      summary: "To reply, scope and deliver your project, and to send invoices",
      paragraphs: [
        "Information you share with us is used strictly to evaluate project fit, prepare written sprint proposals, communicate during active engagements, and fulfill legal or invoicing obligations.",
      ],
      bullets: [
        "Scheduling intro calls and sending written project estimates within one business day.",
        "Delivering weekly demos, shared Slack/GitHub collaboration, and invoicing.",
        "Maintaining site security, uptime, and accessibility.",
      ],
    },
    {
      id: "subprocessors",
      num: "04",
      title: "Subprocessors & workspace security",
      summary: "Your work lives in your own accounts. Our tools encrypt the rest",
      paragraphs: [
        "During active client work, deliverables live primarily inside your own chosen workspace (such as your GitHub, Figma, Vercel, or cloud database accounts). For studio communication and billing, we rely on vetted enterprise providers with strong encryption in transit and at rest.",
      ],
    },
    {
      id: "rights",
      num: "05",
      title: "Your privacy rights & contact",
      summary: "Email us to see, correct or delete your data at any time",
      paragraphs: [
        "Depending on your jurisdiction (including GDPR in the EU/EEA and UK, and CCPA/CPRA in California), you have the right to request access to, correction of, portability of, or deletion of personal data we hold about you.",
        `To exercise any privacy right or ask a question about how ${brand} handles data, email ${email} and a founder will respond directly.`,
      ],
    },
  ]
}


function getArTermsClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "scope",
      num: "01",
      title: "نطاق التعاون مع الاستوديو",
      summary: "كل مشروع يبدأ بنطاق عمل مكتوب وسعر وموعد بدء واضح",
      paragraphs: [
        `تحكم هذه الشروط والأحكام استخدامك لموقع ${brand} وأي تعاقد في التصميم أو استراتيجية المنتج أو هندسة البرمجيات بينك («العميل») واستوديو ${brand}.`,
        "الأسعار الاسترشادية المعلنة (عادةً ~50–150+ ألف ج.م) هي أسعار تقريبية وقابلة للتغيير وفقاً لحجم المتطلبات، ويتم اعتماد التكلفة النهائية والمخرجات والجدول الزمني في بيان عمل مكتوب قبل بدء التنفيذ.",
      ],
      bullets: [
        "سباقات الإطلاق تعمل بنطاق مركز لثلاثة أسابيع مع اعتماد السعر النهائي في بيان العمل المكتوب.",
        "خطط Product Partner تعمل شهرياً مع معالجة الطلبات النشطة واحداً تلو الآخر ما لم يُتفق على غير ذلك.",
        "فرق Embedded Team تلتزم بعدد الكوادر وأوقات الاستجابة المحددة في أمر العمل.",
      ],
    },
    {
      id: "ip-ownership",
      num: "02",
      title: "الملكية الفكرية وحقوق العميل",
      summary: "بمجرد الدفع، كل ما نبنيه لمنتجك يصبح ملكك بالكامل",
      paragraphs: [
        "من اليوم الأول، جميع مكتبات Figma المخصصة وأصول الهوية والكود المصدري والمستودعات والتوثيق التقني المنتج خصيصاً للعميل يؤول بالكامل للعميل عند سداد المستحقات المتفق عليها.",
        `تحتفظ ${brand} فقط بملكية الأدوات المساعدة العامة السابقة والنماذج الأساسية ومكتبات المصادر المفتوحة، وبعرض نماذج غير سرية ضمن معرض أعمالنا ما لم تطلب منا كتابةً خلاف ذلك.`,
      ],
    },
    {
      id: "billing-pause",
      num: "03",
      title: "الفوترة والإيقاف المؤقت والإلغاء",
      summary: "يمكن إيقاف الخطط الشهرية مؤقتاً أو إلغاؤها قبل التجديد بلا رسوم",
      paragraphs: [
        "تُستحق الفواتير وفق الجدول المتفق عليه في ملخص التعاقد، وتُجدد خطط Partner شهرياً مقدماً ما لم يتم إيقافها أو إلغاؤها قبل الدورة التالية.",
        "عند إيقاف الاشتراك مؤقتاً في منتصف الشهر، تُحفظ الأيام المتبقية كرصيد صالح لمدة تصل إلى 60 يوماً لاستئناف العمل دون خسارة.",
      ],
      bullets: [
        "إيقاف أو إلغاء أي اشتراك شهري قبل موعد التجديد دون أي غرامة.",
        "تُفوتر باقات الإطلاق بنسبة 50% عند البدء و50% عند التسليم النهائي للكود والتصميم وفق بيان العمل المعتمد.",
      ],
    },
    {
      id: "confidentiality",
      num: "04",
      title: "السرية وعدم الإفصاح المتبادل",
      summary: "خارطة طريقك وكودك وأبحاثك تبقى سرية لدى الطرفين",
      paragraphs: [
        `يلتزم كل من ${brand} والعميل بحماية الخطط غير المعلنة وخارطة المنتج والكود المصدري وبيانات الدخول وأبحاث المستخدمين المتبادلة خلال الاستكشاف والتنفيذ.`,
        "يقتصر الوصول إلى مستودعاتك وتحليلاتك ومساحات التصميم حصراً على المهندسين والمصممين المتخصصين المخصصين لفريقك.",
      ],
    },
    {
      id: "liability",
      num: "05",
      title: "الضمانات والاستخدام العادل وحدود المسؤولية",
      summary: "الحد الأقصى للمسؤولية يعادل الرسوم المدفوعة خلال آخر ثلاثة أشهر",
      paragraphs: [
        `تضمن ${brand} أن جميع المخرجات المخصصة عمل أصلي من إنتاج فريقنا وخالٍ من أي قيود غير معلنة، بينما تخضع مكتبات المصدر المفتوح لرخصها الخاصة.`,
        `لا يتحمل أي طرف مسؤولية الأضرار غير المباشرة، ولا تتجاوز المسؤولية الإجمالية لـ ${brand} قيمة الرسوم المدفوعة خلال الأشهر الثلاثة السابقة. لأي استفسار راسلنا عبر ${email}.`,
      ],
    },
  ]
}

function getArPrivacyClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "collect",
      num: "01",
      title: "البيانات التي نجمعها",
      summary: "فقط ما ترسله لنا طواعيةً عند تواصلك معنا",
      paragraphs: [
        `في ${brand} نحافظ على جمع البيانات في أضيق الحدود وبشفافية تامة. عند تواصلك معنا لبدء مشروع أو مراسلتنا على ${email} نجمع فقط الاسم والبريد ومعلومات الشركة وملاحظات المشروع التي تشاركها.`,
        "نحن لا نبيع أو نؤجر أو نشارك بيانات المؤسسين أو تفاصيل مشاريعهم مع أي شبكات إعلانية أو وسطاء بيانات.",
      ],
      bullets: [
        "بيانات التواصل المرسلة طواعيةً عبر نموذج الرسالة أو البريد الإلكتروني.",
        "تفضيلات تقنية خفيفة (اللغة، الوضع النهاري/الليلي، وحجم الشاشة) تُعالج محلياً لعرض الموقع بسلاسة.",
      ],
    },
    {
      id: "cookies",
      num: "02",
      title: "التخزين المحلي وملفات تعريف الارتباط",
      summary: "اختيارك للثيم واللغة والموافقة يُحفظ في متصفحك فقط بدون تتبع إعلاني",
      paragraphs: [
        `تستخدم ${brand} مساحة localStorage في المتصفح فقط لتذكّر التفضيلات الخفيفة مثل لغة الموقع، واختيارك في مسيرة المجتمع التفاعلية، وموافقة ملفات تعريف الارتباط، والوضع الفاتح أو الداكن.`,
        "يمكنك مسح التخزين المحلي أو تعديل اختياراتك من صفحة سياسة الكوكيز في أي وقت من متصفحك.",
      ],
    },
    {
      id: "usage",
      num: "03",
      title: "كيف نستخدم بياناتك",
      summary: "للرد عليك وإعداد نطاق المشروع وتنفيذه وإرسال الفواتير",
      paragraphs: [
        "تُستخدم البيانات التي تشاركها معنا حصراً لتقييم ملاءمة المشروع وإعداد خطة العمل والتواصل خلال مراحل التنفيذ واستيفاء التزامات الفوترة والقانون.",
      ],
      bullets: [
        "إعداد الردود وتقديرات السبرينت المكتوبة خلال يوم عمل واحد.",
        "تقديم العروض الأسبوعية والتعاون عبر Slack و GitHub وإصدار الفواتير.",
        "الحفاظ على أمان الموقع واستقراره وإتاحة الوصول.",
      ],
    },
    {
      id: "subprocessors",
      num: "04",
      title: "المعالجون الفرعيون وأمان مساحة العمل",
      summary: "أعمالك تعيش داخل حساباتك الخاصة وأدواتنا مشفرة بالكامل",
      paragraphs: [
        "خلال العمل النشط، تعيش المخرجات الأساسية داخل حساباتك الخاصة (مثل GitHub و Figma و Vercel). وللتواصل والفوترة نعتمد على مزودين موثوقين بتشفير كامل أثناء النقل والتخزين.",
      ],
    },
    {
      id: "rights",
      num: "05",
      title: "حقوق الخصوصية والتواصل",
      summary: "راسلنا للاطلاع على بياناتك أو تعديلها أو حذفها في أي وقت",
      paragraphs: [
        "يحق لك طلب الاطلاع على أي بيانات شخصية نحتفظ بها عنك أو تصحيحها أو نقلها أو حذفها بالكامل.",
        `لممارسة أي من حقوق الخصوصية أو الاستفسار عن كيفية تعامل ${brand} مع البيانات، راسل ${email} وسيرد عليك أحد المؤسسين مباشرة.`,
      ],
    },
  ]
}

function getFairUseClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "sprint-cadence",
      num: "01",
      title: "Active requests & daily cadence",
      summary: "One focused stream per sprint pod so quality never drops",
      paragraphs: [
        `Our Product Partner and Sprint engagements are designed around sustainable, deep-focus execution. Depending on your selected tier, ${brand} actively advances one or two priority workstreams at a time with daily staging updates and Friday demos.`,
        "You can queue as many upcoming ideas or backlog tickets as you like; as soon as an active deliverable ships or moves to review, we pull the next highest-priority ticket straight into motion.",
      ],
      bullets: [
        "Focused Launch Package: 1 active stream, rapid 2–3 week milestone-based execution.",
        "Design + Engineering Duo: 2 parallel tracks across Figma UI and production code.",
        "Dedicated Full-Stack Team: full web, mobile, and API cadence with shared Slack.",
      ],
    },
    {
      id: "revisions",
      num: "02",
      title: "Reasonable revisions & scope changes",
      summary: "Iterate freely inside your brief—major pivots get re-scoped transparently",
      paragraphs: [
        "Feedback and polish loops within the agreed milestone are always included at no extra cost. If product strategy shifts mid-sprint into an entirely new feature set or architecture, we pause, write an updated sprint estimate together, and proceed only with your sign-off.",
      ],
    },
    {
      id: "acceptable-use",
      num: "03",
      title: "Acceptable site & sandbox use",
      summary: "No automated scraping, abuse of contact forms, or unauthorized copying",
      paragraphs: [
        `When browsing the ${brand} website, testing interactive demos, or submitting briefs through our project inquiry modal, you agree not to send automated spam, probe endpoints for vulnerabilities without written permission, or republish studio illustrations as stock assets.`,
      ],
    },
    {
      id: "fair-questions",
      num: "04",
      title: "Questions & procurement reviews",
      summary: "Need tailored terms? Email us directly anytime",
      paragraphs: [
        `If your team needs custom SLA clauses or procurement clarifications alongside this Fair Use policy, reach out to ${email} and a founder will review it with you directly.`,
      ],
    },
  ]
}

function getArFairUseClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "sprint-cadence",
      num: "01",
      title: "إيقاع العمل والطلبات النشطة",
      summary: "مسار عمل مركّز في كل مرحلة لضمان أعلى جودة تنفيذ",
      paragraphs: [
        `تعتمد باقات العمل في ${brand} على تنفيذ مركز وعالي الجودة. وفق الخطة المختارة، يعمل فريقنا على مسار أو مسارين نشطين في الوقت ذاته مع معاينات يومية وعرض أسبوعي كل جمعة.`,
        "يمكنك إضافة ما تشاء من المهام والأفكار في قائمة الانتظار، وبمجرد تسليم المهمة الحالية ننتقل مباشرة إلى الأولوية التالية دون توقف.",
      ],
      bullets: [
        "حزمة الإطلاق المركّزة: مسار عمل واحد متسارع خلال 2–3 أسابيع.",
        "ثنائي التصميم والهندسة: مساران متوازيان بين واجهات Figma والكود الإنتاجي.",
        "الفريق المتكامل المتفرغ: تطوير ويب وموبايل وواجهات برمجية بتواصل يومي.",
      ],
    },
    {
      id: "revisions",
      num: "02",
      title: "التعديلات وتغيير النطاق",
      summary: "تحسينات حرة ضمن النطاق المتفق عليه، وتقدير واضح لأي توسّع جديد",
      paragraphs: [
        "جميع جولات المراجعة وتحسين التفاصيل ضمن المخرج المتفق عليه مشمولة بالكامل. وإذا تغيّر مسار المنتج جذرياً في منتصف المرحلة، نتفق معك بشفافية على خطة سبرينت محدثة قبل التنفيذ.",
      ],
    },
    {
      id: "acceptable-use",
      num: "03",
      title: "الاستخدام العادل للموقع والنماذج",
      summary: "عدم إساءة استخدام نماذج التواصل أو نسخ الأصول البصرية",
      paragraphs: [
        `عند تصفح موقع ${brand} أو تجربة العروض التفاعلية أو إرسال طلب مشروع، يُمنع إرسال رسائل آلية مزعجة أو محاولة اختبار ثغرات الموقع دون إذن مكتوب أو إعادة بيع الرسوم التوضيحية الخاصة بالاستوديو.`,
      ],
    },
    {
      id: "fair-questions",
      num: "04",
      title: "الاستفسارات والمراجعات التعاقدية",
      summary: "هل تحتاج إلى شروط مستوى خدمة مخصصة؟ تواصل معنا مباشرة",
      paragraphs: [
        `إذا كان فريقك يحتاج إلى بنود مستوى خدمة مخصصة (SLA)، راسلنا عبر ${email} وسيرد عليك أحد المؤسسين مباشرة.`,
      ],
    },
  ]
}

function getSubprocessorsClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "core-philosophy",
      num: "01",
      title: "Client-owned infrastructure first",
      summary: "Your code, designs and production databases stay in your own accounts",
      paragraphs: [
        `${brand} builds directly inside your own GitHub organization, Figma workspace, cloud hosting, and database providers whenever possible. Subprocessors listed here are strictly used for internal studio coordination, staging previews, and billing.`,
      ],
    },
    {
      id: "engineering-design-vendors",
      num: "02",
      title: "Verified design, code & hosting partners",
      summary: "Enterprise encryption in transit and at rest across every tool",
      paragraphs: [
        "When temporary studio workspaces or staging previews are needed prior to handover, we rely exclusively on vetted SaaS infrastructure providers:",
      ],
      bullets: [
        "GitHub (Microsoft) — Source code repositories & CI/CD workflows (USA / Global EU-SCCs).",
        "Vercel — Edge staging previews and frontend web deployment (Global Edge Network).",
        "Figma — Collaborative UI design systems, prototypes & asset inspection (USA).",
        "Google Workspace — Founder email correspondence and scheduled calls (Global).",
        "Stripe — Encrypted invoice processing and recurring partner billing (Global).",
      ],
    },
    {
      id: "vendor-changes",
      num: "03",
      title: "Notifications & custom security agreements",
      summary: "Request a signed DPA or restrict tools for your workspace anytime",
      paragraphs: [
        `If your compliance team requires zero external staging previews or a dedicated regional cloud setup, we adapt immediately at kickoff. Write to ${email} for our latest compliance summary or DPA signature.`,
      ],
    },
  ]
}

function getArSubprocessorsClauses(brand: string, email: string): LegalClause[] {
  return [
    {
      id: "core-philosophy",
      num: "01",
      title: "البنية التحتية المملوكة للعميل أولاً",
      summary: "كودك وتصميماتك وقواعد بياناتك تعيش داخل حساباتك الخاصة",
      paragraphs: [
        `يعمل فريق ${brand} مباشرة داخل حساباتك في GitHub و Figma والاستضافة السحابية كلما أمكن ذلك. تُستخدم الأدوات المدرجة أدناه فقط للتنسيق الداخلي ومعاينات التشغيل المؤقتة والفوترة.`,
      ],
    },
    {
      id: "engineering-design-vendors",
      num: "02",
      title: "شركاء الهندسة والتصميم والاستضافة المعتمدون",
      summary: "تشفير كامل أثناء النقل والتخزين عبر جميع الأدوات",
      paragraphs: [
        "عند الحاجة لبيئات معاينة أو تواصل مؤقتة قبل التسليم الكامل، نعتمد حصراً على مزودي خدمات موثوقين:",
      ],
      bullets: [
        "GitHub — إدارة الشيفرة البرمجية ومسارات النشر التلقائي (CI/CD).",
        "Vercel — استضافة معاينات الواجهات الأمامية وبيئات الاختبار.",
        "Figma — تصميم واجهات المستخدم وأنظمة التصميم التفاعلية.",
        "Google Workspace — المراسلات الرسمية وجدولة مكالمات المؤسسين.",
        "Stripe — معالجة الفواتير والمدفوعات المشفرة بأمان عالٍ.",
      ],
    },
    {
      id: "vendor-changes",
      num: "03",
      title: "اتفاقيات الخصوصية وتخصيص بيئة العمل",
      summary: "اطلب اتفاقية معالجة بيانات (DPA) أو تقييد أدوات معينة في أي وقت",
      paragraphs: [
        `إذا كانت سياسة الأمان في شركتك تتطلب استضافة إقليمية محددة أو العمل حصراً عبر بيئتكم المغلقة، نلتزم بذلك منذ اليوم الأول. راسلنا على ${email} لأي طلبات امتثال.`,
      ],
    },
  ]
}

export function LegalPage({
  mode,
  uid,
  brand,
  email,
  copied,
  copyEmail,
  go,
  book,
}: LegalPageProps) {
  const { isAr } = useLanguage()
  const clauses = React.useMemo(() => {
    if (mode === "terms") return isAr ? getArTermsClauses(brand, email) : getTermsClauses(brand, email)
    if (mode === "fair-use") return isAr ? getArFairUseClauses(brand, email) : getFairUseClauses(brand, email)
    if (mode === "subprocessors") return isAr ? getArSubprocessorsClauses(brand, email) : getSubprocessorsClauses(brand, email)
    return isAr ? getArPrivacyClauses(brand, email) : getPrivacyClauses(brand, email)
  }, [mode, brand, email, isAr])

  const [active, setActive] = React.useState(clauses[0]?.id ?? "")

  // Mark the clause currently in the reading zone as the active entry in the contents list.
  React.useEffect(() => {
    setActive(clauses[0]?.id ?? "")
    if (typeof IntersectionObserver === "undefined") return
    const els = clauses
      .map((c) => document.getElementById(uid + "-" + c.id))
      .filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.slice(uid.length + 1))
      },
      { rootMargin: "-120px 0px -55% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [clauses, uid])

  const jumpTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(uid + "-" + id)
    if (!el) return
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    setActive(id)
  }

  const kickerText = isAr
    ? mode === "terms"
      ? "التعاقدات واستخدام الموقع"
      : mode === "fair-use"
        ? "إيقاع العمل والاستخدام العادل"
        : mode === "subprocessors"
          ? "البنية التحتية وشركاء البيانات"
          : "البيانات والتخزين المحلي"
    : mode === "terms"
      ? "Engagements and site use"
      : mode === "fair-use"
        ? "Sprint cadence and acceptable use"
        : mode === "subprocessors"
          ? "Infrastructure & vetted vendors"
          : "Data and browser storage"

  const headingText = isAr
    ? mode === "terms"
      ? "الشروط والأحكام"
      : mode === "fair-use"
        ? "سياسة الاستخدام العادل"
        : mode === "subprocessors"
          ? "المعالجون الفرعيون وأمان الأدوات"
          : "ما الذي نجمعه ولماذا وكيف تزيله"
    : mode === "terms"
      ? "Terms and conditions"
      : mode === "fair-use"
        ? "Fair use policy"
        : mode === "subprocessors"
          ? "Subprocessors & infrastructure"
          : "What we collect, why, and how to remove it"

  return (
    <>
      {/* ---------------------------------------------------------- header */}
      <section
        className="ovs-sec ovs-manifesto"
        style={{
          paddingTop: "clamp(120px, 14vw, 168px)",
          paddingBottom: "clamp(48px, 6vw, 80px)",
        }}
        data-sec={mode}
        aria-labelledby={uid + "-legal-h"}
      >
        <div className="ovs-wrap">
          <div className="ovs-page-top">
            <a href="/" onClick={go("/")} className="ovs-back">
              <ArrowLeft className="rtl:rotate-180" aria-hidden="true" strokeWidth={1.5} />
              <span>{isAr ? "الرئيسية" : "Home"}</span>
            </a>

            <nav className="ovs-legal-switch" aria-label={isAr ? "الوثائق القانونية" : "Legal documents"}>
              <a
                href="#/terms"
                onClick={go("/terms")}
                aria-current={mode === "terms" ? "page" : undefined}
              >
                {isAr ? "الشروط" : "Terms"}
              </a>
              <a
                href="#/fair-use"
                onClick={go("/fair-use")}
                aria-current={mode === "fair-use" ? "page" : undefined}
              >
                {isAr ? "الاستخدام العادل" : "Fair Use"}
              </a>
              <a
                href="#/privacy"
                onClick={go("/privacy")}
                aria-current={mode === "privacy" ? "page" : undefined}
              >
                {isAr ? "الخصوصية" : "Privacy"}
              </a>
              <a
                href="#/subprocessors"
                onClick={go("/subprocessors")}
                aria-current={mode === "subprocessors" ? "page" : undefined}
              >
                {isAr ? "المعالجون" : "Subprocessors"}
              </a>
              <a
                href="#/cookie-policy"
                onClick={go("/cookie-policy")}
              >
                {isAr ? "الكوكيز" : "Cookies"}
              </a>
            </nav>
          </div>

          <Kicker n={isAr ? "قانوني" : "Legal"} text={kickerText} />
          <span id={uid + "-legal-h"}>
            <Split text={headingText} className="ovs-h2 ovs-h2-wide" />
          </span>

          <p className="ovs-legal-meta" data-rv>
            {isAr
              ? `سارية اعتباراً من 27 نوفمبر 2026. استوديو ${brand}، مصر.`
              : `In effect from November 27, 2026. ${brand} Studio, Egypt.`}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------- body */}
      <section
        className="ovs-sec"
        style={{ paddingTop: "clamp(40px, 5vw, 80px)" }}
        aria-label={
          isAr
            ? mode === "terms"
              ? "أقسام الشروط"
              : "أقسام الخصوصية"
            : mode === "terms"
              ? "Terms sections"
              : "Privacy sections"
        }
      >
        <div className="ovs-wrap">
          <div className="ovs-legal-grid">
            <nav className="ovs-legal-toc" aria-label={isAr ? "في هذه الصفحة" : "On this page"}>
              <p className="ovs-legal-toc-h">{isAr ? "في هذه الصفحة" : "On this page"}</p>
              <ol>
                {clauses.map((c) => (
                  <li key={c.id}>
                    <a
                      href={"#" + uid + "-" + c.id}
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
                  id={uid + "-" + c.id}
                  className="ovs-clause"
                  aria-labelledby={uid + "-" + c.id + "-h"}
                >
                  <h2 id={uid + "-" + c.id + "-h"}>
                    <span>{c.num}</span>
                    {c.title}
                  </h2>
                  <div className="ovs-short">
                    <small>{isAr ? "باختصار" : "In short"}</small>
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

              <div className="ovs-legal-contact">
                <h2>
                  {isAr
                    ? mode === "terms"
                      ? "أسئلة حول هذه الشروط؟"
                      : "أسئلة حول بياناتك؟"
                    : mode === "terms"
                      ? "Questions about these terms"
                      : "Questions about your data"}
                </h2>
                <p>
                  {isAr
                    ? `راسلنا على ${email} وسيرد عليك أحد المؤسسين. يمكننا أيضاً توقيع اتفاقية MSA أو DPA مخصصة لفريق المشتريات لديك.`
                    : `Write to ${email} and a founder will answer. We can also sign a custom MSA or DPA for your procurement team.`}
                </p>
                <div className="ovs-legal-contact-a">
                  <button
                    type="button"
                    className="ovs-btn ovs-btn-dark"
                    onClick={book("legal-" + mode)}
                  >
                    {isAr ? "أرسل رسالة" : "Send a message"}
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
                    <span>
                      {copied
                        ? isAr
                          ? "تم نسخ البريد"
                          : "Email copied"
                        : isAr
                          ? "نسخ البريد"
                          : "Copy email"}
                    </span>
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
