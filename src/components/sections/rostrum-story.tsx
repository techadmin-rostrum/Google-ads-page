import { SectionHeading } from "@/components/ui/section-heading";
import { STORY_CONTENT } from "@/constants/landing";

function StoryParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function StoryMedia() {
  return (
    <div className="mx-auto flex w-full max-w-[496px] flex-col gap-6 md:gap-10">
      <div className="relative aspect-[496/360] w-full overflow-hidden rounded-[20px] border-[4px] border-[#132e7d] md:rounded-[34px] md:border-[7px]">
        <img
          src={STORY_CONTENT.image}
          alt={STORY_CONTENT.imageAlt}
          className="absolute top-[-4.72%] left-[-6.65%] h-[111.68%] w-[113.24%] max-w-none"
        />
      </div>
      <div className="flex items-center gap-3 rounded-[12px] border border-[#132e7d] bg-white/10 py-3 pr-4 pl-3 md:gap-4 md:rounded-[16.5px] md:py-4 md:pr-8 md:pl-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ce1f48] md:size-[61px]">
          <img src={STORY_CONTENT.sparkle} alt="" className="h-6 w-6 md:h-9 md:w-[35px]" />
        </div>
        <p className="font-satoshi text-[13px] font-bold leading-normal tracking-[-0.02em] text-[#2b4695] md:text-[16.5px]">
          {STORY_CONTENT.quote}
        </p>
      </div>
    </div>
  );
}

export function RostrumStory() {
  const allParagraphs = [...STORY_CONTENT.intro, ...STORY_CONTENT.middle, STORY_CONTENT.closing];

  return (
    <section id="story" className="bg-[#fffcf7] px-4 text-[#2a2a2a] sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading>{STORY_CONTENT.title}</SectionHeading>

        <div className="mt-8 hidden gap-x-12 lg:grid lg:grid-cols-[minmax(0,652px)_minmax(0,496px)] lg:items-start lg:justify-between">
          <div className="font-satoshi text-[20px] font-medium leading-normal text-[#2a2a2a]">
            <StoryParagraphs paragraphs={allParagraphs} />
          </div>
          <div className="pt-1">
            <StoryMedia />
          </div>
        </div>

        <div className="mt-6 font-satoshi text-[16px] font-medium leading-normal text-[#2a2a2a] lg:hidden">
          <StoryParagraphs paragraphs={allParagraphs} />
          <div className="mt-6">
            <StoryMedia />
          </div>
        </div>
      </div>
    </section>
  );
}
