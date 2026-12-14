import * as React from "react"
import TeamLanyardRail, { type LanyardMember } from "@/components/ui/team-lanyard-rail"
import { ScrollReveal } from "../motion"
import { Kicker, Split } from "../marks"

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
      image: "/team/ahmed-hussam-home.jpg",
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
      image: "/team/ebrahim-khaled.jpg",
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
      image: "/team/mahmoud-waleed-home.jpg",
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
      image: "/team/omar-abd-el-raouf.jpg",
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
      image: "/team/mahmoud-elshafiy.jpg",
      bio: "Architects reliable .NET APIs and scalable backend systems that keep every product running smoothly.",
      tags: [".NET", "APIs", "Jan 2026"],
      links: [
        { label: "Email", href: "mailto:mahmoud.elshafiy294@gmail.com" },
        { label: "Services", href: "#services" },
      ],
    },
  ]
}

export function TeamSection({ uid, brand, still, book, kickerNumber = "08" }: TeamSectionProps) {
  const members = React.useMemo(() => makeTeam(brand), [brand])

  return (
    <section className="ovs-sec" data-sec="team" aria-labelledby={uid + "tm"}>
      <div className="ovs-wrap">
        <div className="ovs-head">
          <div>
            <Kicker n={kickerNumber} text="The crew" />
            <span id={uid + "tm"}>
              <Split text="Senior people, small crew. Flip a badge to meet us." className="ovs-h2" />
            </span>
          </div>
          <div className="ovs-head-side" data-rv>
            <p className="ovs-lede">
              Brush along the rail, pull a badge down, or click to flip it over and see what each person ships.
            </p>
          </div>
        </div>
      </div>

      <ScrollReveal className="mt-6" y={34} duration={0.8}>
        <TeamLanyardRail
          items={members}
          caption="Brush along the rail to meet someone, pull a badge down, click to flip it."
          autoplay={!still}
        />
      </ScrollReveal>
    </section>
  )
}
