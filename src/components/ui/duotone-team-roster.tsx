"use client"

import * as React from "react"

export interface RosterMember {
  name: string
  role: string
  craft?: string
  bio?: string
  photo?: string
  focus?: string
  exposure?: number
  href?: string
  linkLabel?: string
  secondaryHref?: string
  secondaryLinkLabel?: string
}

export interface OpenRole {
  title: string
  craft?: string
  note?: string
  mark?: string
  href?: string
  linkLabel?: string
}

export interface RosterPalette {
  ground: string
  deep: string
  hot: string
  glow: string
  ink: string
  shadow: string
  highlight: string
  mid?: string
}

export type RosterPreset = "ember" | "cobalt" | "moss" | "mono"

export interface RosterLabels {
  pause: string
  play: string
  team: string
  openRole: string
  hiring: string
  roleLink: string
  memberLink: string
}

export interface DuotoneTeamRosterProps {
  members?: RosterMember[]
  openRoles?: OpenRole[]
  eyebrow?: string
  title?: string
  intro?: string
  cta?: { label: string; href: string } | null
  secondaryCta?: { label: string; href: string } | null
  preset?: RosterPreset
  palette?: Partial<RosterPalette>
  columns?: number
  driftSeconds?: number
  drift?: boolean
  height?: string
  fontFamily?: string
  stretch?: number
  uppercase?: boolean
  grain?: boolean
  labels?: Partial<RosterLabels>
  className?: string
  onMemberSelect?: (member: RosterMember) => void
  clickFollowsLink?: boolean
}

const DEFAULT_LABELS: RosterLabels = {
  pause: "Pause",
  play: "Play",
  team: "Team",
  openRole: "Open role",
  hiring: "Hiring",
  roleLink: "See the role",
  memberLink: "Say hello",
}

const PRESETS: Record<RosterPreset, Omit<RosterPalette, "mid">> = {
  ember: {
    ground: "#170403",
    deep: "#4f0d06",
    hot: "#ee7a1c",
    glow: "#ffb54a",
    ink: "#fff0c8",
    shadow: "#260604",
    highlight: "#ffe2ad",
  },
  cobalt: {
    ground: "#03061f",
    deep: "#0d1c6e",
    hot: "#2e57f5",
    glow: "#86a6ff",
    ink: "#eef1ff",
    shadow: "#050b33",
    highlight: "#d9e3ff",
  },
  moss: {
    ground: "#061008",
    deep: "#163519",
    hot: "#5d8a35",
    glow: "#c3d66e",
    ink: "#f3f6dd",
    shadow: "#08170b",
    highlight: "#eef3c4",
  },
  mono: {
    ground: "#090909",
    deep: "#262626",
    hot: "#8c8c8c",
    glow: "#e0e0e0",
    ink: "#fafafa",
    shadow: "#0d0d0d",
    highlight: "#f4f4f4",
  },
}

function resolvePalette(
  preset: RosterPreset,
  custom?: Partial<RosterPalette>,
): Omit<RosterPalette, "mid"> {
  const base = PRESETS[preset] || PRESETS.ember
  const out = { ...base }
  if (custom) {
    for (const k of Object.keys(base) as Array<keyof typeof base>) {
      const v = custom[k]
      if (v) out[k] = v
    }
  }
  return out
}

function hexToUnit(hex: string): [number, number, number] {
  let clean = String(hex || "").trim().replace("#", "")
  if (clean.length === 3) {
    clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [0, 2, 4].map(
      (i) => Math.round((parseInt(clean.slice(i, i + 2), 16) / 255) * 1000) / 1000,
    ) as [number, number, number]
  }
  return [0, 0, 0]
}

