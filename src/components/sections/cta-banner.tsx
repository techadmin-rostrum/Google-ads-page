import { CtaButton } from "@/components/ui/cta-button";
import { CTA_CONTENT } from "@/constants/landing";

export function CtaBanner() {
  return (
    <section id="register" className="cta-banner scroll-mt-[120px]">
      <div className="cta-banner-wash" aria-hidden />
      <div className="cta-banner-photo">
        <img src={CTA_CONTENT.image} alt={CTA_CONTENT.imageAlt} />
      </div>
      <div className="cta-banner-fade" aria-hidden />

      <div className="cta-banner-copy">
        <h2 className="cta-banner-title font-editorial">{CTA_CONTENT.title}</h2>
        <p className="cta-banner-subtitle font-satoshi">{CTA_CONTENT.subtitle}</p>
        <CtaButton label={CTA_CONTENT.ctaLabel} className="cta-banner-cta" />
      </div>
    </section>
  );
}
