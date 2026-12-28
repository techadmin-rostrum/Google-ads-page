import { FOOTER_CONTENT } from "@/constants/landing";

export function Footer() {
  return (
    <footer className="site-footer">
      <img src={FOOTER_CONTENT.decor} alt="" className="site-footer-decor" />

      <div className="site-footer-main">
        <nav className="site-footer-nav" aria-label="Footer">
          {FOOTER_CONTENT.groups.map((group) => (
            <div key={group.title} className="site-footer-group">
              <p className="site-footer-heading font-satoshi">{group.title}</p>
              <ul className="site-footer-links">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a className="site-footer-link font-satoshi" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="site-footer-meta">
          <p className="site-footer-cities font-satoshi">{FOOTER_CONTENT.cities}</p>
          <div className="site-footer-social">
            {FOOTER_CONTENT.social.map((item) => (
              <a
                key={item.label}
                className="site-footer-social-link"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
              >
                <img src={item.icon} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-legal">
        <div className="site-footer-legal-inner">
          <p className="font-satoshi">{FOOTER_CONTENT.copyright}</p>
          <div className="site-footer-legal-links">
            {FOOTER_CONTENT.legal.map((link) => (
              <a key={link.label} className="font-satoshi" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
