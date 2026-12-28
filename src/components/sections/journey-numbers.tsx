import { useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from "react";

import { CtaButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { NUMBERS_CONTENT } from "@/constants/landing";
import { useInView, useMinWidth } from "@/lib/viewport";
import { dubaiGalleryWidth, GALLERY_LOOP_SECONDS } from "./logo-marquee";

type StatCard = (typeof NUMBERS_CONTENT.rows)[number][number];

function cardLabel(label: StatCard["label"]) {
  return Array.isArray(label) ? label : [label];
}

function StatsTrack({
  cards,
  rowRef,
}: {
  cards: readonly StatCard[];
  rowRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={rowRef} className="stats-marquee-row">
      {cards.map((card) => (
        <article
          key={`${card.value}-${card.width}`}
          className="stats-marquee-card"
          style={{ ["--stats-card-width" as string]: `${card.width}px` }}
        >
          <p className="stats-marquee-value font-display">{card.value}</p>
          <p className="stats-marquee-label font-satoshi">
            {cardLabel(card.label).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </article>
      ))}
    </div>
  );
}

function StatsMarqueeRow({
  cards,
  offset = 0,
}: {
  cards: readonly StatCard[];
  offset?: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { ref: viewportRef, inView } = useInView<HTMLDivElement>("200px");
  const desktop = useMinWidth(768);
  const [duration, setDuration] = useState<number | null>(null);
  const trackStyle = {
    "--marquee-duration": duration ? `${duration}s` : "25s",
    "--marquee-play": duration && inView ? "running" : "paused",
  } as CSSProperties;

  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const row = rowRef.current;
      if (!row) return;
      const rowW = row.offsetWidth;
      const galleryW = dubaiGalleryWidth(desktop);
      if (rowW === 0 || galleryW === 0) return;
      setDuration((rowW / galleryW) * GALLERY_LOOP_SECONDS);
    };

    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
    };
  }, [desktop, cards]);

  return (
    <div
      ref={viewportRef}
      className="stats-marquee"
      data-stats-marquee
      style={offset ? { paddingLeft: offset } : undefined}
    >
      <div className="flex w-max">
        <div className="marquee-track flex shrink-0" style={trackStyle}>
          <StatsTrack cards={cards} rowRef={rowRef} />
        </div>
        <div className="marquee-track flex shrink-0" aria-hidden style={trackStyle}>
          <StatsTrack cards={cards} />
        </div>
      </div>
    </div>
  );
}

export function JourneyNumbers() {
  return (
    <section id="numbers" className="stats-section">
      <div className="stats-heading-wrap">
        <SectionHeading>{NUMBERS_CONTENT.title}</SectionHeading>
      </div>

      <div className="stats-rows">
        <StatsMarqueeRow cards={NUMBERS_CONTENT.rows[0]} />
        <StatsMarqueeRow cards={NUMBERS_CONTENT.rows[1]} offset={16} />
      </div>

      <div className="stats-cta-wrap">
        <CtaButton
          label={NUMBERS_CONTENT.ctaLabel}
          className="stats-cta h-[72px] w-full max-w-[305px] whitespace-nowrap rounded-[8.5px] text-[18px] tracking-[0.86px] shadow-[0px_4px_4px_0px_#00000040] md:h-[85px]"
        />
      </div>
    </section>
  );
}
