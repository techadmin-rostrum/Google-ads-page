import { useEffect, useRef, useState } from "react";
import { JOURNEYS_CONTENT } from "@/constants/landing";
import { useInView } from "@/lib/viewport";

const PLAY_SRC = {
  large: JOURNEYS_CONTENT.playLarge,
  medium: JOURNEYS_CONTENT.playMedium,
  small: JOURNEYS_CONTENT.playSmall,
} as const;

const PREVIEW_SECONDS = 10;
const INSTAGRAM_HOLD_MS = 5000;

type VideoCard = Extract<(typeof JOURNEYS_CONTENT.columns)[number][number], { type: "video" }>;

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="journey-video-insta-icon">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.15" cy="6.85" r="1.05" fill="currentColor" />
    </svg>
  );
}

function JourneyVideo({ card }: { card: VideoCard }) {
  const { ref, inView } = useInView<HTMLElement>("0px");
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewDoneRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [showInstagram, setShowInstagram] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!inView || showInstagram) {
      video.pause();
      return;
    }

    video.muted = true;
    if (video.currentTime >= PREVIEW_SECONDS) video.currentTime = 0;
    void video.play().catch(() => setPlaying(false));
  }, [inView, showInstagram]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const finishPreview = () => {
      if (previewDoneRef.current) return;
      previewDoneRef.current = true;
      video.pause();
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.min(PREVIEW_SECONDS, video.duration);
      }
      setPlaying(false);
      setShowInstagram(true);
    };

    const onTimeUpdate = () => {
      if (video.currentTime >= PREVIEW_SECONDS) finishPreview();
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", finishPreview);
    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", finishPreview);
    };
  }, []);

  useEffect(() => {
    if (!showInstagram || !inView) return;

    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      previewDoneRef.current = false;
      if (video) video.currentTime = 0;
      setShowInstagram(false);
    }, INSTAGRAM_HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [showInstagram, inView]);

  return (
    <article ref={ref} className={`journey-video ${card.frameClass}`}>
      <video
        ref={videoRef}
        src={card.video}
        poster={card.image}
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {playing || showInstagram ? null : (
        <img src={PLAY_SRC[card.play]} alt="" className={`journey-play journey-play-${card.play}`} />
      )}
      {showInstagram ? (
        <div className="journey-video-cta">
          <a
            className="journey-video-insta font-satoshi"
            href={JOURNEYS_CONTENT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${card.name} on Rostrum Instagram`}
          >
            <InstagramMark />
            Watch on Instagram
          </a>
        </div>
      ) : null}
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
                        <span className={`journey-photo ${card.photoClass}`}>
                          <img src={card.image} alt={card.imageAlt} />
                        </span>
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
