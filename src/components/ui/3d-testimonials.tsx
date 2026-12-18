"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
  body: string;
  initials: string;
  tone: "sage" | "amber" | "slate" | "berry";
  dir?: "ltr" | "rtl";
}

export const SAAS_FOUNDER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "scribeai",
    name: "Maya Okafor",
    role: "CEO",
    company: "ScribeAI",
    outcome: "~145K EGP sprint · 7 wks to v1",
    body: "We went from scattered Figma drafts to a live clinical note platform in seven weeks, setting up our next growth milestone right after launch.",
    initials: "MO",
    tone: "sage",
    dir: "ltr",
  },
  {
    id: "sanad-ar",
    name: "سارة المنصوري",
    role: "مؤسِّسة مشاركة",
    company: "منصة سند",
    outcome: "3.2x تحويل من التجربة إلى اشتراك",
    body: "أعاد فريق كودلي بناء تجربة التسجيل والواجهة الرئيسية بالكامل خلال ستة أسابيع فقط، ولاحظنا قفزة فورية في تفاعل المستخدمين الجدد.",
    initials: "سم",
    tone: "amber",
    dir: "rtl",
  },
  {
    id: "salesive",
    name: "Daniel Reyes",
    role: "Founder",
    company: "Salesive",
    outcome: "+212% activation in 30 days",
    body: "Codly redesigned our live call onboarding and shipped the React frontend in the same sprint. Activation more than doubled in month one.",
    initials: "DR",
    tone: "amber",
    dir: "ltr",
  },
  {
    id: "watchup",
    name: "Priya Natarajan",
    role: "CTO",
    company: "watchup",
    outcome: "3.1x trial-to-paid conversion",
    body: "Their design system and TypeScript component library let our three newly hired engineers ship features twice as fast without UI drift.",
    initials: "PN",
    tone: "slate",
    dir: "ltr",
  },
  {
    id: "madarek-ar",
    name: "كريم العطار",
    role: "الرئيس التنفيذي",
    company: "مدارك للتقنية",
    outcome: "إطلاق كامل في 5 أسابيع · نطاق ~115 ألف ج.م",
    body: "العمل مع المصممين والمطورين في مسار واحد وفّر علينا شهوراً من المراجعات، واستلمنا منتجاً جاهزاً للنمو منذ الأسبوع الخامس.",
    initials: "كع",
    tone: "sage",
    dir: "rtl",
  },
  {
    id: "venn",
    name: "Tariq Mansour",
    role: "Co-founder",
    company: "Venn",
    outcome: "48k waitlist in launch week",
    body: "Having mobile Flutter, .NET backend, and UI design under one roof eliminated handoff delays before our public launch.",
    initials: "TM",
    tone: "berry",
    dir: "ltr",
  },
  {
    id: "kestrel",
    name: "Hannah Lindqvist",
    role: "VP Product",
    company: "Kestrel Cloud",
    outcome: "6 wks from brief to production",
    body: "Instead of a bloated discovery phase, we got working staging links every afternoon and shipped our billing revamp six weeks ahead of roadmap.",
    initials: "HL",
    tone: "sage",
    dir: "ltr",
  },
  {
    id: "nawaa-ar",
    name: "يوسف الشهاوي",
    role: "مدير المنتج",
    company: "نواة باي",
    outcome: "-58% وقت الإعداد للعملاء الجدد",
    body: "لوحة التحكم الجديدة ونظام التصميم قلّصا وقت تفعيل الحسابات للشركات بشكل واضح، وكل شاشة طابقت التصميم من أول إطلاق.",
    initials: "يش",
    tone: "slate",
    dir: "rtl",
  },
  {
    id: "promptgrid",
    name: "Nadia Vance",
    role: "Head of Design",
    company: "PromptGrid",
    outcome: "Zero handoff tax across 90 screens",
    body: "Every token, motion curve, and keyboard shortcut in our AI workbench matched Figma on the first deploy. Truly senior craft.",
    initials: "NV",
    tone: "amber",
    dir: "ltr",
  },
  {
    id: "relayops",
    name: "Kenji Sato",
    role: "Co-founder",
    company: "RelayOps",
    outcome: "3.4x ARR growth within two quarters",
    body: "Codly turned an internal DevTool CLI into a crisp browser workspace that enterprise buyers trusted on the very first demo call.",
    initials: "KS",
    tone: "berry",
    dir: "ltr",
  },
];

