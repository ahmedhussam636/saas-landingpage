import type { OvsFaq, OvsLogo, OvsPlan, OvsQuote, OvsService, OvsStep } from "./types"

export const DEFAULT_LINKS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
]

export const DEFAULT_HERO = {
  lead: "Design and Eng For",
  words: ["SAAS", "AI", "Fintech", "DevTool"],
  tail: "Startups.",
  trusted: "Trusted by fast growing startups",
  cue: "Scroll to rise above the trees",
}

export const DEFAULT_LOGOS = [
  { name: "watchup", mark: "watch", type: "heavy" },
  { name: "Salesive", mark: "slash", type: "heavy" },
  { name: "ScribeAI", mark: "scribe", type: "serif" },
  { name: "Salesbase", mark: "knot", type: "sans" },
  { name: "Venn", mark: "venn", type: "sans" },
]

export const DEFAULT_MANIFESTO = {
  kicker: "Above the canopy",
  text: "We are a senior design and engineering crew for SaaS founders. [team] We take products from a napkin sketch to something people pay for, [chart] in weeks, not quarters, and we stay until it grows.",
}

export const DEFAULT_STATS = [
  { value: 48, label: "startups launched in 2026" },
  { value: 50, prefix: "~", suffix: "K+", label: "approx. range (50K–150K+ EGP, subject to scope)" },
  { value: 6, suffix: " wks", label: "median time to a shipped v1" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "average rating from founders" },
]

export const DEFAULT_SERVICES = [
  { title: "Brand & Identity", art: "brand", time: "2 to 3 weeks", text: "Names, marks and a visual voice that make a seed-stage company look like it already won.", tags: ["Naming", "Logo & mark", "Type & colour", "Guidelines"] },
  { title: "Product Design", art: "product", time: "3 to 6 weeks", text: "Flows, prototypes and interfaces your users understand on the first click, tested before a line of code.", tags: ["Research", "Wireframes", "High-fidelity UI", "Prototypes"] },
  { title: "Marketing Sites", art: "site", time: "2 to 4 weeks", text: "Fast, animated, CMS-backed sites that turn launch traffic into booked demos.", tags: ["Next.js", "Copywriting", "CMS", "SEO & analytics"] },
  { title: "Engineering", art: "code", time: "Ongoing", text: "Production React, Next.js and React Native, shipped by the same people who designed it.", tags: ["Frontend", "APIs", "Auth & billing", "CI/CD"] },
  { title: "Design Systems", art: "system", time: "3 to 5 weeks", text: "Tokens, components and docs, so your own team keeps shipping UI that looks like you after we leave.", tags: ["Figma library", "Coded components", "Storybook", "Docs"] },
]

