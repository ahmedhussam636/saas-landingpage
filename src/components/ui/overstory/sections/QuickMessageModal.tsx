import * as React from "react"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Layers,
  Mail,
  MessageCircle,
  Send,
  X,
} from "lucide-react"
import { Modal, ModalBody, ModalContent } from "@/components/ui/animated-modal"
import { isEmail } from "../canopy"
import { useLanguage } from "../i18n"

export interface QuickMessageModalProps {
  open: boolean
  triggerFrom: string | null
  brand: string
  email: string
  still: boolean
  onClose: () => void
  onSwitchToProject?: () => void
}

interface TopicOption {
  id: string
  label: string
}

const TOPICS_EN: TopicOption[] = [
  { id: "question", label: "General question" },
  { id: "pricing", label: "Pricing & availability" },
  { id: "consult", label: "Quick advice" },
  { id: "partner", label: "Partnership" },
]

const TOPICS_AR: TopicOption[] = [
  { id: "question", label: "سؤال عام" },
  { id: "pricing", label: "الأسعار والتفرغ" },
  { id: "consult", label: "استشارة سريعة" },
  { id: "partner", label: "شراكة وتعاون" },
]

const CREW_AVATARS = [
  { name: "Ebrahim Khaled", src: "/team/ebrahim-khaled.webp" },
  { name: "Ahmed Hussam", src: "/team/ahmed-hussam-home.webp" },
  { name: "Mahmoud Waleed", src: "/team/mahmoud-waleed-home.webp" },
  { name: "Omar Abd El Raouf", src: "/team/omar-abd-el-raouf.webp" },
  { name: "Mahmoud Elshafiy", src: "/team/mahmoud-elshafiy.webp" },
]

function getInitialTopic(from: string | null): string {
  if (!from) return "question"
  if (from === "faq") return "pricing"
  if (from === "showcase" || from === "bento") return "consult"
  if (from.startsWith("legal-")) return "question"
  return "question"
}

function getHeaderCopy(from: string | null, isAr: boolean): { kicker: string; title: string; subtitle: string } {
  if (from === "faq") {
    return isAr
      ? {
          kicker: "اسأل الفريق مباشرة",
          title: "هل لديك سؤال لم يرد هنا؟",
          subtitle: "اكتب سؤالك وسيرد عليك أحد المؤسسين بإجابة واضحة ومباشرة.",
        }
      : {
          kicker: "Ask us directly",
          title: "Got a specific question?",
          subtitle: "Send it straight to the founders—no long forms to wade through.",
        }
  }
  if (from?.startsWith("legal-")) {
    return isAr
      ? {
          kicker: "استفسار قانوني وتعاقدي",
          title: "أسئلة حول الشروط أو الخصوصية؟",
          subtitle: "راسلنا لأي تفاصيل إضافية حول اتفاقيات السرية أو الفوترة أو الخصوصية.",
        }
      : {
          kicker: "Legal & procurement",
          title: "Questions on terms or privacy?",
          subtitle: "Write to us directly for custom MSA/DPA requests or policy details.",
        }
  }
  return isAr
    ? {
        kicker: "رسالة سريعة ومباشرة",
        title: "راسل فريق كودلي مباشرة.",
        subtitle: "بلا خطوات طويلة—فقط اسمك وبريدك ورسالتك، وسنتواصل معك خلال ساعات.",
      }
    : {
        kicker: "Direct founder note",
        title: "Drop us a quick message.",
        subtitle: "Skip the long brief—share your question and a founder replies shortly.",
      }
}

