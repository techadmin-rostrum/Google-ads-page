import { cn } from "@/lib/utils";
import { ASSET_PREFIX, LEAD_FORM_URL } from "@/constants/landing";

interface CtaButtonProps {
  label: string;
  href?: string;
  className?: string;
}

export function CtaButton({ label, href = LEAD_FORM_URL || "#register", className }: CtaButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      data-zoho-register={isExternal ? true : undefined}
      data-zoho-url={isExternal ? href : undefined}
      className={cn(
        "group relative inline-flex h-[67px] items-center justify-center overflow-hidden rounded-[15px] border border-[#edefee] bg-[#cd1d47] py-5 pl-7 pr-[72px] font-satoshi text-[20px] font-bold leading-none text-white",
        className
      )}
    >
      <span>{label}</span>
      <span className="absolute right-[10px] top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white">
        <img
          src={`${ASSET_PREFIX}/images/hero/arrow-up-right.svg`}
          alt=""
          className="size-4"
        />
      </span>
    </a>
  );
}
