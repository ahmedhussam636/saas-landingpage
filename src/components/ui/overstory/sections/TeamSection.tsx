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
      image: "https://cdn.21st.dev/assets/mirror/01/0129a921379e99ffcfab45433afaff19fce694d988053594aca9f81bdc84030b.jpg",
      bio: "Turns fuzzy product ideas into calm, honest interfaces. Runs the Friday design crit.",
      tags: ["Design systems", "Jan 2026"],
      links: [{ label: "Email", href: "#contact" }, { label: "Portfolio", href: "#work" }],
    },
    {
      id: "ebrahim-khaled",
      name: "Ebrahim Khaled",
      role: "Co-Founder & Frontend",
      team: `${brand} · Leadership`,
      tone: 2,
      image: "https://cdn.21st.dev/assets/mirror/b3/b30528dd471f65d68c0a32c02007e30235fb6f0292b70cee0b8ce8efc65a0370.jpg",
      bio: "Keeps the build green and the on-call quiet. Happiest deleting old code.",
      tags: ["Platform", "Rust", "Jan 2026"],
      links: [{ label: "Email", href: "#contact" }, { label: "Work", href: "#work" }],
    },
    {
      id: "mahmoud-waleed",
      name: "Mahmoud Waleed",
      role: "UI & UX",
      team: `${brand} · Design`,
      tone: 3,
      image: "https://cdn.21st.dev/assets/mirror/31/3192d5cfd93963226a5f4c8a6a8cbc6913f975b44ac4e39299fe57ee85367f1e.jpg",
      bio: "Talks to five customers a week and writes the one-page plan everyone actually reads.",
      tags: ["Research", "Feb 2026"],
      links: [{ label: "Email", href: "#contact" }, { label: "Process", href: "#process" }],
    },
    {
      id: "omar-abd-elraouf",
      name: "Omar Abd-Elraouf",
      role: "Flutter",
      team: `${brand} · Mobile`,
      tone: 4,
      image: "https://cdn.21st.dev/assets/mirror/3c/3cfeb559f917fcbdf360c177307aff2a9ea4db2f283175f2079d152d8e66a16e.jpg",
      bio: "Sweats the last 10% of every animation. Ships fast interfaces that feel alive.",
      tags: ["GSAP", "Motion", "Mar 2026"],
      links: [{ label: "Email", href: "#contact" }, { label: "Portfolio", href: "#work" }],
    },
    {
      id: "mahmoud-el-shafiy",
      name: "Mahmoud El-Shafiy",
      role: "Backend .NET",
      team: `${brand} · Backend`,
      tone: 5,
      image: "https://cdn.21st.dev/assets/mirror/7c/7c4026ddb84a32bdc2c78f11ef8f6ba8f9f88e4f716c9d3c8bf06fb3690c9a7e.jpg",
      bio: "Keeps every sprint on track and makes sure onboarding feels effortless.",
      tags: ["Operations", "Jan 2026"],
      links: [{ label: "Email", href: "#contact" }, { label: "FAQ", href: "#faq" }],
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
