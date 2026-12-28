import { useEffect, useRef, useState } from "react";
import { JOURNEYS_CONTENT } from "@/constants/landing";
import { useInView } from "@/lib/viewport";

const PLAY_SRC = {
  large: JOURNEYS_CONTENT.playLarge,
  medium: JOURNEYS_CONTENT.playMedium,
  small: JOURNEYS_CONTENT.playSmall,
} as const;

type VideoCard = Extract<(typeof JOURNEYS_CONTENT.columns)[number][number], { type: "video" }>;

function JourneyVideo({ card }: { card: VideoCard }) {
  const { ref, inView } = useInView<HTMLAnchorElement>("0px");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!inView) {
      video.pause();
      return;
    }

    video.muted = true;
    void video.play().catch(() => setPlaying(false));
  }, [inView]);

  return (
    <article className={`journey-video ${card.frameClass}`}>
      <a
        ref={ref}
        className="journey-video-hit"
        href={JOURNEYS_CONTENT.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${card.name} on Rostrum Instagram`}
      >
        <video
          ref={videoRef}
          src={card.video}
          poster={card.image}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        {playing ? null : (
          <img src={PLAY_SRC[card.play]} alt="" className={`journey-play journey-play-${card.play}`} />
        )}
      </a>
    </article>
  );
}

export function StudentJourneys() {
  return (
    <section id="journeys" className="scroll-mt-[120px] bg-[#fffdf6] px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1288px]">
        <h2 className="journey-heading font-editorial">{JOURNEYS_CONTENT.title}</h2>

        <div className="journeys-grid">
          {JOURNEYS_CONTENT.columns.map((column, columnIndex) => (
            <div key={columnIndex} className="journeys-col">
              {column.map((card, cardIndex) =>
                card.type === "video" ? (
                  <JourneyVideo key={`${card.name}-${cardIndex}`} card={card} />
                ) : (
                  <article key={`${card.name}-${cardIndex}`} className={`journey-quote-card journey-quote-${card.size}`}>
                    <p className="journey-quote font-display">{card.quote}</p>
                    <div className="journey-person">
                      <div className="journey-avatar">
                        <img src={JOURNEYS_CONTENT.ring} alt="" className="journey-avatar-ring" />
                        <img src={card.image} alt={card.imageAlt} className={card.photoClass} />
                      </div>
                      <div className="journey-name font-satoshi">
                        <strong>{card.name}</strong>
                        <p className="journey-school">
                          <img src={card.logo} alt="" className={card.logoClass} />
                          <em>{card.school}</em>
                        </p>
                      </div>
                    </div>
                  </article>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