const TONE_BG: Record<TestimonialItem["tone"], string> = {
  sage: "bg-[color-mix(in_oklab,var(--ovs-soft)_42%,var(--ovs-card))] text-[var(--ovs-ink)]",
  amber: "bg-[#eadcb8] text-[#1a160c] dark:bg-[#3a301a] dark:text-[#f3e7c9]",
  slate: "bg-[#d4e2ee] text-[#0f1b28] dark:bg-[#19283a] dark:text-[#dce9f5]",
  berry: "bg-[#e7d6e4] text-[#22121f] dark:bg-[#331e30] dark:text-[#f0deec]",
};

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const cardDir = item.dir ?? "ltr";
  return (
    <Card
      dir={cardDir}
      lang={cardDir === "rtl" ? "ar" : "en"}
      className={cn(
        "w-full gap-3 rounded-2xl border-[var(--ovs-line)] bg-[var(--ovs-card)] p-4 shadow-[0_12px_30px_-20px_rgba(10,20,8,0.22)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-64 md:w-72",
      )}
    >
      <CardContent className="flex flex-col gap-3 p-0">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold tracking-tight",
              TONE_BG[item.tone],
            )}
          >
            {item.initials}
          </div>
          <div className="min-w-0 flex flex-col">
            <figcaption className="truncate text-sm font-semibold tracking-[-0.015em] text-[var(--ovs-ink)]">
              {item.name}
            </figcaption>
            <p className="truncate text-xs text-[var(--ovs-ink2)]">
              {item.role} · {item.company}
            </p>
          </div>
        </div>

        <blockquote className="text-[13.5px] leading-[1.55] text-[var(--ovs-ink)]">
          “{item.body}”
        </blockquote>

        <p className="border-t border-[var(--ovs-line)] pt-2.5 text-[12px] font-medium tabular-nums text-[var(--ovs-accent)] dark:text-[var(--ovs-soft)]">
          {item.outcome}
        </p>
      </CardContent>
    </Card>
  );
}

export interface Testimonials3DProps {
  items?: TestimonialItem[];
  paused?: boolean;
  still?: boolean;
  className?: string;
}

export function Testimonials3D({
  items = SAAS_FOUNDER_TESTIMONIALS,
  paused = false,
  still = false,
  className,
}: Testimonials3DProps) {
  const firstCol = items;
  const secondCol = React.useMemo(
    () => [...items.slice(2), ...items.slice(0, 2)],
    [items],
  );
  const thirdCol = React.useMemo(
    () => [...items.slice(4), ...items.slice(0, 4)],
    [items],
  );
  const fourthCol = React.useMemo(
    () => [...items.slice(6), ...items.slice(0, 6)],
    [items],
  );
  const fifthCol = React.useMemo(
    () => [...items.slice(1), ...items.slice(0, 1)],
    [items],
  );

  if (still) {
    return (
      <div
        className={cn(
          "mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12",
          className,
        )}
      >
        {items.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div
      dir="ltr"
      className={cn(
        "relative flex h-[440px] w-full flex-row items-center justify-center gap-4 overflow-hidden border-y border-[var(--ovs-line)] bg-[var(--ovs-card2)] [perspective:380px] sm:h-[490px]",
        className,
      )}
    >
      <div
        className="flex flex-row items-center gap-4"
        style={{
          transform:
            "translateX(-24px) translateY(0px) translateZ(-90px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
        }}
      >
        <Marquee
          vertical
          pauseOnHover
          paused={paused}
          repeat={3}
          className="[--duration:34s]"
        >
          {firstCol.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>

        <Marquee
          vertical
          reverse
          pauseOnHover
          paused={paused}
          repeat={3}
          className="[--duration:38s]"
        >
          {secondCol.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>

        <Marquee
          vertical
          pauseOnHover
          paused={paused}
          repeat={3}
          className="hidden [--duration:32s] md:flex"
        >
          {thirdCol.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>

        <Marquee
          vertical
          reverse
          pauseOnHover
          paused={paused}
          repeat={3}
          className="hidden [--duration:40s] lg:flex"
        >
          {fourthCol.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>

        <Marquee
          vertical
          pauseOnHover
          paused={paused}
          repeat={3}
          className="hidden [--duration:36s] xl:flex"
        >
          {fifthCol.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>
      </div>

      {/* Edge gradient scrims fading seamlessly into the stage surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[var(--ovs-card2)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[var(--ovs-card2)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[var(--ovs-card2)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[var(--ovs-card2)] to-transparent"
      />
    </div>
  );
}