export function QuickMessageModal({
  open,
  triggerFrom,
  brand,
  email,
  still,
  onClose,
  onSwitchToProject,
}: QuickMessageModalProps) {
  const { isAr } = useLanguage()
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const dialogRef = React.useRef<HTMLDivElement | null>(null)
  const onCloseRef = React.useRef(onClose)
  onCloseRef.current = onClose

  const topics = isAr ? TOPICS_AR : TOPICS_EN
  const copy = React.useMemo(() => getHeaderCopy(triggerFrom, isAr), [triggerFrom, isAr])

  const [topic, setTopic] = React.useState<string>(() => getInitialTopic(triggerFrom))
  const [name, setName] = React.useState("")
  const [senderEmail, setSenderEmail] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; message?: string }>({})
  const [sending, setSending] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const [copiedEmail, setCopiedEmail] = React.useState(false)
  const [copiedNote, setCopiedNote] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    setSent(false)
    setErrors({})
    setTopic(getInitialTopic(triggerFrom))
  }, [open, triggerFrom])

  const activeTopicLabel = React.useMemo(
    () => topics.find((t) => t.id === topic)?.label || topics[0].label,
    [topic, topics],
  )

  const mailtoHref = React.useMemo(() => {
    const subject = encodeURIComponent(
      isAr
        ? `[${brand}] ${activeTopicLabel} — ${name.trim() || "رسالة جديدة"}`
        : `[${brand}] ${activeTopicLabel} — ${name.trim() || "Quick note"}`,
    )
    const body = encodeURIComponent(
      [
        `${isAr ? "الاسم" : "Name"}: ${name.trim() || "—"}`,
        `${isAr ? "البريد" : "Email"}: ${senderEmail.trim() || "—"}`,
        `${isAr ? "الموضوع" : "Topic"}: ${activeTopicLabel}`,
        "",
        message.trim(),
      ].join("\n"),
    )
    return `mailto:${email}?subject=${subject}&body=${body}`
  }, [activeTopicLabel, brand, email, isAr, message, name, senderEmail])

  const handleCopyStudioEmail = async () => {
    try {
      await navigator.clipboard?.writeText(email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleCopyMessage = async () => {
    const text = `${activeTopicLabel}\n${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
    try {
      await navigator.clipboard?.writeText(text)
      setCopiedNote(true)
      window.setTimeout(() => setCopiedNote(false), 2000)
    } catch {
      setCopiedNote(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: typeof errors = {}
    if (!name.trim()) {
      nextErrors.name = isAr ? "يرجى كتابة اسمك." : "Please share your name."
    }
    if (!isEmail(senderEmail)) {
      nextErrors.email = isAr ? "أدخل بريداً إلكترونياً صحيحاً." : "Enter a valid email address."
    }
    if (message.trim().length < 5) {
      nextErrors.message = isAr ? "اكتب رسالتك باختصار لنتمكن من مساعدتك." : "Please write a quick message."
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSending(true)
    await new Promise((r) => window.setTimeout(r, 420))
    setSending(false)
    setSent(true)
  }

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        if (!next) onCloseRef.current()
      }}
    >
      <ModalBody
        dialogRef={dialogRef}
        still={still}
        hideClose
        aria-labelledby={uid + "-quick-title"}
        className="w-full max-w-[940px]"
      >
        <ModalContent>
          {/* Header bar with secure X close placement */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--ovs-line)] bg-[var(--ovs-card)] px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="truncate text-[14.5px] font-semibold text-[var(--ovs-ink)]">
                {brand}
              </span>
              <span className="text-[var(--ovs-ink2)]/50" aria-hidden="true">
                /
              </span>
              <span className="truncate text-[13.5px] text-[var(--ovs-ink2)]">
                {sent
                  ? isAr
                    ? "تم استلام رسالتك"
                    : "Message logged"
                  : isAr
                    ? "رسالة مباشرة · نرد خلال ساعات"
                    : "Direct message · Replies within hours"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onCloseRef.current()}
              aria-label={isAr ? "إغلاق النافذة" : "Close modal"}
              className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] transition-colors duration-150 hover:border-transparent hover:bg-[var(--ovs-ink)] hover:text-[var(--ovs-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)]"
            >
              <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch flex-1 min-h-0 lg:min-h-[560px]">
            {/* Left Column: Fast Message Form OR Confirmation */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col">
              {sent ? (
                <motion.div
                  initial={still ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="flex flex-1 flex-col justify-between gap-4"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                      <span>{isAr ? "وصلتنا رسالتك" : "Note logged"}</span>
                    </div>

                    <h2
                      id={uid + "-quick-title"}
                      className={`mt-1.5 text-[clamp(20px,2.2vw,25px)] font-medium leading-[1.16] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.03em]"}`}
                    >
                      {isAr
                        ? `شكراً لتواصلك يا ${name.trim().split(" ")[0]}.`
                        : `Thanks, ${name.trim().split(" ")[0]}. We got it.`}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ovs-ink2)]">
                      {isAr ? (
                        <>
                          سيرد عليك أحد مؤسسي {brand} مباشرة على{" "}
                          <span className="font-medium text-[var(--ovs-ink)]">{senderEmail.trim()}</span>{" "}
                          قريباً. يمكنك أيضاً إرسال نسخة فورية من تطبيق البريد لديك.
                        </>
                      ) : (
                        <>
                          A founder at {brand} will write back to{" "}
                          <span className="font-medium text-[var(--ovs-ink)]">{senderEmail.trim()}</span>{" "}
                          shortly. You can also send this straight from your email app now.
                        </>
                      )}
                    </p>

                    <div className="mt-4 rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--ovs-ink2)]">
                        <span className="font-medium text-[var(--ovs-ink)]">{activeTopicLabel}</span>
                        <span>{senderEmail.trim()}</span>
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-[var(--ovs-ink)] whitespace-pre-wrap">
                        {message.trim()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[var(--ovs-ink)] px-4.5 text-[13px] font-semibold text-[var(--ovs-paper)] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? "فتح في تطبيق البريد" : "Open in email app"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-4 text-[13px] font-medium text-[var(--ovs-ink)] transition-colors hover:border-[var(--ovs-ink)]"
                    >
                      {copiedNote ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>
                        {copiedNote
                          ? isAr
                            ? "تم النسخ"
                            : "Copied"
                          : isAr
                            ? "نسخ الرسالة"
                            : "Copy note"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false)
                        setMessage("")
                      }}
                      className="ms-auto text-[12.5px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] px-2 py-1 transition-colors"
                    >
                      {isAr ? "رسالة أخرى" : "Send another"}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-1 flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <div>
                      <p className="text-[13px] font-medium text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
                        {copy.kicker}
                      </p>
                      <h2
                        id={uid + "-quick-title"}
                        className={`mt-1 text-[clamp(22px,2.4vw,28px)] font-medium leading-[1.2] text-[var(--ovs-ink)] ${isAr ? "" : "tracking-[-0.025em]"}`}
                      >
                        {copy.title}
                      </h2>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ovs-ink2)]">
                        {copy.subtitle}
                      </p>
                    </div>

                    {/* Quick Topic Segmented Options */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[12.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "موضوع الرسالة" : "What is this about?"}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {topics.map((t) => {
                          const active = topic === t.id
                          return (
                            <button
                              key={t.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setTopic(t.id)}
                              className={[
                                "inline-flex min-h-[38px] items-center rounded-[10px] border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                                active
                                  ? "border-transparent bg-[var(--ovs-ink)] text-[var(--ovs-paper)]"
                                  : "border-[var(--ovs-line)] bg-[var(--ovs-card2)] text-[var(--ovs-ink)] hover:border-[var(--ovs-ink2)]/60",
                              ].join(" ")}
                            >
                              {t.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor={uid + "-q-name"} className="text-[12.5px] font-medium text-[var(--ovs-ink)]">
                          {isAr ? "اسمك" : "Your name"} <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id={uid + "-q-name"}
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                          }}
                          placeholder={isAr ? "أحمد حسام" : "Maya Okafor"}
                          className="h-11 w-full rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 text-[14px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                        />
                        {errors.name ? (
                          <p className="text-[11.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor={uid + "-q-email"} className="text-[12.5px] font-medium text-[var(--ovs-ink)]">
                          {isAr ? "بريدك الإلكتروني" : "Email address"} <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id={uid + "-q-email"}
                          type="email"
                          required
                          autoComplete="email"
                          value={senderEmail}
                          onChange={(e) => {
                            setSenderEmail(e.target.value)
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                          }}
                          placeholder={isAr ? "name@company.com" : "maya@company.com"}
                          className="h-11 w-full rounded-[10px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 text-[14px] text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                        />
                        {errors.email ? (
                          <p className="text-[11.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={uid + "-q-msg"} className="text-[12.5px] font-medium text-[var(--ovs-ink)]">
                        {isAr ? "رسالتك" : "Your message"} <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id={uid + "-q-msg"}
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value)
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                        }}
                        placeholder={
                          isAr
                            ? "اكتب سؤالك أو رسالتك هنا وسنرد عليك مباشرة..."
                            : "Ask anything about our sprints, pricing, timeline, or availability..."
                        }
                        className="min-h-[128px] w-full resize-none rounded-[12px] border border-[var(--ovs-line)] bg-[var(--ovs-card2)] px-3.5 py-3 text-[14px] leading-relaxed text-[var(--ovs-ink)] placeholder:text-[var(--ovs-ink2)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ovs-accent)] dark:focus-visible:outline-[var(--ovs-soft)]"
                      />
                      {errors.message ? (
                        <p className="text-[11.5px] text-red-600 dark:text-[#f3a98f]" role="alert">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Submit Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--ovs-ink)] px-6 text-[14px] font-semibold text-[var(--ovs-paper)] transition-all duration-150 hover:opacity-90 disabled:opacity-60 disabled:cursor-progress"
                    >
                      <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      <span>
                        {sending
                          ? isAr
                            ? "جارٍ الإرسال..."
                            : "Sending..."
                          : isAr
                            ? "أرسل الرسالة"
                            : "Send message"}
                      </span>
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ovs-ink2)] hover:text-[var(--ovs-ink)] transition-colors"
                    >
                      <span>{isAr ? "أو عبر تطبيق البريد" : "Or open email app"}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Crew Presence & Primary Project Request Switcher */}
            <div className="lg:col-span-5 bg-[var(--ovs-forest)] text-[#edf1e6] p-6 sm:p-8 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-s border-white/10 lg:overflow-hidden">
              <div className="flex flex-col gap-5">
                {/* Overlapping Real Team Avatars */}
                <div>
                  <div className="flex items-center -space-x-2.5 rtl:space-x-reverse">
                    {CREW_AVATARS.map((member) => (
                      <img
                        key={member.name}
                        src={member.src}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-[var(--ovs-forest)] bg-[#19281c]"
                      />
                    ))}
                  </div>
                  <h3 className={`mt-3.5 text-[19px] font-medium leading-snug text-[#edf1e6] ${isAr ? "" : "tracking-[-0.015em]"}`}>
                    {isAr
                      ? "تتحدث مباشرة مع فريقنا"
                      : "Replies straight from our crew."}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/76">
                    {isAr
                      ? "بدون روبوتات. رسالتك تصل مباشرة إلى المؤسسين وقادة التنفيذ."
                      : "No chatbots or sales scripts—direct answers from our designers and engineers."}
                  </p>
                </div>

                {/* Response Guarantees */}
                <ul className="flex flex-col gap-2.5 border-y border-white/12 py-4 text-[13.5px] text-white/88">
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[var(--ovs-soft,#c4dc52)]" aria-hidden="true" />
                    <span>{isAr ? "متوسط الرد أقل من 4 ساعات" : "Median reply under 4 hours"}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[var(--ovs-soft,#c4dc52)]" aria-hidden="true" />
                    <span>{isAr ? "استشارة أولية صريحة وبدون التزام" : "Candid feedback, zero obligation"}</span>
                  </li>
                </ul>

                {/* Direct Copy Studio Email Card */}
                <div className="flex items-center justify-between gap-2.5 rounded-[12px] border border-white/14 bg-white/[0.06] px-4 py-3">
                  <div className="min-w-0">
                    <div className="text-[11.5px] text-white/60">
                      {isAr ? "البريد المباشر" : "Direct email"}
                    </div>
                    <div className="truncate text-[13.5px] font-medium text-[#edf1e6]">{email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyStudioEmail}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[8px] border border-white/22 px-3 text-[12px] font-medium text-[#edf1e6] hover:bg-white/10 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--ovs-soft,#c4dc52)]" />
                        <span>{isAr ? "تم النسخ" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{isAr ? "نسخ" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Seamless Switcher to Full Project Scope / Service Request Modal */}
              {onSwitchToProject ? (
                <button
                  type="button"
                  onClick={() => {
                    onCloseRef.current()
                    onSwitchToProject()
                  }}
                  className="group flex items-center justify-between gap-3 rounded-[14px] border border-[rgba(196,220,82,0.3)] bg-[rgba(196,220,82,0.09)] px-4 py-3.5 text-start transition-colors hover:bg-[rgba(196,220,82,0.16)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ovs-soft,#c4dc52)]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? "تحتاج طلب خدمة أو مشروع؟" : "Need to request a service?"}</span>
                    </div>
                    <div className="mt-0.5 text-[14px] font-medium text-[#edf1e6]">
                      {isAr ? "افتح نموذج طلب الخدمة الرئيسي" : "Open main Project Request"}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ovs-soft,#c4dc52)] transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </ModalContent>
      </ModalBody>
    </Modal>
  )
}
