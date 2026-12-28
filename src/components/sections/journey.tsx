import { SectionHeading } from "@/components/ui/section-heading";
import { JOURNEY_CONTENT } from "@/constants/landing";
import { cn } from "@/lib/utils";
import { useInViewOnce } from "@/lib/viewport";

type ConnectorKind = "first" | "middle" | "last";

function JourneyConnector({ kind }: { kind: ConnectorKind }) {
  const connector =
    kind === "first"
      ? {
          className: "journey-connector journey-connector-first",
          viewBox: "0 0 163.5 29.5",
          d: "M163.5 0.5H20.5C9.45431 0.5 0.5 9.45431 0.5 20.5V29.5",
        }
      : kind === "last"
        ? {
            className: "journey-connector journey-connector-last",
            viewBox: "0 0 154.5 21.5",
            d: "M154.5 21H20.5C9.4543 21 0.5 12.04569 0.5 1V0",
          }
        : {
            className: "journey-connector journey-connector-middle",
            viewBox: "0 0 168.5 19.5",
            d: "M168.5 0.5H19.5C9.00659 0.5 0.5 9.00659 0.5 19.5",
          };

  return (
    <svg
      className={connector.className}
      viewBox={connector.viewBox}
      preserveAspectRatio="none"
      overflow="visible"
      fill="none"
      aria-hidden
    >
      <path d={connector.d} stroke="#CD1D47" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Journey() {
  const { ref, seen } = useInViewOnce<HTMLElement>(0.12);

  return (
    <section
      id="journey"
      ref={ref}
      className={cn(
        "journey-section bg-[#fffcf7] px-4 text-[#2a2a2a] sm:px-8 md:px-12 lg:px-20",
        seen && "is-revealed",
      )}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading underline="Grade 9 To 12">{JOURNEY_CONTENT.title}</SectionHeading>

        <p className="mt-8 max-w-[1204px] font-satoshi text-[16px] font-bold leading-normal text-[#2a2a2a] md:mt-10 md:text-[20px]">
          {JOURNEY_CONTENT.intro}
        </p>

        <div className="journey-timeline relative mt-8 md:mt-14">
          <div className="journey-line" aria-hidden />

          <ol className="relative flex flex-col gap-8 md:gap-9 lg:gap-10">
            {JOURNEY_CONTENT.stages.map((stage, index) => {
              const kind: ConnectorKind =
                index === 0 ? "first" : index === JOURNEY_CONTENT.stages.length - 1 ? "last" : "middle";

              return (
                <li
                  key={stage.id}
                  className="journey-row grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3 md:grid-cols-[106px_minmax(120px,1fr)_minmax(200px,240px)_minmax(0,1.6fr)] md:items-start md:gap-x-0 lg:grid-cols-[106px_150px_240px_minmax(0,1fr)]"
                >
                  <div className="journey-badge relative z-10 flex size-[72px] items-center justify-center rounded-full bg-[#13224e] text-center text-white md:size-[106px]">
                    <p className="font-editorial text-[15px] font-extrabold leading-[1.15] tracking-[-0.02em] md:text-[21px]">
                      Grade
                      <span className="mt-0.5 block text-[26px] leading-none md:text-[36px]">{stage.grade}</span>
                    </p>
                  </div>

                  <div className="journey-connector-slot relative hidden h-[106px] md:block">
                    <JourneyConnector kind={kind} />
                  </div>

                  <div className="min-w-0 md:pr-6 md:pt-3">
                    <p className="font-display text-[26px] font-medium italic leading-[0.95] tracking-[-0.02em] text-[#ce1f48] underline decoration-[0.5%] underline-offset-[5px] md:text-[32px] lg:text-[37.7px]">
                      {stage.name}
                    </p>
                    <p className="mt-2 max-w-[240px] font-satoshi text-[14px] font-bold leading-normal text-[#2a2a2a] md:text-[16px]">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="journey-points col-span-2 list-disc space-y-1 pl-5 font-satoshi text-[14px] font-medium leading-[1.3] tracking-[-0.02em] text-[#273352] md:col-span-1 md:pl-6 md:pt-3 md:text-[16px] lg:text-[19.8px]">
                    {stage.points.map((point) => (
                      <li key={point.label}>
                        <span className="font-bold">{point.label}</span> {point.text}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
