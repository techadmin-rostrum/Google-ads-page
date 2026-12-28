import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ESSAY_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";
import { useInViewOnce, useMinWidth } from "@/lib/viewport";

type EssayCardData = (typeof ESSAY_CONTENT.cards)[number];

const LAST_INDEX = ESSAY_CONTENT.cards.length - 1;
const AUTOPLAY_HOLD_MS = 1800;
const SLIDE_MS = 1400;
const DESKTOP_PAST_SLOT = 321.595 + 20;

function EssayCard({
  card,
  active,
  past,
}: {
  card: EssayCardData;
  active: boolean;
  past: boolean;
}) {
  return (
    <div
      className={cn("essay-item", active && "is-active", past && "is-past", !active && !past && "is-upcoming")}
      aria-hidden={past}
    >
      <div className="essay-dash" aria-hidden>
        <img src={ESSAY_CONTENT.dash} alt="" />
      </div>

      <article className="essay-card">
        <div className="essay-card-body">
          <img
            src={active ? ESSAY_CONTENT.ellipse : ESSAY_CONTENT.ellipseSm}
            alt=""
            className="essay-card-glow"
          />
          <div className="essay-card-copy">
            <h3 className="essay-card-title">{card.title}</h3>
            <img src={active ? ESSAY_CONTENT.rule : ESSAY_CONTENT.ruleSm} alt="" className="essay-card-rule" />
            <ul className="essay-card-points">
              {card.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="essay-phase">
          <span className="essay-phase-label">{card.phase}</span>
        </p>
      </article>
    </div>
  );
}

export function EssayStrategy() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [slideWidth, setSlideWidth] = useState(0);
  const { ref: viewportRef, seen } = useInViewOnce<HTMLElement>(0.35);
  const slideRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);
  const isDesktop = useMinWidth(768);
  const pointerStart = useRef<number | null>(null);
  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = slideRef.current;
    if (!el) return;

    const update = () => setSlideWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number, manual = false) => {
    const next = Math.max(0, Math.min(LAST_INDEX, index));
    if (manual) setAutoplay(false);
    if (next === active || lockRef.current) return;
    lockRef.current = true;
    setActive(next);
    window.setTimeout(() => {
      lockRef.current = false;
    }, reduceMotion ? 0 : SLIDE_MS);
  };

  const trackOffset = isDesktop ? active * DESKTOP_PAST_SLOT : active * slideWidth;

  useEffect(() => {
    if (!seen || !autoplay || reduceMotion || active >= LAST_INDEX) return;

    const timeout = window.setTimeout(() => {
      goTo(active + 1);
    }, active === 0 ? AUTOPLAY_HOLD_MS : SLIDE_MS + AUTOPLAY_HOLD_MS);

    return () => window.clearTimeout(timeout);
  }, [active, autoplay, reduceMotion, seen]);

  return (
    <section
      id="essay"
      ref={viewportRef}
      className="essay-section scroll-mt-[120px] bg-[#fffcf7]"
    >
      <div className="essay-heading-wrap">
        <SectionHeading underlineWidth={168}>{ESSAY_CONTENT.title}</SectionHeading>
        <p className="essay-intro">{ESSAY_CONTENT.intro}</p>
      </div>

      <div
        className="essay-carousel"
        style={{ ["--essay-slide" as string]: `${slideWidth}px` }}
        onPointerDown={(event) => {
          pointerStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStart.current == null) return;
          const delta = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(delta) < 40) return;
          goTo(delta < 0 ? active + 1 : active - 1, true);
        }}
      >
        <button
          type="button"
          aria-label="Previous essay phase"
          disabled={active === 0}
          onClick={() => goTo(active - 1, true)}
          className="essay-arrow essay-arrow-prev"
        >
          <img src={ESSAY_CONTENT.arrowPrev} alt="" />
        </button>

        <div className="essay-viewport" ref={slideRef}>
          <div
            className="essay-track"
            style={{ transform: `translateX(-${trackOffset}px)` }}
          >
            {ESSAY_CONTENT.cards.map((card, index) => (
              <EssayCard
                key={card.id}
                card={card}
                active={index === active}
                past={index < active}
              />
            ))}
            <p className={cn("essay-closing", active === LAST_INDEX && "is-visible")}>{ESSAY_CONTENT.closing}</p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Next essay phase"
          disabled={active === LAST_INDEX}
          onClick={() => goTo(active + 1, true)}
          className="essay-arrow essay-arrow-next"
        >
          <img src={ESSAY_CONTENT.arrowNext} alt="" />
        </button>
      </div>
    </section>
  );
}
