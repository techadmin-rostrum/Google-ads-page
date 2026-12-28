import { useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from "react";

import { cn } from "@/lib/utils";
import { useInView, useMinWidth } from "@/lib/viewport";

const logo = (file: string) => `${import.meta.env.BASE_URL}images/marquee/${file}`;

/** Dubai gallery row travels its own width in this many seconds. */
export const GALLERY_LOOP_SECONDS = 25;

/** Dubai gallery image aspects, in the same order as that landing page. */
const GALLERY_ASPECTS: [number, number][] = [
  [1200, 800],
  [1071, 800],
  [1200, 800],
  [1371, 800],
  [1199, 800],
  [600, 800],
  [1277, 800],
  [1343, 800],
  [1422, 800],
  [1067, 800],
  [1199, 800],
  [1067, 800],
  [600, 800],
];

const LOGOS: { file: string; alt: string }[] = [
  { file: "mit.png", alt: "Massachusetts Institute of Technology" },
  { file: "stanford.png", alt: "Stanford University" },
  { file: "harvard.png", alt: "Harvard University" },
  { file: "princeton.png", alt: "Princeton University" },
  { file: "yale.png", alt: "Yale University" },
  { file: "penn.png", alt: "University of Pennsylvania" },
  { file: "columbia.png", alt: "Columbia University" },
  { file: "cornell.png", alt: "Cornell University" },
  { file: "chicago.png", alt: "University of Chicago" },
  { file: "duke.png", alt: "Duke University" },
  { file: "ucla.png", alt: "UCLA" },
  { file: "berkeley.png", alt: "University of California, Berkeley" },
  { file: "cmu.png", alt: "Carnegie Mellon University" },
  { file: "northwestern.png", alt: "Northwestern University" },
  { file: "michigan.png", alt: "University of Michigan" },
  { file: "oxford.png", alt: "University of Oxford" },
  { file: "cambridge.png", alt: "University of Cambridge" },
  { file: "imperial.png", alt: "Imperial College London" },
  { file: "ucl.png", alt: "University College London" },
  { file: "kings.png", alt: "King's College London" },
  { file: "edinburgh.png", alt: "University of Edinburgh" },
  { file: "manchester.png", alt: "University of Manchester" },
  { file: "nus.png", alt: "National University of Singapore" },
  { file: "tse.png", alt: "Toulouse School of Economics" },
  { file: "melbourne.png", alt: "University of Melbourne" },
  { file: "sydney.png", alt: "University of Sydney" },
  { file: "toronto.png", alt: "University of Toronto" },
  { file: "mcgill.png", alt: "McGill University" },
  { file: "ubc.png", alt: "University of British Columbia" },
];

export function dubaiGalleryWidth(desktop: boolean) {
  const height = desktop ? 300 : 168;
  const gap = 24;
  const images = GALLERY_ASPECTS.reduce((sum, [width, aspectHeight]) => {
    return sum + height * (width / aspectHeight);
  }, 0);
  return images + gap * GALLERY_ASPECTS.length;
}

function LogoTrack({ rowRef }: { rowRef?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={rowRef}
      className="flex shrink-0 items-center gap-[24px] pr-[24px] md:gap-[35px] md:pr-[35px]"
    >
      {LOGOS.map((item) => (
        <img
          key={item.file}
          src={logo(item.file)}
          alt={item.alt}
          className="h-10! w-auto! max-w-none! shrink-0 object-contain md:h-[55px]!"
        />
      ))}
    </div>
  );
}

export function LogoMarquee({ className }: { className?: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { ref: viewportRef, inView } = useInView<HTMLDivElement>("200px");
  const desktop = useMinWidth(768);
  const [duration, setDuration] = useState<number | null>(null);
  const trackStyle = {
    "--marquee-duration": duration ? `${duration}s` : "25s",
    "--marquee-play": duration && inView ? "running" : "paused",
  } as CSSProperties;

  useLayoutEffect(() => {
    let settled = false;

    const measure = () => {
      if (settled) return;
      const logoRow = rowRef.current;
      if (!logoRow) return;

      const pending = [...logoRow.querySelectorAll("img")];
      if (pending.some((img) => !img.complete || img.naturalWidth === 0)) return;

      const logoW = logoRow.offsetWidth;
      const galleryW = dubaiGalleryWidth(desktop);
      if (logoW === 0 || galleryW === 0) return;

      settled = true;
      setDuration((logoW / galleryW) * GALLERY_LOOP_SECONDS);
    };

    measure();
    const imgs = [...(rowRef.current?.querySelectorAll("img") ?? [])];
    imgs.forEach((img) => img.addEventListener("load", measure));
    return () => {
      settled = true;
      imgs.forEach((img) => img.removeEventListener("load", measure));
    };
  }, [desktop]);

  return (
    <div
      className={cn(
        "relative z-10 flex h-[80px] w-full items-center overflow-hidden shadow-[0px_6px_4.3px_0px_rgba(0,0,0,0.25)] md:h-[109px]",
        className,
      )}
      ref={viewportRef}
      data-logo-marquee
      style={{ backgroundColor: "#FCF1EE" }}
    >
      <div className="flex w-max">
        <div className="marquee-track flex shrink-0" style={trackStyle}>
          <LogoTrack rowRef={rowRef} />
        </div>
        <div className="marquee-track flex shrink-0" aria-hidden style={trackStyle}>
          <LogoTrack />
        </div>
      </div>
    </div>
  );
}
