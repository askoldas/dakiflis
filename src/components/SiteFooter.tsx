import { contactContent, siteMeta } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a
              href="#top"
              className="site-footer__logo-link"
              aria-label={`${siteMeta.brandName} — return to top of page`}
            >
              <img
                src={siteMeta.logoImage}
                alt={siteMeta.brandName}
                width={1024}
                height={240}
                className="site-footer__logo-img"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="site-footer__note">{contactContent.footerStatement}</p>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__col">
              <p className="site-footer__col-label">Sections</p>
              <nav className="site-footer__links" aria-label="Footer navigation">
                {siteMeta.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="site-footer__link"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="site-footer__col">
              <p className="site-footer__col-label">Contact</p>
              <div className="site-footer__links">
                <a
                  href={`mailto:${contactContent.emailValue}`}
                  className="site-footer__link"
                >
                  {contactContent.emailValue}
                </a>
                <a
                  href={`tel:${contactContent.phoneValue.replace(/\s+/g, "")}`}
                  className="site-footer__link"
                >
                  {contactContent.phoneValue}
                </a>
                <span className="site-footer__meta-text">
                  {siteMeta.country}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © 2026 {siteMeta.brandName}. All rights reserved.
          </p>
          <a href="#top" className="site-footer__top-link">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
