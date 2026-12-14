import * as React from "react"
import TeamLanyardRail, { type LanyardMember } from "@/components/ui/team-lanyard-rail"
import { ScrollReveal } from "../motion"
import { Kicker, Split } from "../marks"
import { AR_TEAM_META, useLanguage } from "../i18n"

interface TeamSectionProps {
  uid: string
  brand: string
  still: boolean
  book: (from: string) => (e: React.MouseEvent) => void
  kickerNumber?: string
}

function makeTeam(brand: string): LanyardMember[] {
  return [
    {
      id: "ahmed-hussam",
      name: "Ahmed Hussam",
      role: "Software Engineer & Frontend",
      team: `${brand} · Engineering`,
      tone: 1,
      image: "/team/ahmed-hussam-home.webp",
      bio: "Turns fuzzy product ideas into fast, interactive web interfaces and 3D experiences.",
      tags: ["Frontend", "TypeScript", "Jan 2026"],
      links: [
        { label: "Email", href: "mailto:ahmedsteet600@gmail.com" },
        { label: "Portfolio", href: "https://ahmedhussam636.github.io/3D-portfolio/" },
      ],
    },
    {
      id: "ebrahim-khaled",
      name: "Ebrahim Khaled",
      role: "Co-Founder & Frontend",
      team: `${brand} · Leadership`,
      tone: 2,
      image: "/team/ebrahim-khaled.webp",
      bio: "Leads frontend architecture and product delivery, keeping every release sharp and fast.",
      tags: ["Co-Founder", "Frontend", "Jan 2026"],
      links: [
        { label: "Email", href: "mailto:ebrahiimkhaled5@gmail.com" },
        { label: "Portfolio", href: "https://ebrahiiiim-portfolio2.vercel.app" },
      ],
    },
    {
      id: "mahmoud-waleed",
      name: "Mahmoud Waleed",
      role: "UI & UX",
      team: `${brand} · Design`,
      tone: 3,
      image: "/team/mahmoud-waleed-home.webp",
      bio: "Crafts intuitive user journeys and clean design systems that turn complex flows into effortless products.",
      tags: ["UI/UX", "Figma", "Feb 2026"],
      links: [
        { label: "Email", href: "mailto:mahmoudwaleed433@gmail.com" },
        { label: "Process", href: "#process" },
      ],
    },
    {
      id: "omar-abd-el-raouf",
      name: "Omar Abd El Raouf",
      role: "Flutter",
      team: `${brand} · Mobile`,
      tone: 4,
      image: "/team/omar-abd-el-raouf.webp",
      bio: "Builds fast, polished cross-platform mobile apps with Flutter that feel native on every screen.",
      tags: ["Flutter", "Mobile", "Mar 2026"],
      links: [
        { label: "Email", href: "mailto:omarraouf1899@gmail.com" },
        { label: "Portfolio", href: "#work" },
      ],
    },
    {
      id: "mahmoud-elshafiy",
      name: "Mahmoud Elshafiy",
      role: "Backend .NET",
      team: `${brand} · Backend`,
      tone: 5,
      image: "/team/mahmoud-elshafiy.webp",
      bio: "Architects reliable .NET APIs and scalable backend systems that keep every product running smoothly.",
      tags: [".NET", "APIs", "Jan 2026"],
      links: [
        { label: "Email", href: "mailto:mahmoud.elshafiy294@gmail.com" },
        { label: "Services", href: "#services" },
      ],
    },
  ]
}

export function TeamSection({ uid, brand, still, kickerNumber = "08" }: TeamSectionProps) {
  const { isAr, dir } = useLanguage()

  const members = React.useMemo(() => {
    const base = makeTeam(brand)
    if (!isAr) return base
    const arMap = new Map(AR_TEAM_META.members.map((m) => [m.id, m]))
    return base.map((member) => {
      const ar = arMap.get(member.id)
      return ar
        ? {
            ...member,
            name: ar.name,
            role: ar.role,
            team: ar.team,
            bio: ar.bio,
            tags: ar.tags,
            links: ar.links,
          }
        : member
    })
  }, [brand, isAr])

  return (
    <section className="ovs-sec" data-sec="team" aria-labelledby={uid + "tm"}>
      <div className="ovs-wrap">
        <div className="ovs-head">
          <div>
            <Kicker n={kickerNumber} text={isAr ? AR_TEAM_META.kicker : "The crew"} />
            <span id={uid + "tm"}>
              <Split
                text={isAr ? AR_TEAM_META.title : "Senior people, small crew. Flip a badge to meet us."}
                className="ovs-h2"
              />
            </span>
          </div>
          <div className="ovs-head-side" data-rv>
            <p className="ovs-lede">
              {isAr
                ? AR_TEAM_META.lede
                : "Brush along the rail, pull a badge down, or click to flip it over and see what each person ships."}
            </p>
          </div>
        </div>
      </div>

      <ScrollReveal className="mt-6" y={34} duration={0.8}>
        <TeamLanyardRail
          items={members}
          caption={
            isAr
              ? AR_TEAM_META.caption
              : "Brush along the rail to meet someone, pull a badge down, click to flip it."
          }
          labels={isAr ? AR_TEAM_META.labels : undefined}
          dir={dir}
          autoplay={!still}
        />
      </ScrollReveal>
    </section>
  )
}
