import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TUTORING_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";

type TutoringCardData = (typeof TUTORING_CONTENT.cards)[number];

function TutoringCard({
  card,
  open,
  onToggle,
}: {
  card: TutoringCardData;
  open: boolean;
  onToggle: () => void;
}) {
  const isWhite = card.tone === "white";
  const chevron = isWhite
    ? open
      ? TUTORING_CONTENT.chevronDarkUp
      : TUTORING_CONTENT.chevronDarkDown
    : TUTORING_CONTENT.chevronLight;

  return (
    <article className={cn("tutoring-card", isWhite ? "tutoring-card-white" : "tutoring-card-blue", open && "is-open")}>
      <button
        type="button"
        className="tutoring-card-toggle"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="tutoring-card-title">{card.title}</span>
        <img
          src={chevron}
          alt=""
          className={cn("tutoring-card-chevron", !isWhite && open && "is-open")}
        />
      </button>

      <div className="tutoring-card-panel">
        <div className="tutoring-card-panel-inner">
          <img
            src={isWhite ? TUTORING_CONTENT.underlineBlue : TUTORING_CONTENT.underlineWhite}
            alt=""
            className="tutoring-card-rule"
          />

          <div className="tutoring-card-copy">
            {card.groups.map((group) => {
              const heading = "heading" in group ? group.heading : undefined;
              return (
                <div key={heading ?? card.id} className="tutoring-card-group">
                  {heading ? <h3>{heading}</h3> : null}
                  <ul>
                    {group.items.map((item) => {
                      const label = "label" in item ? item.label : undefined;
                      return (
                        <li key={`${label ?? ""}${item.text}`}>
                          {label ? <strong>{label}</strong> : null}
                          {label ? ` ${item.text}` : item.text}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {card.image ? (
            <img src={card.image} alt="" className={cn("tutoring-card-media", card.imageClass)} />
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Tutoring() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  return (
    <section id="tutoring" className="scroll-mt-[120px] bg-[#fffdf6] px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading underline="Strategic Preparation.">{TUTORING_CONTENT.title}</SectionHeading>
        <p className="mt-6 max-w-[1207px] font-satoshi text-[16px] font-medium leading-[1.35] text-[#2a2a2a] md:mt-10 md:text-[20px]">
          {TUTORING_CONTENT.intro}
        </p>

        <div className="mt-10 flex flex-col gap-4 md:mt-[70px] md:gap-[30px]">
          {TUTORING_CONTENT.cards.map((card) => (
            <TutoringCard
              key={card.id}
              card={card}
              open={openIds.includes(card.id)}
              onToggle={() =>
                setOpenIds((current) =>
                  current.includes(card.id) ? current.filter((id) => id !== card.id) : [...current, card.id],
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
