import { cn } from "@/lib/utils";
import { useInViewOnce } from "@/lib/viewport";

interface SectionHeadingProps {
  children: string;
  className?: string;
  underlineWidth?: number;
}

export function SectionHeading({ children, className, underlineWidth = 143 }: SectionHeadingProps) {
  const { ref, seen } = useInViewOnce<HTMLHeadingElement>(0.6);

  return (
    <h2
      ref={ref}
      className={cn(
        "relative inline-block max-w-full font-editorial text-[32px] font-extrabold italic capitalize leading-[1.1] text-[#13224e] md:text-[54px]",
        className
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "section-heading-line absolute right-0 bottom-0 h-[2px] w-1 bg-[#cd1d47] transition-[width] duration-[600ms] ease-out",
          seen && "is-visible"
        )}
        style={{ ["--heading-underline" as string]: `${underlineWidth}px` }}
      />
    </h2>
  );
}
