import { useState } from "react";
import { CtaButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERTS_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";

type ExpertCardData = (typeof EXPERTS_CONTENT.cards)[number];

function ExpertCard({
  expert,
  active,
  onToggle,
}: {
  expert: ExpertCardData;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={cn("expert-slot", expert.placement)}>
      <article
        tabIndex={0}
        className={cn("expert-card", active && "is-active")}
        onClick={() => {
          if (!window.matchMedia("(hover: hover)").matches) {
            onToggle();
          }
        }}
      >
        <div className="expert-photo">
          <img
            src={expert.image}
            alt={expert.imageAlt}
            className={expert.photoClass}
          />
        </div>
        <div className="expert-copy">
          <h3 className="expert-name">{expert.name}</h3>
          <span className="expert-rule" aria-hidden>
            <img src={EXPERTS_CONTENT.rule} alt="" className="expert-rule-default" />
            <img src={EXPERTS_CONTENT.ruleHover} alt="" className="expert-rule-hover" />
          </span>
          <p className="expert-role">{expert.role}</p>
          <p className="expert-credential">{expert.credential}</p>
          <span className="expert-divider" aria-hidden>
            <img src={EXPERTS_CONTENT.divider} alt="" className="expert-divider-default" />
            <img src={EXPERTS_CONTENT.dividerHover} alt="" className="expert-divider-hover" />
          </span>
          <p className="expert-bio">{expert.bio}</p>
        </div>
      </article>
    </div>
  );
}

export function Experts() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="experts" className="experts-section scroll-mt-[120px] bg-[#fffcf7] px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading underlineWidth={288} className="pb-1">
          {EXPERTS_CONTENT.title}
        </SectionHeading>
        <p className="mt-3 font-satoshi text-[16px] font-normal leading-normal text-[#13224e] md:text-[19px]">
          {EXPERTS_CONTENT.intro}
        </p>

        <div className="expert-grid mt-10 md:mt-12">
          {EXPERTS_CONTENT.cards.map((expert) => (
            <ExpertCard
              key={expert.id}
              expert={expert}
              active={activeId === expert.id}
              onToggle={() => setActiveId((current) => (current === expert.id ? null : expert.id))}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center md:mt-16">
          <CtaButton
            label={EXPERTS_CONTENT.ctaLabel}
            href={EXPERTS_CONTENT.ctaHref}
            className="h-[72px] w-full max-w-[305px] rounded-[8.5px] text-[18px] tracking-[0.86px] shadow-[0px_4px_4px_0px_#00000040] md:h-[85px]"
          />
        </div>
      </div>
    </section>
  );
}