export const DEFAULT_CASES = [
  {
    client: "PrepWise",
    mark: "scribe",
    kind: "AI Interview Platform",
    title: "Real-time AI mock interviews with structured scoring and feedback.",
    metric: "92%",
    metricLabel: "candidate session completion across full mock rounds",
    year: "2026",
    timeline: "5 weeks",
    stack: ["Next.js", "TypeScript", "AI SDK", "Tailwind CSS"],
    image: "/assets/aistudio/Screenshot__115__d517572a.png",
    url: "https://interviews-opal.vercel.app/",
    displayUrl: "interviews-opal.vercel.app",
    accent: "#7C6AF2",
    tint: ["#d8d3f7", "#6f5ce4"],
    challenge: "Job seekers needed realistic technical and behavioral practice without clunky audio delays or vague AI responses.",
    solution: "Designed a distraction-free interview cockpit with role-specific question tracks, instant AI scoring rubrics, and actionable review cards.",
    deliverables: ["Product UI/UX", "Next.js App", "AI Feedback Rubric", "Dark Mode System"],
  },
  {
    client: "Ahmed | 3D Portfolio",
    mark: "knot",
    kind: "Interactive 3D Web",
    title: "WebGL developer showcase pairing real-time 3D scenes with crisp UI.",
    metric: "60fps",
    metricLabel: "smooth interactive rendering across desktop & laptop GPUs",
    year: "2026",
    timeline: "4 weeks",
    stack: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
    image: "/assets/aistudio/Screenshot__60__5d981d95.png",
    url: "https://ahmedhussam636.github.io/3D-portfolio/",
    displayUrl: "ahmedhussam636.github.io/3D-portfolio",
    accent: "#915EFF",
    tint: ["#dfd2ff", "#7b4ae2"],
    challenge: "Most 3D portfolios sacrifice load speed and readability for heavy canvas models that stall on mid-range hardware.",
    solution: "Engineered optimized Three.js workstation scenes paired with progressive asset loading, clean typography, and guided scroll storytelling.",
    deliverables: ["3D Scene Direction", "React + Three.js", "Motion Choreography", "Responsive Tuning"],
  },
  {
    client: "Brainwave",
    mark: "slash",
    kind: "AI Chat & Code Studio",
    title: "Sleek dark-first AI workspace uniting chat, prompts, and code generation.",
    metric: "3.4x",
    metricLabel: "faster prompt-to-code workflow in user walkthroughs",
    year: "2026",
    timeline: "4 weeks",
    stack: ["React", "TypeScript", "Design System", "Parallax Motion"],
    image: "/assets/aistudio/Screenshot__104__f92cf4de.png",
    url: "https://ahmedhussam636.github.io/BrainWave/",
    displayUrl: "ahmedhussam636.github.io/BrainWave",
    accent: "#AC6AFF",
    tint: ["#e5d4ff", "#8d52d9"],
    challenge: "AI chat interfaces often feel sterile and indistinguishable, making conversion and product storytelling harder at launch.",
    solution: "Built a high-contrast bento showcase and interactive hero with luminous gradients, crisp grid lines, and modular feature blocks.",
    deliverables: ["Visual Direction", "Component Library", "Frontend Build", "Interactive Bento"],
  },
  {
    client: "Pato Place",
    mark: "venn",
    kind: "Hospitality & Reservations",
    title: "Editorial restaurant platform with table booking, menu, and gallery.",
    metric: "+165%",
    metricLabel: "increase in direct online table booking inquiries",
    year: "2026",
    timeline: "3 weeks",
    stack: ["JavaScript", "Responsive UI", "Booking Flow", "SEO"],
    image: "/assets/aistudio/Screenshot__116__a045fe27.png",
    url: "https://ahmedhussam636.github.io/patoHome/",
    displayUrl: "ahmedhussam636.github.io/patoHome",
    accent: "#EC1D25",
    tint: ["#f4d5d2", "#c84644"],
    challenge: "Hospitality guests abandon slow sites when browsing menus or trying to reserve a table on mobile devices.",
    solution: "Crafted a tactile editorial layout with instant menu discovery, curated photography grids, and a streamlined reservation funnel.",
    deliverables: ["Editorial UI", "Reservation Flow", "Menu Architecture", "Mobile Optimization"],
  },
  {
    client: "El Kabas House",
    mark: "watch",
    kind: "Arabic RTL E-Commerce",
    title: "Full Arabic RTL storefront for kitchenware & home appliances across Egypt.",
    metric: "48h",
    metricLabel: "nationwide delivery checkout flow across all governorates",
    year: "2026",
    timeline: "6 weeks",
    stack: ["RTL Storefront", "Smart Search", "Checkout UX", "Catalog System"],
    image: "/assets/aistudio/Screenshot__117__fec2de10.png",
    url: "https://elkabashouse.com/",
    displayUrl: "elkabashouse.com",
    accent: "#D99600",
    tint: ["#f2e3b8", "#c88d12"],
    challenge: "Shoppers browsing hundreds of home appliances needed instant Arabic search, clear warranty trust badges, and friction-free mobile checkout.",
    solution: "Built a high-converting RTL catalog with live product search, structured category mega-menus, inspection-on-delivery reassurance, and WhatsApp support.",
    deliverables: ["RTL E-Commerce UX", "Catalog & Mega-Menu", "Instant Search", "Checkout & Trust Flow"],
  },
]

export const DEFAULT_STEPS = [
  { name: "Seed", when: "Week 0 to 1", title: "Discovery", text: "We sit with your founders, your users and your data. You leave with a sharp problem, a scope and a tailored estimate." },
  { name: "Sapling", when: "Weeks 1 to 3", title: "Design", text: "Brand, flows and high-fidelity screens in weekly loops. Real work every Friday, never one big reveal." },
  { name: "Branch", when: "Weeks 3 to 7", title: "Build", text: "The designers who drew it pair with the engineers who ship it. Production code from week three, on a preview link every day." },
  { name: "Canopy", when: "Week 8 onward", title: "Launch & grow", text: "Launch, measure, iterate. Keep us as your embedded team, or take over a codebase and a system your next hires will love." },
]

export const DEFAULT_QUOTES: OvsQuote[] = [
  { quote: "We obsess over the first three seconds of every interface. When typography, motion, and speed feel effortless on day one, founders immediately earn their users' trust.", name: "Ahmed Hussam", role: "Software Engineer & Frontend, Codly", mark: "knot", avatar: "/team/ahmed-hussam-home.webp" },
  { quote: "Great products stall when design and code sit in separate rooms. At Codly, the same team shaping the user flow is the team shipping production builds every Friday.", name: "Ebrahim Khaled", role: "Co-Founder & Frontend, Codly", mark: "slash", avatar: "/team/ebrahim-khaled.webp" },
  { quote: "Clarity is the hardest feature to design. When we strip away visual noise, users understand the core value of your product on the very first click.", name: "Mahmoud Waleed", role: "UI & UX Designer, Codly", mark: "venn", avatar: "/team/mahmoud-waleed-home.webp" },
  { quote: "Mobile users forgive nothing—stutters or heavy navigation break trust fast. We engineer every Flutter screen to feel instant and native in real hands.", name: "Omar Abd El Raouf", role: "Flutter Developer, Codly", mark: "watch", avatar: "/team/omar-abd-el-raouf.webp" },
  { quote: "Clean backend architecture lets a young product scale without painful rewrites. We build .NET APIs and data models ready for year three, not just demo day.", name: "Mahmoud Elshafiy", role: ".NET Backend Engineer, Codly", mark: "scribe", avatar: "/team/mahmoud-elshafiy.webp" },
]

