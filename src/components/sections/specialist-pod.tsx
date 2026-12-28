import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { POD_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";

type PodCardData = (typeof POD_CONTENT.cards)[number];

const SWIPE_THRESHOLD = 72;

function PodCard({ card }: { card: PodCardData }) {
  return (
    <article className="pod-card relative flex h-full flex-col overflow-hidden rounded-[24px] border-[1.5px] border-[#1b3277] bg-[#fffcf7] md:flex-row md:items-center md:rounded-[30px] lg:rounded-[40px]">
      <div className="flex min-w-0 flex-1 flex-col justify-center px-6 pt-7 pb-5 md:px-10 md:py-8 lg:px-[63px]">
        <p className="pod-number font-editorial text-[72px] font-extrabold leading-none text-[#cd1d47] md:text-[96px] lg:text-[128px]">
          {card.number}
        </p>
        <div className="mt-3 h-px w-full max-w-[280px] bg-[#1f3a8a] md:mt-4 md:max-w-[368px]" />
        <h3 className="mt-4 font-satoshi text-[26px] font-bold leading-[1.1] tracking-[-0.02em] text-[#13224e] md:mt-5 md:text-[32px] lg:text-[38.5px]">
          {card.title}
        </h3>
        <p className="mt-3 max-w-[330px] font-satoshi text-[16px] font-normal leading-[1.15] text-black md:text-[22px] lg:text-[27.8px]">
          {card.description}
        </p>
      </div>

      <div className="relative mx-4 mb-5 aspect-[646/536] overflow-hidden rounded-[22px] md:mx-0 md:mr-12 md:mb-0 md:h-[calc(100%-48px)] md:w-[46%] md:max-w-[540px] md:shrink-0 md:rounded-[30px] lg:mr-16">
        <img
          src={card.image}
          alt={card.imageAlt}
          draggable={false}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </article>
  );
}

function stackStyle(
  cardIndex: number,
  activeIndex: number,
  dragY: number,
  cardHeight: number
): CSSProperties {
  const relative = cardIndex - activeIndex;
  const height = Math.max(cardHeight, 1);
  const drop = dragY > 0 ? Math.min(1, dragY / height) : 0;

  if (relative < -1 || relative > 1) {
    return {
      opacity: 0,
      pointerEvents: "none",
      transform: "translateY(0)",
      zIndex: 0,
    };
  }

  if (relative === -1) {
    return {
      opacity: drop > 0 ? 1 : 0,
      pointerEvents: "none",
      transform: `translateY(${-height + Math.max(dragY, 0)}px)`,
      zIndex: 30,
    };
  }

  if (relative === 0) {
    return {
      opacity: 1,
      pointerEvents: "auto",
      transform: `translateY(${Math.min(dragY, 0)}px)`,
      zIndex: 20,
    };
  }

  return {
    opacity: 1,
    pointerEvents: "none",
    transform: "translateY(0)",
    zIndex: 10,
  };
}

export function SpecialistPod() {
  const cards = POD_CONTENT.cards;
  const lastIndex = cards.length - 1;
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef(0);
  const dragYRef = useRef(0);
  const draggingRef = useRef(false);
  const activeIndexRef = useRef(0);
  const wheelLock = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [cardHeight, setCardHeight] = useState(468);

  activeIndexRef.current = activeIndex;
  dragYRef.current = dragY;

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex(Math.max(0, Math.min(lastIndex, nextIndex)));
      dragYRef.current = 0;
      draggingRef.current = false;
      setDragY(0);
      setDragging(false);
    },
    [lastIndex]
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const card = viewport.querySelector<HTMLElement>(".pod-card");
      if (card) setCardHeight(card.getBoundingClientRect().height);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const index = activeIndexRef.current;
      const goingNext = event.deltaY > 0;
      if ((goingNext && index >= lastIndex) || (!goingNext && index <= 0)) return;

      event.preventDefault();
      if (wheelLock.current) return;
      wheelLock.current = true;
      goTo(index + (goingNext ? 1 : -1));
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 620);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [goTo, lastIndex]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartY.current = event.clientY;
    draggingRef.current = true;
    setDragging(true);
    setDragY(0);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const nextDrag = event.clientY - dragStartY.current;
    const index = activeIndexRef.current;
    const resisted =
      (index === 0 && nextDrag > 0) || (index === lastIndex && nextDrag < 0)
        ? nextDrag * 0.28
        : nextDrag;
    dragYRef.current = resisted;
    setDragY(resisted);
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const delta = dragYRef.current;
    const index = activeIndexRef.current;
    if (delta <= -SWIPE_THRESHOLD && index < lastIndex) {
      goTo(index + 1);
      return;
    }
    if (delta >= SWIPE_THRESHOLD && index > 0) {
      goTo(index - 1);
      return;
    }
    setDragY(0);
    setDragging(false);
  };

  return (
    <section
      id="pod"
      className="bg-[#fffcf7] px-4 text-[#2a2a2a] sm:px-8 md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading underlineWidth={213}>{POD_CONTENT.title}</SectionHeading>

        <div className="mt-8 max-w-[1207px] md:mt-10">
          <p className="font-satoshi text-[18px] font-black italic leading-normal text-[#2a2a2a] md:text-[24px]">
            {POD_CONTENT.lead}
          </p>
          <p className="mt-1 font-satoshi text-[16px] font-medium leading-normal text-[#2a2a2a] md:text-[20px]">
            {POD_CONTENT.intro}
          </p>
        </div>

        <div className="mt-8 text-center md:mt-10">
          <p className="font-display text-[28px] font-medium italic leading-[0.95] tracking-[-0.02em] text-[#ce1f48] md:text-[37.7px]">
            {POD_CONTENT.podTitle}
          </p>
          <p className="mt-3 font-satoshi text-[16px] font-bold italic leading-normal text-[#2a2a2a] md:text-[24px]">
            {POD_CONTENT.podLead}
          </p>
        </div>

        <div className="relative mx-auto mt-8 w-full max-w-[1204.5px] md:mt-10">
          <div
            ref={viewportRef}
            className={cn("pod-viewport", dragging && "is-dragging")}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            {cards.map((card, cardIndex) => (
              <div
                key={card.id}
                className={cn("pod-slide", !dragging && "is-settling")}
                style={stackStyle(cardIndex, activeIndex, dragY, cardHeight)}
                aria-hidden={cardIndex !== activeIndex}
              >
                <PodCard card={card} />
              </div>
            ))}
          </div>

          <div
            className="relative z-40 mt-4 flex items-center justify-center gap-2 md:absolute md:top-1/2 md:right-5 md:mt-0 md:-translate-y-1/2 md:flex-col md:gap-[6px]"
            role="tablist"
            aria-label="Specialist pod cards"
          >
            {cards.map((card, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${card.number} ${card.title}`}
                  onClick={() => goTo(index)}
                  className={cn(
                    "rounded-full transition-[width,height,background-color] duration-300",
                    active ? "size-[9px] bg-[#cd1d47] md:size-3" : "size-[6px] bg-[#d9d3cc] md:size-2 md:bg-[#eae6e2]"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
