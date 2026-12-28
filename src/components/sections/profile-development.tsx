import { SectionHeading } from "@/components/ui/section-heading";
import { PROFILE_CONTENT } from "@/constants/landing";

function ProfileCard({
  title,
  icon,
  iconClass,
}: {
  title: string;
  icon: string;
  iconClass: string;
}) {
  return (
    <article className="profile-card flex min-h-[320px] flex-col justify-between rounded-[24px] border-[3px] border-[#cd1d47] bg-[#fffcf7] p-6 md:min-h-[400px] md:p-[42px]">
      <ul className="list-disc pl-8 font-satoshi text-[16px] font-medium leading-[1.2] text-[#263b74] md:pl-[62px] md:text-[22px]">
        {PROFILE_CONTENT.bullets.map((bullet, index) => (
          <li key={bullet} className={index === 0 ? "mb-5 md:mb-7" : undefined}>
            {bullet}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-end gap-4 md:mt-0 md:gap-5">
        <div className="flex size-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border-2 border-[#263b74] md:size-[57px] md:rounded-[18px] md:border-[2.036px]">
          <img src={icon} alt="" className={`${iconClass} max-w-none object-contain`} />
        </div>
        <h3 className="font-display text-[28px] font-bold leading-[1.15] text-[#263b74] md:text-[36px] lg:text-[43.826px]">
          {title}
        </h3>
      </div>
    </article>
  );
}

export function ProfileDevelopment() {
  return (
    <section id="profile" className="bg-[#fffdf6] px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading>{PROFILE_CONTENT.title}</SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-x-[46px] md:gap-y-[73px]">
          {PROFILE_CONTENT.cards.map((card) => (
            <ProfileCard
              key={card.id}
              title={card.title}
              icon={card.icon}
              iconClass={card.iconClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
