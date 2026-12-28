import { CtaButton } from "@/components/ui/cta-button";
import { HERO_CONTENT } from "@/constants/landing";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate h-[min(640px,calc(100svh-90px))] min-h-[520px] overflow-hidden bg-[#152f7a] text-white md:h-[680px] md:min-h-0"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="absolute inset-0 size-full object-cover object-center md:hidden"
        />
        <div className="absolute top-0 left-1/2 hidden h-full w-[114.17%] -translate-x-1/2 overflow-hidden md:block">
          <img
            src={HERO_CONTENT.image}
            alt=""
            className="absolute top-[-50.27%] left-[-0.02%] h-[150.27%] w-[100.04%] max-w-none"
          />
        </div>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 top-[5%] h-[95%] bg-gradient-to-b from-[#0a112300] from-[2.258%] to-[#274189d9] to-[69.587%] md:top-[155.59px] md:h-[524.413px]"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-4 pb-10 md:block md:px-0 md:pb-0">
        <div className="flex w-full max-w-[340px] flex-col items-center gap-2 text-center md:absolute md:top-[290.28px] md:left-1/2 md:w-[min(804px,calc(100%-48px))] md:max-w-none md:-translate-x-1/2">
          <h1 className="font-display text-[28px] font-bold leading-none text-white md:text-[clamp(48px,5.7vw,82px)]">
            {HERO_CONTENT.titleLead}
            <span className="mt-1 block font-editorial text-[32px] font-extrabold italic leading-none tracking-[-0.02em] md:mt-0 md:text-[clamp(48px,5.75vw,82.77px)] md:leading-[1.25]">
              {HERO_CONTENT.titleAccent}
            </span>
          </h1>
          <div className="h-[2px] w-[273px] max-w-full bg-white md:w-full" />
          <p className="font-satoshi text-[16px] font-normal capitalize leading-[1.15] tracking-[-0.02em] text-white md:w-full md:text-[clamp(20px,2.22vw,32px)]">
            {HERO_CONTENT.subtitle}
          </p>
        </div>
        <div className="mt-6 md:absolute md:top-[571px] md:left-1/2 md:mt-0 md:-translate-x-1/2">
          <CtaButton
            label={HERO_CONTENT.ctaLabel}
            className="max-md:h-12 max-md:rounded-[12px] max-md:py-0 max-md:pl-5 max-md:pr-14 max-md:text-[16px]"
          />
        </div>
      </div>
    </section>
  );
}
