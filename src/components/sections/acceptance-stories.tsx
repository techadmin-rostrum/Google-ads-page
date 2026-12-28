import { SectionHeading } from "@/components/ui/section-heading";
import { STORIES_CONTENT } from "@/constants/landing";

export function AcceptanceStories() {
  return (
    <section id="stories" className="scroll-mt-[120px] bg-[#fffdf6] px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading underline="Acceptance Letter">{STORIES_CONTENT.title}</SectionHeading>

        <div className="stories-grid mt-16 md:mt-[88px]">
          {STORIES_CONTENT.cards.map((story) => (
            <article key={story.name} className="story-card">
              <div className="story-photo">
                <img src={story.image} alt={story.imageAlt} className={story.photoClass} />
              </div>
              <p className="story-name">
                <strong>{story.name},</strong> <em>{story.school}</em>
              </p>
              <p className="story-quote">{story.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