export const DEFAULT_PLANS = [
  { name: "Launch Sprint", price: 50000, unit: "EGP approx.", text: "A focused three-week sprint for a new product, a rebrand or a launch site. Approximate & subject to scope.", features: ["Brand or product sprint", "Two senior designers", "Clickable prototype", "Figma handover and walkthrough"], cta: "Start a sprint" },
  { name: "Product Partner", price: 150000, quarterly: 95000, unit: "EGP / mo", text: "Design and engineering as one subscription. Approx. 50K to 150K+ EGP depending on scope.", features: ["Unlimited requests, one at a time", "Designer and full-stack engineer", "Friday demos, daily preview links", "Pause or cancel any month"], cta: "Send message", featured: true, badge: "Most chosen" },
  { name: "Embedded Team", price: null, text: "A dedicated pod for funded teams that need to move fast for a quarter or more.", features: ["Three to six person pod", "Product lead included", "Your Slack, your standups", "Response-time commitments"], cta: "Talk to us" },
]

export const DEFAULT_FAQ = [
  { q: "How fast can you start?", a: "Usually within two weeks. We take on four new teams a quarter, so every project gets senior people, not whoever is free." },
  { q: "Do you only work with SaaS startups?", a: "Mostly pre-seed to Series B SaaS and AI products. If you are building software people pay for, we are probably a fit." },
  { q: "Who owns the work?", a: "You do, from the first day. Figma files, repositories and accounts live in your workspace, not ours." },
  { q: "What is your stack?", a: "React, Next.js, React Native, TypeScript, Tailwind and Postgres, plus whatever your team already runs. Figma for design." },
  { q: "Can you work alongside our team?", a: "Yes, and we like to. We often pair with a founding engineer and leave a system and docs they can carry forward." },
  { q: "What if we need to pause?", a: "The Partner plan pauses any month. Unused days roll over for sixty days." },
]

export const DEFAULT_CTA = {
  title: "Let's grow something worth looking up at.",
  text: "Tell us what you are building. You will hear back from a founder within a day, with a plan and a price.",
  button: "Send a message",
}

export const DEFAULT_FOOTER = {
  columns: [
    { title: "Studio", links: [{ label: "Work", href: "#work" }, { label: "Services", href: "#services" }, { label: "Process", href: "#process" }, { label: "Contact", href: "#contact" }] },
    { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Careers" }, { label: "Field notes" }, { label: "Press kit" }] },
    { title: "Elsewhere", links: [{ label: "LinkedIn" }, { label: "X" }, { label: "Dribbble" }, { label: "GitHub" }] },
  ],
  city: "Cairo",
  timeZone: "Africa/Cairo",
  note: "Made under the trees.",
}

export const SEASONS = {
  summer: { shadow: [20, 38, 12], mid: [74, 114, 22], lit: [170, 202, 56], glow: [228, 240, 140], twig: [42, 38, 26], accent: "#3d6a12", soft: "#c4dc52", shape: 0.42 },
  autumn: { shadow: [46, 20, 10], mid: [146, 62, 18], lit: [224, 138, 36], glow: [252, 210, 116], twig: [46, 30, 22], accent: "#a5451a", soft: "#f1b24a", shape: 0.5 },
  blossom: { shadow: [92, 44, 64], mid: [192, 102, 138], lit: [242, 176, 200], glow: [255, 230, 238], twig: [56, 38, 42], accent: "#a33a64", soft: "#f3b1c9", shape: 0.66 },
}

export const SKIES = {
  light: { stops: [[0, [100, 150, 208]], [0.55, [166, 202, 233]], [1, [212, 228, 241]]], sun: [0.56, 0.28, 255, 255, 250, 0.62], cloud: [255, 255, 255, 0.9], haze: [194, 216, 236], stars: 0, leaf: 1 },
  dark: { stops: [[0, [8, 14, 34]], [0.55, [26, 40, 84]], [1, [74, 60, 108]]], sun: [0.5, 0.92, 240, 150, 112, 0.42], cloud: [150, 140, 196, 0.32], haze: [34, 46, 84], stars: 1, leaf: 0.36 },
}

/** Four depth layers, far to near. `reach` is where the leaves start, in units of the half-box ellipse. */
export const LAYERS = [
  { reach: 0.6, band: 0.52, leaf: 0.011, twigs: 9, masses: 170, per: 26, haze: 0.44, blur: 0.5, res: 1.25 },
  { reach: 0.72, band: 0.58, leaf: 0.016, twigs: 8, masses: 135, per: 26, haze: 0.22, blur: 0, res: 1.25 },
  { reach: 0.86, band: 0.66, leaf: 0.023, twigs: 7, masses: 105, per: 24, haze: 0.08, blur: 0, res: 1 },
  { reach: 1.02, band: 0.86, leaf: 0.036, twigs: 6, masses: 82, per: 22, haze: 0, blur: 2.2, res: 0.8 },
]
