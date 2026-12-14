import * as React from "react";
import { SAAS_FOUNDER_TESTIMONIALS, Testimonials3D } from "@/components/ui/3d-testimonials";
import { AR_TESTIMONIALS_META, useLanguage } from "../i18n";
import { ScrollReveal } from "../motion";
import { Arrow, Kicker, Magnet, Split } from "../marks";

interface TestimonialsSectionProps {
  uid: string;
  still: boolean;
  book: (from: string) => (e: React.MouseEvent) => void;
  kickerNumber?: string;
}

export function TestimonialsSection({
  uid,
  still,
  book,
  kickerNumber = "06",
}: TestimonialsSectionProps) {
  const { isAr, dir } = useLanguage();

  return (
    <section
      className="ovs-sec"
      data-sec="testimonials"
      aria-labelledby={uid + "tsm"}
    >
      <div className="ovs-wrap">
        <div className="ovs-head">
          <div>
            <Kicker n={kickerNumber} text={isAr ? AR_TESTIMONIALS_META.kicker : "Client stories"} />
            <span id={uid + "tsm"}>
              <Split
                text={isAr ? AR_TESTIMONIALS_META.title : "Founders who shipped faster with Codly."}
                className="ovs-h2"
              />
            </span>
          </div>
          <div className="ovs-head-side" data-rv>
            <p className="ovs-lede">
              {isAr
                ? AR_TESTIMONIALS_META.lede
                : "Verified outcomes from SaaS and AI teams that swapped multi-month handoffs for one senior design and engineering crew."}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnet
                className="ovs-btn ovs-btn-dark"
                href="#contact"
                onClick={book("testimonials")}
              >
                <span>{isAr ? AR_TESTIMONIALS_META.cta : "Start your build"}</span>
                <Arrow />
              </Magnet>
            </div>
          </div>
        </div>

        <ScrollReveal y={28} duration={0.75}>
          <Testimonials3D
            still={still}
            dir={dir}
            items={isAr ? AR_TESTIMONIALS_META.items : SAAS_FOUNDER_TESTIMONIALS}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
