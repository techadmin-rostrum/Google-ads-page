import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PILLARS_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";

type PillarCardData = (typeof PILLARS_CONTENT.cards)[number];

function PillarCard({ card }: { card: PillarCardData }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${card.label}: ${card.title}`}
      onClick={() => {
        if (!window.matchMedia("(hover: hover)").matches) {
          setFlipped((value) => !value);
        }
      }}
      className={cn(
        "pillar-card group relative mx-auto block h-[300px] w-full max-w-[448px] text-left md:h-[340px]",
        flipped && "is-flipped"
      )}
    >
      <div className="pillar-card-inner relative h-full w-full">
        <div className="pillar-card-face pillar-card-front absolute inset-0 overflow-hidden rounded-[15.3px] bg-[#153389]">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-6 -left-24 h-[280px] w-[360px] rotate-[22deg] rounded-full bg-white/10 blur-2xl"
          />
          <p className="absolute top-[20px] left-1/2 w-full -translate-x-1/2 text-center font-satoshi text-[16px] font-bold tracking-[0.05em] text-white md:top-[25px] md:text-[24.4px]">
            {card.label}
          </p>
          <p className="pillar-gold-title absolute top-[68px] left-1/2 w-[min(313px,88%)] -translate-x-1/2 text-center font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:top-[93px] md:text-[40px] lg:text-[45px]">
            {card.title}
          </p>
          <div className="absolute bottom-[18px] left-1/2 -translate-x-1/2 md:bottom-[24px]">
            {card.iconIncludesTile ? (
              <img
                src={card.icon}
                alt=""
                className={`h-[78px] w-[90px] md:h-[101px] md:w-[113px] ${card.iconClass}`}
              />
            ) : (
              <div className="flex h-[68px] w-[80px] items-center justify-center rounded-[16px] bg-white shadow-[0px_2.46px_8.74px_0px_#00000040] md:h-[84px] md:w-[96px]">
                <img
                  src={card.icon}
                  alt=""
                  className={`h-[44px] w-[44px] md:h-[56px] md:w-[56px] ${card.iconClass}`}
                />
              </div>
            )}
          </div>
        </div>

        <div className="pillar-card-face pillar-card-back absolute inset-0 overflow-hidden rounded-[15.3px] bg-[#cd1d47] px-5 py-4 md:px-7 md:py-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-6 -left-24 h-[280px] w-[360px] rotate-[22deg] rounded-full bg-white/10 blur-2xl"
          />
          <p className="relative font-satoshi text-[16px] font-bold tracking-[0.05em] text-white md:text-[24px]">
            {card.label}
          </p>
          <p className="relative mt-2 font-display text-[16px] font-medium leading-[1.15] tracking-[-0.02em] text-white md:mt-3 md:text-[22px]">
            {card.backTitle}
          </p>
          <div className="relative mt-2 h-px w-full max-w-[325px] bg-[#f6b51f] md:mt-3" />
          <ul className="pillar-points relative mt-3 list-disc space-y-1.5 pl-5 font-satoshi text-[12.5px] font-medium leading-[1.2] tracking-[-0.02em] text-white md:space-y-2 md:text-[15px]">
            {card.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </button>
  );
}

export function Pillars() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  return (
    <section id="pillars" className="bg-[#fffcf7] px-4 text-[#2a2a2a] sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading>{PILLARS_CONTENT.title}</SectionHeading>

        <div className="mt-8 flex max-w-[1204px] flex-col gap-5 font-satoshi text-[16px] font-medium leading-normal text-[#2a2a2a] md:mt-10 md:gap-6 md:text-[20px]">
          {PILLARS_CONTENT.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="relative mx-auto mt-10 flex w-full max-w-[1278px] items-center justify-center gap-3 md:mt-12 md:gap-6">
          <button
            type="button"
            aria-label="Previous pillars"
            disabled={!canPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="hidden size-[49px] shrink-0 items-center justify-center disabled:opacity-40 md:flex"
          >
            <img src={PILLARS_CONTENT.arrow} alt="" className="size-[49px] rotate-180" />
          </button>

          <div className="min-w-0 flex-1 overflow-hidden md:max-w-[946px]" ref={emblaRef}>
            <div className="flex touch-pan-y gap-4 md:gap-[50px]">
              {PILLARS_CONTENT.cards.map((card) => (
                <div
                  key={card.id}
                  className="min-w-0 shrink-0 grow-0 basis-full md:basis-[calc((100%-50px)/2)]"
                >
                  <PillarCard card={card} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next pillars"
            disabled={!canNext}
            onClick={() => emblaApi?.scrollNext()}
            className="hidden size-[49px] shrink-0 items-center justify-center disabled:opacity-40 md:flex"
          >
            <img src={PILLARS_CONTENT.arrow} alt="" className="size-[49px]" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            aria-label="Previous pillars"
            disabled={!canPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="size-[49px] disabled:opacity-40"
          >
            <img src={PILLARS_CONTENT.arrow} alt="" className="size-[49px] rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Next pillars"
            disabled={!canNext}
            onClick={() => emblaApi?.scrollNext()}
            className="size-[49px] disabled:opacity-40"
          >
            <img src={PILLARS_CONTENT.arrow} alt="" className="size-[49px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
