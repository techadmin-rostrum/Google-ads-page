import { cn } from "@/lib/utils";
import { useInViewOnce } from "@/lib/viewport";

interface SectionHeadingProps {
  children: string;
  className?: string;
  underline?: string;
}

export function SectionHeading({ children, className, underline }: SectionHeadingProps) {
  const { ref, seen } = useInViewOnce<HTMLHeadingElement>(0.6);
  const text = children.trim();
  const underlineText = (underline ?? text.split(/\s+/).pop() ?? "").trim();
  const lead = text.endsWith(underlineText)
    ? text.slice(0, text.length - underlineText.length).trimEnd()
    : text.split(/\s+/).slice(0, -1).join(" ");

  return (
    <h2
      ref={ref}
      className={cn(
        "relative inline-block max-w-full font-editorial text-[32px] font-extrabold italic capitalize leading-[1.1] text-[#13224e] md:text-[54px]",
        className
      )}
    >
      {lead ? `${lead} ` : null}
      <span className="relative inline-block whitespace-nowrap">
        {underlineText}
        <span
          aria-hidden
          className={cn(
            "section-heading-line absolute bottom-0 left-0 h-[2px] w-1 bg-[#cd1d47] transition-[width] duration-[600ms] ease-out",
            seen && "is-visible"
          )}
        />
      </span>
    </h2>
  );
}
