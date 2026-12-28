import { SectionWrapper } from "@/components/layout/section-wrapper";

interface PlaceholderSectionProps {
  id: string;
  title: string;
  figmaNode: string;
}

export function PlaceholderSection({ id, title, figmaNode }: PlaceholderSectionProps) {
  return (
    <SectionWrapper id={id} className="bg-[#fffdf6]">
      <p className="mb-3 font-sans text-xs uppercase tracking-[0.16em] text-[#ce1d47]">
        Figma {figmaNode}
      </p>
      <h2 className="font-editorial text-4xl italic text-[#152f7a] md:text-[56px]">{title}</h2>
      <p className="mt-4 max-w-2xl font-satoshi text-base text-[#152f7a]/70">
        Section scaffold only. Match the Figma frame when building this block.
      </p>
    </SectionWrapper>
  );
}