function mixHex(a: string, b: string, t: number): string {
  const ua = hexToUnit(a)
  const ub = hexToUnit(b)
  return (
    "#" +
    [0, 1, 2]
      .map((i) =>
        Math.round((ua[i] + (ub[i] - ua[i]) * t) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}

function tritoneTables(a: string, b: string, c: string): [string, string, string] {
  const ua = hexToUnit(a)
  const ub = hexToUnit(b)
  const uc = hexToUnit(c)
  return [0, 1, 2].map((i) => `${ua[i]} ${ub[i]} ${uc[i]}`) as [
    string,
    string,
    string,
  ]
}

function initials(name: string): string {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parts.length) return "?"
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ""
  return (first + last).toUpperCase()
}

type SlotItem =
  | { kind: "member"; index: number; dup: boolean }
  | { kind: "role"; index: number; dup: boolean }

type KeyedSlot =
  | { key: string; kind: "member"; member: RosterMember; dup: boolean }
  | { key: string; kind: "role"; role: OpenRole; dup: boolean }

function dealColumns(
  memberCount: number,
  roleCount: number,
  columnCount: number,
  minPerCol: number,
): SlotItem[][] {
  const colsCount = Math.max(1, Math.floor(columnCount) || 1)
  const items: Array<{ kind: "member" | "role"; index: number }> = []
  for (let i = 0; i < memberCount; i++) items.push({ kind: "member", index: i })
  for (let i = 0; i < roleCount; i++) {
    const pos = Math.min(
      items.length,
      Math.round(((i + 1) * (memberCount + roleCount)) / (roleCount + 1)) - 1 + i,
    )
    items.splice(Math.max(0, pos), 0, { kind: "role", index: i })
  }
  const cols: SlotItem[][] = []
  for (let i = 0; i < colsCount; i++) cols.push([])
  items.forEach((it, idx) =>
    cols[idx % colsCount].push({ kind: it.kind, index: it.index, dup: false }),
  )
  if (!items.length) return cols
  for (let c = 0; c < colsCount; c++) {
    let partner = (c + Math.floor(colsCount / 2) + (colsCount % 2 ? 1 : 0)) % colsCount
    if (colsCount === 1) partner = 0
    const first = cols[partner]
      .filter((s) => !s.dup)
      .slice()
      .reverse()
    const rest = items
      .map((it) => ({ kind: it.kind, index: it.index, dup: false }))
      .reverse()
    const pool = first.concat(rest)
    let p = 0
    let guard = 0
    while (cols[c].length < minPerCol && guard < pool.length * 3) {
      const candidate = pool[p % pool.length]
      p++
      guard++
      if (
        !(
          cols[c].some(
            (s) => s.kind === candidate.kind && s.index === candidate.index,
          ) && guard < pool.length
        )
      ) {
        cols[c].push({ kind: candidate.kind, index: candidate.index, dup: true })
      }
    }
  }
  return cols
}

function fitTitleSize(
  avail: number,
  longestPct: number,
  stretch: number,
  minPx: number,
  maxPx: number,
): number {
  if (!(avail > 0) || !(longestPct > 0)) return minPx
  const size = (avail / (longestPct * (stretch > 0 ? stretch : 1))) * 100
  return Math.max(minPx, Math.min(maxPx, Math.floor(size * 10) / 10))
}

function layoutFor(width: number, desiredCols: number): number {
  if (width > 0 && width < 680) return 0
  const cols = Math.max(2, Math.min(4, Math.round(desiredCols) || 3))
  return width > 0 && width < 1080 ? 2 : cols
}

function splitLines(text?: string): string[] {
  return String(text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
}

const UNSPLASH_BASE = "https://images.unsplash.com/"
const UNSPLASH_PARAMS = "?auto=format&fit=crop&w=720&h=960&q=80"

export const DEFAULT_MEMBERS: RosterMember[] = [
  {
    name: "Priya Nair",
    role: "Supervising colourist",
    craft: "Colour",
    bio: "Grades every feature that leaves the building. Prefers film emulation to LUTs.",
    photo: UNSPLASH_BASE + "photo-1494790108377-be9c29b29330" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:priya@foxglove-post.example",
  },
  {
    name: "Daniel Osei",
    role: "Head of sound",
    craft: "Sound",
    bio: "Mixes in Atmos, then checks every reel on a pair of tired laptop speakers.",
    photo: UNSPLASH_BASE + "photo-1507003211169-0a1dd7228f2d" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:daniel@foxglove-post.example",
  },
  {
    name: "Ellie Marsh",
    role: "Offline editor",
    craft: "Edit",
    bio: "Cuts long-form documentary. Asks what the film is about before opening the timeline.",
    photo: UNSPLASH_BASE + "photo-1438761681033-6461ffad8d80" + UNSPLASH_PARAMS,
    focus: "50% 35%",
    href: "mailto:ellie@foxglove-post.example",
  },
  {
    name: "Marcus Bell",
    role: "VFX supervisor",
    craft: "VFX",
    bio: "Fixes what the shoot could not: skies, rigs, the boom that dipped into frame.",
    photo: UNSPLASH_BASE + "photo-1500648767791-00dcc994a43e" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:marcus@foxglove-post.example",
  },
  {
    name: "Hannah Cole",
    role: "Post producer",
    craft: "Production",
    bio: "Keeps schedules, budgets and deliverables honest from first call to final QC.",
    photo: UNSPLASH_BASE + "photo-1544005313-94ddf0286df2" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:hannah@foxglove-post.example",
  },
  {
    name: "Graham Whitlock",
    role: "Online editor",
    craft: "Finishing",
    bio: "Conforms, masters and delivers to whatever spec a broadcaster invents next.",
    photo: UNSPLASH_BASE + "photo-1472099645785-5658abf4ff4e" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:graham@foxglove-post.example",
  },
  {
    name: "Mira Kowalczyk",
    role: "Motion designer",
    craft: "Motion",
    bio: "Titles, maps and the end credits nobody notices until they are wrong.",
    photo: UNSPLASH_BASE + "photo-1517841905240-472988babdf9" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:mira@foxglove-post.example",
  },
  {
    name: "Jules Okafor",
    role: "Dialogue editor",
    craft: "Dialogue",
    bio: "Rebuilds noisy location sound one syllable at a time.",
    photo: UNSPLASH_BASE + "photo-1506794778202-cad84cf45f1d" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:jules@foxglove-post.example",
  },
  {
    name: "Sam Lindqvist",
    role: "Assistant colourist",
    craft: "Colour",
    bio: "Matches cameras, preps the grade and runs the dailies every morning.",
    photo: UNSPLASH_BASE + "photo-1502823403499-6ccfcf4fb453" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:sam@foxglove-post.example",
  },
  {
    name: "Noa Brandt",
    role: "Studio manager",
    craft: "Studio",
    bio: "Runs the suites, the kit room and, under protest, the coffee rota.",
    photo: UNSPLASH_BASE + "photo-1524504388940-b1c1722653e1" + UNSPLASH_PARAMS,
    focus: "50% 30%",
    href: "mailto:noa@foxglove-post.example",
  },
]

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

const DEFAULT_DISPLAY_FONT =
  '"Arial Black", "Archivo Black", "Helvetica Neue", Inter, "Segoe UI", system-ui, sans-serif'

const CSS = `.dtr{position:relative;isolation:isolate;overflow:hidden;width:100%;container-type:inline-size;color:var(--dtr-ink);background:var(--dtr-ground);font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;--dtr-ease:cubic-bezier(.23,1,.32,1);--dtr-gap:clamp(10px,1.15cqw,16px);--dtr-pad:clamp(16px,3cqw,44px)}.dtr *,.dtr *::before,.dtr *::after{box-sizing:border-box}.dtr-field{position:absolute;inset:0;z-index:-2;background:radial-gradient(38cqw 46cqw at 0% 100%,var(--dtr-ground) 0%,color-mix(in srgb,var(--dtr-ground) 55%,var(--dtr-deep)) 72%,transparent 100%),radial-gradient(70% 62% at 34% 36%,var(--dtr-glow) 0%,var(--dtr-hot) 26%,color-mix(in srgb,var(--dtr-hot) 55%,var(--dtr-deep)) 48%,transparent 78%),radial-gradient(60% 90% at 78% 30%,color-mix(in srgb,var(--dtr-hot) 70%,var(--dtr-deep)) 0%,transparent 70%),linear-gradient(98deg,var(--dtr-ground) 0%,var(--dtr-deep) 16%,transparent 42%),linear-gradient(0deg,var(--dtr-ground) 0%,color-mix(in srgb,var(--dtr-deep) 85%,transparent) 30%,transparent 62%),var(--dtr-deep)}.dtr-grain{position:absolute;inset:-50%;z-index:-1;pointer-events:none;opacity:.2;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -.35'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");background-size:220px 220px}.dtr-defs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.dtr-in{position:relative;display:grid;grid-template-columns:minmax(0,40fr) minmax(0,60fr);align-items:stretch;width:100%;max-width:1560px;margin-inline:auto;height:100%}.dtr[data-cols="2"] .dtr-in{grid-template-columns:minmax(260px,43fr) minmax(0,57fr)}.dtr-copy{position:relative;z-index:5;isolation:isolate;grid-row:1;grid-column:1;pointer-events:none;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(22px,3cqw,44px) clamp(14px,1.8cqw,28px) clamp(24px,3.2cqw,48px) var(--dtr-pad);min-width:0}.dtr-title{position:relative;margin:0;text-shadow:0 .02em .14em color-mix(in srgb,var(--dtr-ground) 30%,transparent);font-family:var(--dtr-display);font-weight:900;font-synthesis:none;line-height:.84;letter-spacing:-.035em;color:var(--dtr-ink);font-size:var(--dtr-ts,clamp(48px,8.5cqw,180px));text-transform:var(--dtr-case)}.dtr-eyebrow{display:block;font-size:.36em;line-height:1;letter-spacing:-.01em;margin:0 0 .16em .02em;transform:scaleX(var(--dtr-stretch));transform-origin:0 50%;white-space:nowrap}.dtr-line{display:block;clip-path:inset(-30% -400% 0 -10%);padding-bottom:.04em;margin-bottom:-.04em}.dtr-line>span{display:inline-block;white-space:nowrap;transform:scaleX(var(--dtr-stretch));transform-origin:0 50%}.dtr-line>span>span{display:inline-block;animation:dtr-line-in 900ms var(--dtr-ease) both;animation-delay:calc(120ms + var(--i,0) * 50ms)}.dtr-intro,.dtr-actions{pointer-events:auto}.dtr-intro{margin:clamp(14px,2cqw,26px) 0 0;max-width:38ch;font-size:clamp(14.5px,1.15cqw,17px);line-height:1.55;color:color-mix(in srgb,var(--dtr-ink) 88%,transparent);text-wrap:pretty}.dtr-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:clamp(18px,2.2cqw,28px)}.dtr-cta{position:relative;display:inline-flex;align-items:center;gap:12px;height:44px;padding:0 18px 0 20px;border-radius:4px;background:var(--dtr-ink);color:var(--dtr-ground);font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;overflow:hidden;transition:transform 160ms var(--dtr-ease),background-color 220ms ease;outline:none}.dtr-cta::before{content:"";position:absolute;inset:0;background:var(--dtr-glow);clip-path:inset(0 100% 0 0);transition:clip-path 280ms var(--dtr-ease)}.dtr-cta>span{position:relative;z-index:1}.dtr-cta-label{position:relative;display:inline-block;overflow:hidden;height:1.2em;line-height:1.2em}.dtr-cta-label>span{display:block;transition:transform 260ms var(--dtr-ease)}.dtr-cta-arrow{display:inline-block;transition:transform 260ms var(--dtr-ease)}.dtr-cta:active{transform:scale(.97)}.dtr-cta:focus-visible::before{clip-path:inset(0 0 0 0)}.dtr-cta:focus-visible,.dtr-link:focus-visible,.dtr-pause:focus-visible,.dtr-panel a:focus-visible{outline:2px solid var(--dtr-ink);outline-offset:3px}.dtr-link{color:var(--dtr-ink);font-size:14px;font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;transition:text-underline-offset 220ms var(--dtr-ease),opacity 200ms ease;outline:none}.dtr-wall{position:relative;z-index:1;grid-row:1;grid-column:2;display:grid;grid-template-columns:repeat(var(--dtr-cols),minmax(0,1fr));gap:var(--dtr-gap);padding:10px var(--dtr-pad) 10px clamp(12px,1.4cqw,20px);height:100%;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%)}.dtr-col{position:relative;min-width:0;animation:dtr-rise 1100ms var(--dtr-ease) both;animation-delay:calc(var(--ci) * 90ms)}.dtr-col:has([data-on]),.dtr-col:focus-within{z-index:4}.dtr-track{display:flex;flex-direction:column;will-change:transform;transition:translate 280ms var(--dtr-ease);animation:dtr-up var(--dtr-dur) linear infinite;animation-delay:var(--dtr-phase)}.dtr-col[data-dir="down"] .dtr-track{animation-name:dtr-down}.dtr[data-paused] .dtr-track,.dtr[data-active] .dtr-track,.dtr[data-offscreen] .dtr-track,.dtr-wall:focus-within .dtr-track,.dtr[data-paused] .dtr-strip-track,.dtr[data-active] .dtr-strip-track,.dtr[data-offscreen] .dtr-strip-track,.dtr-strip:focus-within .dtr-strip-track{animation-play-state:paused}.dtr-card{position:relative;container:dtrcard/inline-size;margin:0 0 var(--dtr-gap);aspect-ratio:3/4;border-radius:5px;transition:transform 260ms var(--dtr-ease);-webkit-tap-highlight-color:transparent}.dtr-card::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;box-shadow:0 2px 6px color-mix(in srgb,var(--dtr-ground) 40%,transparent),0 18px 44px -12px color-mix(in srgb,var(--dtr-ground) 85%,transparent);opacity:0;transition:opacity 260ms ease;pointer-events:none}.dtr-photo{position:absolute;inset:0;overflow:hidden;border-radius:5px;background:var(--dtr-deep);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 12%,transparent);transition:opacity 260ms ease,filter 260ms ease}.dtr-photo img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform 300ms var(--dtr-ease);transform-origin:50% 22%}.dtr-card[data-on] .dtr-photo img{transform:scale(1.05)}.dtr-hit{position:absolute;inset:0;z-index:1;margin:0;padding:0;border:0;border-radius:5px;background:transparent;cursor:default;outline:none;-webkit-tap-highlight-color:transparent}.dtr-card[data-click] .dtr-hit{cursor:pointer}.dtr-hit:focus-visible{box-shadow:0 0 0 2px var(--dtr-ground),0 0 0 4px var(--dtr-ink)}.dtr-true{opacity:0;transition:opacity 300ms ease}.dtr-plate{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(90% 70% at 50% 35%,var(--dtr-hot),var(--dtr-deep) 70%,var(--dtr-ground));font-family:var(--dtr-display);font-weight:900;color:var(--dtr-ink);font-size:clamp(40px,7cqw,96px);letter-spacing:-.04em}.dtr-plate span{transform:scaleX(var(--dtr-stretch));transition:transform 300ms var(--dtr-ease)}.dtr-card[data-on] .dtr-plate span{transform:translateY(-.95em) scaleX(var(--dtr-stretch)) scale(.82)}.dtr-plate{grid-template-rows:1fr auto 1fr}.dtr-plate span{grid-row:2}.dtr-plate em{transition:opacity 160ms ease;grid-row:3;align-self:start;margin-top:.9em;max-width:80%;font:700 12px/1.35 ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;font-style:normal;text-align:center;color:color-mix(in srgb,var(--dtr-ink) 78%,transparent)}.dtr-role .dtr-plate{background:repeating-linear-gradient(135deg,transparent 0 10px,color-mix(in srgb,var(--dtr-ink) 9%,transparent) 10px 11px),radial-gradient(90% 70% at 50% 30%,color-mix(in srgb,var(--dtr-hot) 70%,var(--dtr-deep)),var(--dtr-ground) 85%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 28%,transparent);font-size:clamp(34px,5.2cqw,76px)}.dtr-card{--dtr-ct:calc(100% - 26px);--dtr-cr:calc(100% - var(--dtr-cw));--dtr-cb:0px;--dtr-cl:0px}.dtr-chip,.dtr-panel{position:absolute;left:10px;bottom:10px;background:color-mix(in srgb,var(--dtr-ground) 95%,transparent);color:var(--dtr-ink);border-radius:4px}.dtr-chip{padding:7px 10px 6px;font-size:11px;font-weight:700;line-height:1;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;max-width:calc(100% - 20px);overflow:hidden;text-overflow:ellipsis;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 14%,transparent);transition:opacity 160ms ease}.dtr-panel{z-index:2;right:10px;max-height:calc(100% - 20px);overflow-y:auto;scrollbar-width:none;padding:10px 12px 11px;box-shadow:0 10px 28px -8px color-mix(in srgb,var(--dtr-ground) 80%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 18%,transparent);clip-path:inset(var(--dtr-ct) var(--dtr-cr) var(--dtr-cb) var(--dtr-cl) round 4px);opacity:0;visibility:hidden;transition:clip-path 200ms var(--dtr-ease),opacity 100ms ease 120ms,visibility 0s linear 220ms;pointer-events:none}.dtr-panel::-webkit-scrollbar{display:none}.dtr-col:first-child .dtr-chip{left:auto;right:10px}.dtr-col:first-child .dtr-card{--dtr-cr:0px;--dtr-cl:calc(100% - var(--dtr-cw))}.dtr-name{margin:0;font-size:clamp(14px,6.8cqw,18px);font-weight:800;line-height:1.2;letter-spacing:-.01em}.dtr-roleline{margin:3px 0 0;font-size:clamp(11.5px,5.2cqw,13px);line-height:1.35;color:color-mix(in srgb,var(--dtr-ink) 80%,transparent)}.dtr-bio{margin:5px 0 0;font-size:clamp(11.5px,5cqw,12.5px);line-height:1.42;color:color-mix(in srgb,var(--dtr-ink) 90%,transparent);display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.dtr-panel a{display:inline-flex;align-items:center;gap:5px;margin-top:7px;color:var(--dtr-ink);font-size:12.5px;font-weight:700;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;outline:none}.dtr-panel a span{display:inline-block;transition:transform 260ms var(--dtr-ease)}.dtr-card[data-on]{z-index:3;transform:translateY(-4px) scale(1.015)}.dtr-card[data-on]::after{opacity:1}.dtr-card[data-on] .dtr-true{opacity:.76}.dtr-card[data-on] .dtr-chip,.dtr-card[data-on] .dtr-plate em{opacity:0;transition-duration:90ms}.dtr-card[data-on] .dtr-panel{clip-path:inset(0 0 0 0 round 4px);opacity:1;visibility:visible;pointer-events:auto;transition:clip-path 300ms var(--dtr-ease),opacity 60ms ease,visibility 0s}.dtr-title{transform-origin:0 100%;transition:transform 300ms var(--dtr-ease)}.dtr[data-active-col="0"] .dtr-title{transform:scale(.84)}.dtr[data-active] .dtr-card:not([data-on]) .dtr-photo{opacity:.42;filter:saturate(.7)}.dtr[data-active] .dtr-card:not([data-on]) .dtr-chip{opacity:.5}.dtr-pause{position:absolute;right:var(--dtr-pad);bottom:16px;z-index:6;backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 32%,transparent);display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border:0;border-radius:4px;background:color-mix(in srgb,var(--dtr-ground) 88%,transparent);color:var(--dtr-ink);font:700 11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:transform 160ms var(--dtr-ease),background-color 200ms ease;outline:none}.dtr-pause:active{transform:scale(.96)}.dtr-pause i{display:inline-block;width:8px;height:9px;border-left:3px solid currentColor;border-right:3px solid currentColor}.dtr[data-paused] .dtr-pause i{border-right:0;border-left:8px solid currentColor;border-top:4.5px solid transparent;border-bottom:4.5px solid transparent;width:0;height:0}.dtr-strip{display:none}.dtr[data-mode="strip"] .dtr-in{display:flex;flex-direction:column;height:auto;max-width:none}.dtr[data-mode="strip"] .dtr-wall{display:none}.dtr[data-mode="strip"] .dtr-strip{display:block;position:relative;order:-1;overflow:hidden;padding:20px 0 6px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 4%,#000 96%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 4%,#000 96%,transparent 100%)}.dtr-strip-track{display:flex;width:max-content;padding-left:16px;will-change:transform;transition:translate 280ms var(--dtr-ease);animation:dtr-left var(--dtr-sdur) linear infinite}.dtr-strip .dtr-card{width:clamp(196px,60cqw,252px);margin:0 12px 0 0;flex:none}.dtr[data-mode="strip"][data-paused] .dtr-strip{overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none}.dtr[data-mode="strip"][data-paused] .dtr-strip::-webkit-scrollbar{display:none}.dtr[data-mode="strip"] .dtr-copy{padding:16px clamp(16px,5vw,24px) 26px}.dtr[data-mode="strip"] .dtr-actions{gap:12px 16px}.dtr[data-mode="strip"] .dtr-pause{position:static;margin-inline-start:auto}.dtr[data-static] .dtr-track{animation:none}.dtr[data-static] .dtr-wall{height:auto;padding-top:var(--dtr-pad);padding-bottom:var(--dtr-pad);-webkit-mask-image:none;mask-image:none}.dtr[data-static] .dtr-col:nth-child(2){padding-top:clamp(32px,6cqw,96px)}.dtr[data-static] .dtr-col:nth-child(3){padding-top:clamp(16px,3cqw,48px)}.dtr[data-static] .dtr-col:nth-child(4){padding-top:clamp(48px,8cqw,128px)}.dtr[data-static] .dtr-in{height:auto;align-items:start}.dtr[data-static] .dtr-copy{position:sticky;top:0;height:var(--dtr-h);min-height:560px}.dtr[data-static][data-mode="strip"] .dtr-copy{position:relative;height:auto;min-height:0}.dtr[data-static] .dtr-strip{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.dtr[data-static] .dtr-strip-track{animation:none;padding-right:16px}.dtr[data-static] .dtr-strip .dtr-card{scroll-snap-align:start}@container dtrcard (max-width:175px){.dtr-bio{display:none}.dtr-panel{padding:8px 10px 9px}}@keyframes dtr-up{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-50%,0)}}@keyframes dtr-down{from{transform:translate3d(0,-50%,0)}to{transform:translate3d(0,0,0)}}@keyframes dtr-left{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-50% + 12px),0,0)}}@keyframes dtr-rise{from{opacity:0;transform:translate3d(0,56px,0)}to{opacity:1;transform:none}}@keyframes dtr-line-in{from{transform:translate3d(0,104%,0)}to{transform:none}}@media (hover:hover) and (pointer:fine){.dtr-cta:hover::before{clip-path:inset(0 0 0 0)}.dtr-cta:hover .dtr-cta-label>span{transform:translateY(-100%)}.dtr-cta:hover .dtr-cta-arrow{transform:translateX(4px)}.dtr-link:hover{text-underline-offset:8px}.dtr-panel a:hover span{transform:translate(2px,-2px)}.dtr-pause:hover{background:var(--dtr-ground)}}@media (prefers-reduced-motion:reduce){.dtr-track,.dtr-strip-track{animation:none;transform:translate3d(0,calc(-50% * var(--dtr-rest,0)),0)}.dtr-strip-track{transform:none}.dtr-col,.dtr-line>span>span{animation:none}.dtr-card,.dtr-panel,.dtr-cta-label>span,.dtr-cta-arrow{transition-duration:1ms}.dtr-card[data-on],.dtr-card[data-on] .dtr-photo img{transform:none}.dtr-title{transition-duration:1ms}.dtr-pause{display:none}}`

function bringIntoView(card: HTMLElement) {
  const container = card.closest(".dtr-wall, .dtr-strip")
  const track = card.closest(".dtr-track, .dtr-strip-track") as HTMLElement | null
  if (!container || !track) return
  const cRect = container.getBoundingClientRect()
  const pRect = card.getBoundingClientRect()
  const vertical = track.classList.contains("dtr-track")
  const tStr = getComputedStyle(track).translate
  const parts = !tStr || tStr === "none" ? ["0", "0"] : tStr.split(" ")
  let tx = parseFloat(parts[0]) || 0
  let ty = parseFloat(parts[1] || "0") || 0
  const pad = 24
  if (vertical) {
    if (pRect.top < cRect.top + pad) ty += cRect.top + pad - pRect.top
    else if (pRect.bottom > cRect.bottom - pad) ty -= pRect.bottom - (cRect.bottom - pad)
  } else {
    if (pRect.left < cRect.left + pad) tx += cRect.left + pad - pRect.left
    else if (pRect.right > cRect.right - pad) tx -= pRect.right - (cRect.right - pad)
  }
  track.style.translate = Math.round(tx) + "px " + Math.round(ty) + "px"
}

function releaseNudge(card: HTMLElement) {
  const track = card.closest(".dtr-track, .dtr-strip-track") as HTMLElement | null
  if (track) track.style.translate = ""
}

function Portrait({
  slot,
  on,
  filterId,
  labels,
  onEnter,
  onLeave,
  onToggle,
  onSelect,
  follows,
}: {
  slot: KeyedSlot
  on: boolean
  filterId: string
  labels: RosterLabels
  onEnter: (key: string) => void
  onLeave: (key: string) => void
  onToggle: (key: string) => void
  onSelect?: (member: RosterMember) => void
  follows: boolean
}) {
  const [imgErr, setImgErr] = React.useState(false)
  const pointerType = React.useRef("mouse")
  const panelId = "p" + React.useId().replace(/[^a-zA-Z0-9]/g, "")

  const dup = slot.dup
  const isRole = slot.kind === "role"
  const member = slot.kind === "member" ? slot.member : null
  const role = slot.kind === "role" ? slot.role : null
  const chip = member ? member.craft || member.role : role ? role.craft || labels.hiring : ""
  const aria = member
    ? member.name + ", " + member.role
    : role
      ? labels.openRole + ": " + role.title
      : ""
  const photo = member && member.photo && !imgErr ? member.photo : ""
  const href = member ? member.href : role ? role.href : undefined
  const linkLabel = member
    ? member.linkLabel || labels.memberLink
    : (role && role.linkLabel) || labels.roleLink
  const secondaryHref = member ? member.secondaryHref : undefined
  const secondaryLinkLabel = member ? member.secondaryLinkLabel || "Portfolio" : undefined
  const exposure = member && member.exposure && member.exposure > 0 ? member.exposure : 1
  const focus = (member && member.focus) || "50% 22%"
  const canFollow = follows && !!href && !/^mailto:/i.test(String(href))
  const clickable = !!((member && onSelect) || canFollow)

  const followLink = (card: HTMLElement) => {
    const a = card.querySelector(".dtr-panel a") as HTMLAnchorElement | null
    if (a) a.click()
  }

  return (
    <div
      className={"dtr-card" + (isRole ? " dtr-role" : "")}
      data-on={on ? "" : undefined}
      data-click={clickable ? "" : undefined}
      aria-hidden={dup ? true : undefined}
      style={{ "--dtr-cw": Math.min(26, chip.length) * 0.74 + 2.2 + "em" } as React.CSSProperties}
      onPointerDown={(e) => {
        pointerType.current = e.pointerType
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          bringIntoView(e.currentTarget)
          onEnter(slot.key)
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          onLeave(slot.key)
          if (!e.currentTarget.contains(document.activeElement)) {
            releaseNudge(e.currentTarget)
          }
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onLeave(slot.key)
          releaseNudge(e.currentTarget)
        }
      }}
    >
      <div className="dtr-photo">
        {photo ? (
          <>
            <img
              className="dtr-duo"
              src={photo}
              alt=""
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                filter: (exposure !== 1 ? `brightness(${exposure}) ` : "") + `url(#${filterId})`,
                objectPosition: focus,
              }}
              onError={() => setImgErr(true)}
            />
            <img
              className="dtr-true"
              src={photo}
              alt=""
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ objectPosition: focus }}
            />
          </>
        ) : (
          <div className="dtr-plate" aria-hidden="true">
            <span>{member ? initials(member.name) : (role && role.mark) || "You?"}</span>
            {role ? <em>{role.title}</em> : null}
          </div>
        )}
      </div>

      <span className="dtr-chip" aria-hidden="true">
        {chip}
      </span>

      <button
        type="button"
        className="dtr-hit"
        tabIndex={dup ? -1 : 0}
        aria-label={aria}
        aria-expanded={dup ? undefined : on}
        aria-controls={panelId}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) {
            onEnter(slot.key)
            if (e.currentTarget.parentElement) bringIntoView(e.currentTarget.parentElement)
          }
        }}
        onClick={(e) => {
          const card = e.currentTarget.parentElement
          if (!card) return
          if (member && onSelect) onSelect(member)
          if (e.detail === 0) {
            if (!on) {
              onEnter(slot.key)
              bringIntoView(card)
            } else {
              const link = card.querySelector(".dtr-panel a") as HTMLAnchorElement | null
              if (link) link.focus()
            }
            return
          }
          if (pointerType.current === "mouse") {
            if (canFollow) followLink(card)
            return
          }
          if (!on) bringIntoView(card)
          onToggle(slot.key)
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") onLeave(slot.key)
        }}
      />

      <div
        className="dtr-panel"
        id={panelId}
        aria-hidden={on ? undefined : true}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return
          const hit = e.currentTarget.parentElement?.querySelector(".dtr-hit") as HTMLButtonElement | null
          if (hit) hit.focus()
          onLeave(slot.key)
        }}
      >
        <p className="dtr-name">{member ? member.name : role ? role.title : ""}</p>
        {member || (role && role.note) ? (
          <p className="dtr-roleline">{member ? member.role : role ? role.note : ""}</p>
        ) : null}
        {member && member.bio ? <p className="dtr-bio">{member.bio}</p> : null}
        {href || secondaryHref ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 14px" }}>
            {href ? (
              <a
                href={href}
                target={/^https?:\/\//i.test(href) ? "_blank" : undefined}
                rel={/^https?:\/\//i.test(href) ? "noopener noreferrer" : undefined}
                tabIndex={dup || !on ? -1 : 0}
              >
                {linkLabel} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {secondaryHref ? (
              <a
                href={secondaryHref}
                target={/^https?:\/\//i.test(secondaryHref) ? "_blank" : undefined}
                rel={/^https?:\/\//i.test(secondaryHref) ? "noopener noreferrer" : undefined}
                tabIndex={dup || !on ? -1 : 0}
              >
                {secondaryLinkLabel} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function DuotoneTeamRoster({
  members = DEFAULT_MEMBERS,
  openRoles = [],
  eyebrow = "Meet",
  title = "The\ncrew",
  intro = "Ten editors, colourists and sound people finishing features, series and ads in a converted print works in Leeds.",
  cta = { label: "Start a project", href: "#contact" },
  secondaryCta = null,
  preset = "ember",
  palette,
  columns = 3,
  driftSeconds = 9,
  drift = true,
  height = "100svh",
  fontFamily = DEFAULT_DISPLAY_FONT,
  stretch = 1.16,
  uppercase = true,
  grain = true,
  labels,
  className = "",
  onMemberSelect,
  clickFollowsLink = true,
}: DuotoneTeamRosterProps) {
  const pal = resolvePalette(preset, palette)
  const mergedLabels: RosterLabels = { ...DEFAULT_LABELS, ...(labels || {}) }
  const baseId = "dtr" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const filterId = baseId + "-tone"
  const titleId = baseId + "-title"

  const rootRef = React.useRef<HTMLElement | null>(null)
  const copyRef = React.useRef<HTMLDivElement | null>(null)
  const titleRef = React.useRef<HTMLHeadingElement | null>(null)

  const [colsCount, setColsCount] = React.useState(layoutFor(0, columns))
  const [titleSize, setTitleSize] = React.useState(0)
  const [activeKey, setActiveKey] = React.useState<string | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [offscreen, setOffscreen] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)
  const isOffscreen = offscreen || hidden

  const lines = splitLines(title)
  const midHex = (palette && palette.mid) || mixHex(pal.hot, pal.highlight, 0.35)
  const [tableR, tableG, tableB] = tritoneTables(
    mixHex(pal.shadow, pal.deep, 0.4),
    midHex,
    mixHex(pal.highlight, pal.ink, 0.5),
  )

  const isStatic = !drift || !(driftSeconds > 0)
  const loopDupes = isStatic ? [0] : [0, 1]
  const [minPerCol, setMinPerCol] = React.useState(4)

  const dealt = React.useMemo(
    () =>
      dealColumns(
        members.length,
        openRoles.length,
        colsCount || 1,
        colsCount && !isStatic ? minPerCol : 0,
      ),
    [members.length, openRoles.length, colsCount, minPerCol, isStatic],
  )

  const slotFor = (item: SlotItem, key: string): KeyedSlot =>
    item.kind === "role"
      ? { key, kind: "role", role: openRoles[item.index], dup: item.dup }
      : { key, kind: "member", member: members[item.index], dup: item.dup }

  useIsoLayoutEffect(() => {
    const root = rootRef.current
    const copy = copyRef.current
    const titleEl = titleRef.current
    if (!root || !copy || !titleEl) return

    const fit = () => {
      const w = root.getBoundingClientRect().width
      const nextCols = layoutFor(w, columns)
      setColsCount((prev) => (prev === nextCols ? prev : nextCols))

      const lineSpans = titleEl.querySelectorAll(".dtr-line > span")
      let maxW = 0
      const baseFont = parseFloat(getComputedStyle(titleEl).fontSize) || 100
      lineSpans.forEach((sp) => {
        maxW = Math.max(maxW, (sp as HTMLElement).offsetWidth)
      })
      const longestPct = (maxW / baseFont) * 100
      const cs = getComputedStyle(copy)
      const availW = copy.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const h = root.getBoundingClientRect().height
      const isStrip = nextCols === 0

      if (nextCols > 0) {
        const wallEl = root.querySelector(".dtr-wall") as HTMLElement | null
        const wallW = wallEl ? wallEl.clientWidth : Math.min(w, 1560) * (nextCols === 2 ? 0.57 : 0.6)
        const gap = parseFloat(getComputedStyle(root).getPropertyValue("--dtr-gap")) || 14
        const cardW = Math.max(120, (wallW - gap * (nextCols + 1)) / nextCols)
        const cardH = cardW * (4 / 3) + gap
        const needed = Math.max(3, Math.ceil(h / Math.max(80, cardH)))
        setMinPerCol((prev) => (prev === needed ? prev : needed))
      }

      const maxPx = isStrip
        ? Math.min(110, Math.max(52, w * 0.19))
        : Math.max(48, (h * 0.44) / Math.max(1, lines.length + 0.55))
      setTitleSize(
        fitTitleSize(availW * (isStrip ? 1 : 1.14), longestPct, stretch, 34, Math.min(240, maxPx)),
      )
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(root)
    return () => ro.disconnect()
  }, [columns, stretch, title, fontFamily, uppercase, lines.length])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), {
      threshold: 0,
    })
    io.observe(root)
    const onVis = () => setHidden(document.hidden)
    document.addEventListener("visibilitychange", onVis)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  const onEnter = React.useCallback((k: string) => setActiveKey(k), [])
  const onLeave = React.useCallback(
    (k: string) => setActiveKey((prev) => (prev === k ? null : prev)),
    [],
  )
  const onToggle = React.useCallback(
    (k: string) => setActiveKey((prev) => (prev === k ? null : k)),
    [],
  )

  React.useEffect(() => {
    if (!activeKey) return
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      const target = e.target as HTMLElement | null
      if (!target || !target.closest || !target.closest(".dtr-card")) {
        setActiveKey(null)
      }
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [activeKey])

  const resolvedHeight = height === "100svh" ? "clamp(580px, 88svh, 880px)" : height

  const rootStyle = {
    "--dtr-ground": pal.ground,
    "--dtr-deep": pal.deep,
    "--dtr-hot": pal.hot,
    "--dtr-glow": pal.glow,
    "--dtr-ink": pal.ink,
    "--dtr-display": fontFamily,
    "--dtr-stretch": String(stretch),
    "--dtr-case": uppercase ? "uppercase" : "none",
    "--dtr-cols": String(colsCount || 1),
    "--dtr-ts": titleSize ? titleSize + "px" : undefined,
    "--dtr-sdur": Math.max(8, (members.length + openRoles.length) * Math.max(1, driftSeconds) * 0.55) + "s",
    "--dtr-h": resolvedHeight,
    height: colsCount === 0 || isStatic ? "auto" : resolvedHeight,
    minHeight: colsCount === 0 ? undefined : isStatic ? resolvedHeight : "560px",
  } as React.CSSProperties

  const pauseButton = (
    <button
      type="button"
      className="dtr-pause"
      aria-pressed={paused}
      onClick={() => setPaused((prev) => !prev)}
    >
      <i aria-hidden="true" />
      {paused ? mergedLabels.play : mergedLabels.pause}
    </button>
  )

  const phases = [0, 0.38, 0.71, 0.18]

  return (
    <section
      ref={rootRef}
      className={"dtr " + className}
      style={rootStyle}
      aria-labelledby={titleId}
      data-mode={colsCount === 0 ? "strip" : "columns"}
      data-cols={colsCount || undefined}
      data-active={activeKey ? "" : undefined}
      data-active-col={activeKey && colsCount !== 0 ? activeKey.split("-")[0] : undefined}
      data-paused={paused ? "" : undefined}
      data-static={isStatic ? "" : undefined}
      data-offscreen={isOffscreen ? "" : undefined}
    >
      <style>{CSS}</style>

      <svg className="dtr-defs" aria-hidden="true" focusable="false">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 0.13 0.5 0.9 1" />
            <feFuncG type="table" tableValues="0 0.13 0.5 0.9 1" />
            <feFuncB type="table" tableValues="0 0.13 0.5 0.9 1" />
          </feComponentTransfer>
          <feComponentTransfer>
            <feFuncR type="table" tableValues={tableR} />
            <feFuncG type="table" tableValues={tableG} />
            <feFuncB type="table" tableValues={tableB} />
          </feComponentTransfer>
        </filter>
      </svg>

      <div className="dtr-field" aria-hidden="true" />
      {grain ? <div className="dtr-grain" aria-hidden="true" /> : null}
      {colsCount !== 0 && !isStatic ? pauseButton : null}

      <div className="dtr-in">
        <div className="dtr-copy" ref={copyRef}>
          <h2 className="dtr-title" id={titleId} ref={titleRef}>
            {eyebrow ? <span className="dtr-eyebrow">{eyebrow} </span> : null}
            {lines.map((line, i) => (
              <span className="dtr-line" style={{ "--i": i } as React.CSSProperties} key={i}>
                <span>
                  <span>{line}</span>
                </span>
                {i < lines.length - 1 ? " " : null}
              </span>
            ))}
          </h2>
          {intro ? <p className="dtr-intro">{intro}</p> : null}
          {cta || secondaryCta ? (
            <div className="dtr-actions">
              {cta ? (
                <a className="dtr-cta" href={cta.href}>
                  <span className="dtr-cta-label">
                    <span>{cta.label}</span>
                    <span aria-hidden="true">{cta.label}</span>
                  </span>
                  <span className="dtr-cta-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ) : null}
              {secondaryCta ? (
                <a className="dtr-link" href={secondaryCta.href}>
                  {secondaryCta.label}
                </a>
              ) : null}
              {colsCount === 0 && !isStatic ? pauseButton : null}
            </div>
          ) : null}
        </div>

        {colsCount === 0 ? (
          <div className="dtr-strip" role="group" aria-label={mergedLabels.team}>
            <div className="dtr-strip-track">
              {loopDupes.map((dup) =>
                dealt[0].map((item, idx) => {
                  const slot = slotFor(
                    { ...item, dup: item.dup || dup === 1 },
                    `s${dup}-${idx}`,
                  )
                  return (
                    <Portrait
                      key={slot.key}
                      slot={slot}
                      on={activeKey === slot.key}
                      filterId={filterId}
                      labels={mergedLabels}
                      onEnter={onEnter}
                      onLeave={onLeave}
                      onToggle={onToggle}
                      onSelect={onMemberSelect}
                      follows={clickFollowsLink}
                    />
                  )
                }),
              )}
            </div>
          </div>
        ) : (
          <div className="dtr-wall" role="group" aria-label={mergedLabels.team}>
            {dealt.map((colItems, colIdx) => {
              const dur = Math.max(6, colItems.length * Math.max(1, driftSeconds))
              const phase = phases[colIdx % phases.length]
              return (
                <div
                  key={colIdx}
                  className="dtr-col"
                  data-dir={colIdx % 2 ? "down" : "up"}
                  style={
                    {
                      "--ci": colIdx,
                      "--dtr-dur": dur + "s",
                      "--dtr-phase": -(dur * phase) + "s",
                      "--dtr-rest": colIdx % 2 ? 1 - phase : phase,
                    } as React.CSSProperties
                  }
                >
                  <div className="dtr-track">
                    {loopDupes.map((dup) =>
                      colItems.map((item, idx) => {
                        const slot = slotFor(
                          { ...item, dup: item.dup || dup === 1 },
                          `${colIdx}-${dup}-${idx}`,
                        )
                        return (
                          <div key={slot.key}>
                            <Portrait
                              slot={slot}
                              on={activeKey === slot.key}
                              filterId={filterId}
                              labels={mergedLabels}
                              onEnter={onEnter}
                              onLeave={onLeave}
                              onToggle={onToggle}
                              onSelect={onMemberSelect}
                              follows={clickFollowsLink}
                            />
                          </div>
                        )
                      }),
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default DuotoneTeamRoster
